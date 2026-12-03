// Form kontrolü: açı ölçümü, squat tekrar sayma ve değerlendirme
import test from 'node:test';
import assert from 'node:assert/strict';
import { angle, measure, createSquat, judgeSquat, summarize } from '../form.js';

// Yandan görünen sade bir iskelet: ayak bileği sabit, kaval kemiği ve uyluk verilen açılarla, gövde verilen eğimle
// shin: kavalın dikeyden öne eğimi, thigh: uyluğun yataydan açısı (-90 dik, 0 paralel), lean: gövdenin öne eğimi (derece)
const rad = d => (d * Math.PI) / 180;
function pose({ shin = 0, thigh = -90, lean = 0, vis = 0.95, shoulderGap = 0.01 } = {}) {
  const ankle = { x: 0.5, y: 0.9 };
  const knee = { x: ankle.x + 0.2 * Math.sin(rad(shin)), y: ankle.y - 0.2 * Math.cos(rad(shin)) };
  const hip = { x: knee.x - 0.2 * Math.cos(rad(thigh)), y: knee.y + 0.2 * Math.sin(rad(thigh)) };
  const sh = { x: hip.x + 0.25 * Math.sin(rad(lean)), y: hip.y - 0.25 * Math.cos(rad(lean)) };
  const lm = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 0.1 }));
  const put = (i, p, v = vis) => (lm[i] = { ...p, visibility: v });
  put(11, sh); put(23, hip); put(25, knee); put(27, ankle);
  put(12, { x: sh.x + shoulderGap, y: sh.y }, 0.6); put(24, hip, 0.6); put(26, knee, 0.6); put(28, ankle, 0.6);
  return lm;
}
// Bir squat tekrarı: 0→1→0 derinlik eğrisi; bottom = en alttaki uyluk açısı
function rep(sq, t0, { bottom = 0, lean = 35, downMs = 1500, upMs = 1000, fps = 20 } = {}) {
  let last = null;
  const frame = (k, t) => { const r = sq.update(measure(pose({ shin: 25 * k, thigh: -90 + (bottom + 90) * k, lean: lean * k })), t); if (r) last = r; };
  const nd = Math.round((downMs / 1000) * fps), nu = Math.round((upMs / 1000) * fps);
  for (let i = 0; i <= nd; i++) frame(i / nd, t0 + (i * 1000) / fps);
  for (let i = 1; i <= nu; i++) frame(1 - i / nu, t0 + downMs + (i * 1000) / fps);
  for (let i = 1; i <= 6; i++) frame(0, t0 + downMs + upMs + (i * 1000) / fps);
  return last;
}

test('açı: dik açı, düz çizgi ve üst üste noktalar', () => {
  assert.ok(Math.abs(angle({ x: 0, y: 1 }, { x: 0, y: 0 }, { x: 1, y: 0 }) - 90) < 1e-6);
  assert.ok(Math.abs(angle({ x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 }) - 180) < 1e-6);
  assert.equal(angle({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 }), 180);
});
test('ölçüm: dik duruş ve paralel squat doğru okunur', () => {
  const up = measure(pose());
  assert.ok(up.ok && up.side === 'l' && up.sideView);
  assert.ok(up.knee > 170 && up.depth < -80 && up.lean < 3);
  const low = measure(pose({ shin: 25, thigh: 0, lean: 40 }));
  assert.ok(Math.abs(low.depth) < 1 && Math.abs(low.lean - 40) < 1 && low.knee < 80);
  assert.ok(measure(pose({ shin: 25, thigh: 10, lean: 40 })).depth > 8);
});
test('ölçüm: görünmeyen vücut, eksik veri ve önden çekim ayırt edilir', () => {
  assert.equal(measure(null).ok, false);
  assert.equal(measure(pose().map(p => ({ ...p, visibility: 0.2 }))).why, 'hidden');
  assert.equal(measure(pose({ shoulderGap: 0.3 })).sideView, false);
});
test('squat: tam derinlikte tekrarlar sayılır ve iyi not alır', () => {
  const sq = createSquat();
  const a = rep(sq, 0), b = rep(sq, 4000, { bottom: 8 });
  assert.equal(sq.reps.length, 2);
  assert.equal(a.grade, 'good'); assert.deepEqual(a.notes, []);
  assert.equal(b.n, 2);
  assert.ok(a.downMs > 800 && a.downMs < 1600, 'iniş süresi: ' + a.downMs);
});
test('squat: sığ, yarım, öne yatan ve hızlı tekrarlar ayrı ayrı uyarılır', () => {
  const ids = o => rep(createSquat(), 0, o).notes.map(n => n.id);
  assert.deepEqual(ids({ bottom: -15 }), ['shallow']);
  assert.deepEqual(ids({ bottom: -35 }), ['half']);
  assert.deepEqual(ids({ lean: 70 }), ['lean']);
  assert.deepEqual(ids({ downMs: 300 }), ['fast']);
  assert.equal(rep(createSquat(), 0, { bottom: -35 }).grade, 'bad');
  assert.equal(rep(createSquat(), 0, { lean: 70 }).grade, 'ok');
});
test('squat: küçük diz bükme tekrar sayılmaz, görüntü kaybolunca yarım tekrar sıfırlanır', () => {
  const sq = createSquat();
  assert.equal(rep(sq, 0, { bottom: -62 }), null);
  assert.equal(sq.reps.length, 0);
  for (let i = 0; i <= 10; i++) sq.update(measure(pose({ shin: 2.5 * i, thigh: -90 + 9 * i })), i * 50);
  assert.equal(sq.phase, 'down');
  for (let i = 0; i < 40; i++) sq.update({ ok: false }, 600 + i * 50);
  assert.equal(sq.phase, 'up');
  assert.equal(rep(sq, 5000).n, 1);
});
test('değerlendirme eşikleri ve set özeti', () => {
  assert.equal(judgeSquat({ depth: -5, lean: 40, downMs: 1200 }).grade, 'good');
  assert.equal(judgeSquat({ depth: -30, lean: 65, downMs: 200 }).notes.length, 3);
  const sq = createSquat();
  rep(sq, 0); rep(sq, 4000, { bottom: -15 }); rep(sq, 8000, { bottom: -15, lean: 70 });
  const s = summarize(sq.reps);
  assert.equal(s.reps, 3); assert.equal(s.good, 1);
  assert.deepEqual(s.issues.map(i => [i.id, i.n]), [['shallow', 2], ['lean', 1]]);
  assert.deepEqual(summarize([]), { reps: 0, good: 0, depth: 0, lean: 0, downMs: 0, issues: [] });
});
test('squat: dizini üstte tam kilitlemeden yapılan art arda tekrarlar da sayılır', () => {
  const sq = createSquat();
  let t = 0;
  const go = (from, to, ms) => { for (let i = 1; i <= ms / 50; i++) { const k = from + ((to - from) * i) / (ms / 50); sq.update(measure(pose({ shin: 25 * k, thigh: -90 + 95 * k, lean: 30 * k })), (t += 50)); } };
  go(0, 1, 1200);
  for (let i = 0; i < 3; i++) { go(1, 0.35, 900); go(0.35, 1, 1200); } // tepede diz ~140°: tam dikilmiyor
  go(1, 0, 900);
  assert.equal(sq.reps.length, 4);
  assert.ok(sq.reps.every(r => r.grade === 'good'), JSON.stringify(sq.reps.map(r => r.notes.map(n => n.id))));
});
