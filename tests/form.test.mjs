// Form kontrolü: ölçüm, titreme filtresi, kadraj, squat tekrar sayma, değerlendirme ve rapor
import test from 'node:test';
import assert from 'node:assert/strict';
import { angle, measure, framing, oneEuro, createSmoother, createSquat, judgeSquat, describeRep, report } from '../form.js';

const rad = d => (d * Math.PI) / 180;
const blank = () => Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 0.1 }));
// Yandan görünen sade iskelet. shin: kavalın öne eğimi, thigh: uyluğun yataydan açısı (-90 dik, 0 paralel), lean: gövde eğimi,
// heel: topuğun kalkma miktarı (ayak boyuna oranla), top/size: kadrajdaki yer
function side({ shin = 0, thigh = -90, lean = 0, vis = 0.95, shoulderGap = 0.01, heel = 0, sway = 0 } = {}) {
  const ankle = { x: 0.5, y: 0.9 };
  const knee = { x: ankle.x + 0.2 * Math.sin(rad(shin)), y: ankle.y - 0.2 * Math.cos(rad(shin)) };
  const hip = { x: knee.x - 0.2 * Math.cos(rad(thigh)), y: knee.y + 0.2 * Math.sin(rad(thigh)) };
  const sh = { x: hip.x + 0.25 * Math.sin(rad(lean)) + sway, y: hip.y - 0.25 * Math.cos(rad(lean)) };
  const lm = blank(), put = (i, p, v = vis) => (lm[i] = { ...p, visibility: v });
  put(0, { x: sh.x + 0.02, y: sh.y - 0.1 });
  put(11, sh); put(23, hip); put(25, knee); put(27, ankle);
  put(29, { x: ankle.x - 0.03, y: 0.93 - heel * 0.13 }); put(31, { x: ankle.x + 0.1, y: 0.93 });
  put(12, { x: sh.x + shoulderGap, y: sh.y }, 0.6); put(24, hip, 0.6); put(26, knee, 0.6); put(28, ankle, 0.6);
  put(30, lm[29], 0.5); put(32, lm[31], 0.5);
  return lm;
}
// Önden görünen iskelet. k: 0 dik … 1 paralel. cave: dizlerin içe çökme oranı, shift: kalçanın yana kayması
function front({ k = 0, cave = 0, shift = 0 } = {}) {
  const lm = blank(), put = (i, x, y) => (lm[i] = { x, y, visibility: 0.95 });
  const hipY = 0.5 + 0.2 * k, kneeY = 0.7, kneeHalf = 0.1 * (1 + 0.3 * k) * (1 - cave);
  put(0, 0.5 + shift, hipY - 0.38);
  put(11, 0.62 + shift, hipY - 0.28); put(12, 0.38 + shift, hipY - 0.28);
  put(23, 0.57 + shift, hipY); put(24, 0.43 + shift, hipY);
  put(25, 0.5 + kneeHalf, kneeY); put(26, 0.5 - kneeHalf, kneeY);
  put(27, 0.6, 0.9); put(28, 0.4, 0.9); put(29, 0.6, 0.92); put(30, 0.4, 0.92); put(31, 0.62, 0.93); put(32, 0.38, 0.93);
  return lm;
}
// Bir tekrar oynat: make(k) kareyi üretir (k: 0 dik … 1 en alt)
function play(sq, t0, make, { downMs = 1500, upMs = 1000, fps = 20, from = 0 } = {}) {
  let last = null;
  const frame = (k, t) => { const r = sq.update(sq.read(make(k), 1), t); if (r) last = r; };
  const nd = Math.round((downMs / 1000) * fps), nu = Math.round((upMs / 1000) * fps);
  for (let i = 0; i <= 8; i++) frame(from, t0 + i * 50);
  const s = t0 + 450;
  for (let i = 1; i <= nd; i++) frame(from + ((1 - from) * i) / nd, s + (i * 1000) / fps);
  for (let i = 1; i <= nu; i++) frame(1 - ((1 - from) * i) / nu, s + downMs + (i * 1000) / fps);
  for (let i = 1; i <= 6; i++) frame(from, s + downMs + upMs + (i * 1000) / fps);
  return last;
}
const sideRep = (sq, t0, { bottom = 5, lean = 35, heel = 0, sway = 0, ...o } = {}) =>
  play(sq, t0, k => side({ shin: 25 * k, thigh: -90 + (bottom + 90) * k, lean: lean * k, heel: heel * k, sway: sway * k }), o);

test('açı: dik açı, düz çizgi ve üst üste noktalar', () => {
  assert.ok(Math.abs(angle({ x: 0, y: 1 }, { x: 0, y: 0 }, { x: 1, y: 0 }) - 90) < 1e-6);
  assert.ok(Math.abs(angle({ x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 }) - 180) < 1e-6);
  assert.equal(angle({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 }), 180);
});
test('titreme filtresi: duran noktada gürültüyü bastırır, hızlı harekette geride kalmaz', () => {
  const f = oneEuro();
  let out = 0, max = 0;
  for (let i = 0; i < 90; i++) { out = f(0.5 + (i % 2 ? 0.01 : -0.01), i / 30); if (i > 30) max = Math.max(max, Math.abs(out - 0.5)); }
  assert.ok(max < 0.004, 'kalan titreme: ' + max);
  const g = oneEuro();
  for (let i = 0; i < 30; i++) g(0.2, i / 30);
  for (let i = 30; i < 45; i++) out = g(0.2 + (i - 29) * 0.03, i / 30); // saniyede 0,9 birim hız
  assert.ok(Math.abs(out - 0.65) < 0.05, 'gecikme: ' + (0.65 - out));
  const sm = createSmoother(), a = sm(side(), 0), b = sm(side(), 33);
  assert.equal(b.length, 33); assert.equal(b[11].visibility, 0.95); assert.ok(Math.abs(a[11].x - b[11].x) < 1e-9);
});
test('kadraj: sığmayan vücut "geri git", küçük vücut "yaklaş", uygun olan "iyi"', () => {
  assert.equal(framing(null).state, 'none');
  assert.equal(framing(blank()).state, 'none');
  assert.equal(framing(side()).state, 'ok');
  const scale = (lm, s, dy) => lm.map(p => ({ ...p, y: 0.5 + (p.y - 0.5) * s + dy }));
  assert.equal(framing(scale(side(), 0.5, 0)).state, 'closer');
  assert.equal(framing(scale(side(), 1.6, 0)).state, 'back');
  assert.equal(framing(scale(side(), 1, 0.09)).state, 'back'); // ayaklar kadrajın dibinde
  const noFeet = side(); noFeet[27].visibility = noFeet[28].visibility = 0.1;
  assert.equal(framing(noFeet).state, 'back');
});
test('ölçüm: yandan dik duruş ve paralel squat doğru okunur', () => {
  const up = measure(side());
  assert.ok(up.ok && up.side === 'l' && up.view === 'side');
  assert.ok(up.knee > 170 && up.depth < -80 && up.lean < 3);
  const low = measure(side({ shin: 25, thigh: 0, lean: 40 }));
  assert.ok(Math.abs(low.depth) < 1 && Math.abs(low.lean - 40) < 1 && low.knee < 80);
  assert.ok(measure(side({ shin: 25, thigh: 10, lean: 40 })).depth > 8);
  assert.ok(measure(side({ heel: 1 })).heelUp - up.heelUp > 0.5);
});
test('ölçüm: görünmeyen vücut, eksik veri ve çekim açısı ayırt edilir', () => {
  assert.equal(measure(null).ok, false);
  assert.equal(measure(side().map(p => ({ ...p, visibility: 0.2 }))).why, 'hidden');
  assert.equal(measure(side({ shoulderGap: 0.15 })).view, 'angled');
  const f = measure(front(), 1, {});
  assert.equal(f.view, 'front');
  assert.ok(Math.abs(f.kneeRatio - 1) < 0.01 && Math.abs(f.shift) < 0.01 && f.lean === null);
  assert.ok(measure(front({ shift: 0.05 })).shift > 0.2, 'kişinin soluna kayma artı olmalı');
});
test('squat (yandan): tam derinlikte tekrarlar sayılır ve iyi not alır', () => {
  const sq = createSquat();
  const a = sideRep(sq, 0), b = sideRep(sq, 5000, { bottom: 10 });
  assert.equal(sq.reps.length, 2);
  assert.equal(a.grade, 'good'); assert.deepEqual(a.notes, []);
  assert.equal(b.n, 2);
  assert.ok(a.downMs > 1100 && a.downMs < 1700, 'iniş süresi: ' + a.downMs);
  assert.ok(a.upMs > 500 && a.upMs < 1100, 'kalkış süresi: ' + a.upMs);
  assert.ok(a.path.length > 10);
});
test('squat (yandan): sığ, yarım, öne yatan, hızlı, topuğu kalkan ve yükü gezdiren tekrarlar ayrı ayrı uyarılır', () => {
  const ids = o => sideRep(createSquat(), 0, o).notes.map(n => n.id);
  assert.deepEqual(ids({ bottom: -15 }), ['shallow']);
  assert.deepEqual(ids({ bottom: -35 }), ['half']);
  assert.deepEqual(ids({ lean: 70 }), ['lean']);
  assert.deepEqual(ids({ downMs: 300 }), ['fast']);
  assert.deepEqual(ids({ heel: 1.2 }), ['heel']);
  assert.deepEqual(ids({ sway: 0.2 }), ['drift']);
  assert.equal(sideRep(createSquat(), 0, { bottom: -35 }).grade, 'bad');
  assert.equal(sideRep(createSquat(), 0, { lean: 70 }).grade, 'ok');
});
test('squat (önden): tekrar sayılır; içe çöken dizler ve yana kayan kalça uyarılır', () => {
  const run = o => play(createSquat(), 0, k => front({ k, cave: (o.cave || 0) * k, shift: (o.shift || 0) * k }));
  const clean = run({});
  assert.equal(clean.view, 'front'); assert.equal(clean.grade, 'good');
  assert.ok(clean.depth > -5, 'derinlik: ' + clean.depth);
  assert.deepEqual(run({ cave: 0.5 }).notes.map(n => n.id), ['valgus']);
  assert.equal(run({ cave: 0.5 }).grade, 'bad');
  assert.deepEqual(run({ shift: 0.06 }).notes.map(n => n.id), ['shift']);
});
test('squat: küçük diz bükme tekrar sayılmaz, görüntü kaybolunca yarım tekrar sıfırlanır', () => {
  const sq = createSquat();
  assert.equal(sideRep(sq, 0, { bottom: -62 }), null);
  assert.equal(sq.reps.length, 0);
  for (let i = 0; i <= 10; i++) sq.update(measure(side({ shin: 2.5 * i, thigh: -90 + 9 * i })), 9000 + i * 50);
  assert.equal(sq.phase, 'down');
  for (let i = 0; i < 40; i++) sq.update({ ok: false }, 9600 + i * 50);
  assert.equal(sq.phase, 'up');
  assert.equal(sideRep(sq, 15000).n, 1);
});
test('squat: dizini üstte tam kilitlemeden yapılan art arda tekrarlar da sayılır ve haksız "hızlı" uyarısı almaz', () => {
  const sq = createSquat(), mk = k => side({ shin: 25 * k, thigh: -90 + 95 * k, lean: 30 * k });
  play(sq, 0, mk);
  for (let i = 0; i < 3; i++) play(sq, 4000 + i * 3000, mk, { from: 0.45, downMs: 900, upMs: 1100 }); // tepede uyluk ~-47°: tam dikilmiyor
  assert.equal(sq.reps.length, 4);
  assert.ok(sq.reps.every(r => r.grade === 'good'), JSON.stringify(sq.reps.map(r => [Math.round(r.downMs), r.notes.map(n => n.id)])));
});
test('değerlendirme eşikleri, tekrar açıklaması ve kötü notun öne alınması', () => {
  assert.equal(judgeSquat({ depth: -5, lean: 40, downMs: 1200 }).grade, 'good');
  const j = judgeSquat({ depth: -30, lean: 65, downMs: 200, valgus: 0.4, heel: 0.5, drift: 0.4, shift: -0.3 });
  assert.deepEqual(j.notes.map(n => n.id), ['half', 'valgus', 'lean', 'heel', 'drift', 'shift', 'fast']);
  assert.ok(j.notes.every(n => n.title && n.say && n.fix.length > 40));
  assert.match(describeRep({ n: 3, depth: -14, notes: judgeSquat({ depth: -14, lean: 70, downMs: 900 }).notes }), /^3\. tekrar: Kalçan diz hizasının 14° üstünde kaldı; gövde fazla öne yatıyor\.$/);
  assert.match(describeRep({ n: 1, depth: 9, notes: [] }), /9° altına indi\.$/);
});
test('rapor: puan, en zayıf tekrar, sorun sıralaması ve yorgunluk eğilimi', () => {
  const sq = createSquat();
  sideRep(sq, 0); sideRep(sq, 5000); sideRep(sq, 10000, { bottom: -15, upMs: 1800 }); sideRep(sq, 16000, { bottom: -35, lean: 70, upMs: 2200 });
  const r = report(sq.reps);
  assert.equal(r.reps, 4); assert.equal(r.good, 2); assert.equal(r.view, 'side'); assert.equal(r.worst, 4);
  assert.ok(r.score > 50 && r.score < 90, 'puan: ' + r.score);
  assert.equal(r.issues[0].id, 'half');
  assert.deepEqual(r.issues.map(i => i.id).sort(), ['half', 'lean', 'shallow']);
  assert.equal(r.fatigue.level, 'high');
  assert.ok(r.fatigue.slow > 0.5 && r.fatigue.depthLoss > 10);
  const fresh = createSquat(); for (let i = 0; i < 4; i++) sideRep(fresh, i * 5000);
  assert.equal(report(fresh.reps).fatigue.level, 'none');
  assert.equal(report(fresh.reps).score, 100);
  const empty = report([]);
  assert.equal(empty.reps, 0); assert.equal(empty.score, 0); assert.equal(empty.worst, null); assert.equal(empty.fatigue, null);
});
