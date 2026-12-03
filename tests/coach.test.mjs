// Akıllı koç: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { exerciseTrend, volume, deload, calorieTune, analyze } from '../coach.js';
import { EX_BY_ID, REGION_BY_ID } from '../exercises.js';

const day = n => { const d = new Date(2026, 5, 30, 12); d.setDate(d.getDate() - n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const today = day(0), e1 = s => s.w * (1 + s.r / 30);
const series = (exId, ws, r = 8, every = 7, k = 3) => ws.flatMap((w, i) => [...Array(k)].map(() => ({ exId, date: day((ws.length - 1 - i) * every + 1), w, r })));

test('yükselen hareket "up" sayılır', () => {
  assert.equal(exerciseTrend(series('bench', [60, 62.5, 65, 67.5, 70, 72.5]), e1, today).state, 'up');
});
test('aynı ağırlıkta kalan hareket plato sayılır', () => {
  const t = exerciseTrend(series('bench', [80, 80, 80, 80, 80, 80]), e1, today);
  assert.equal(t.state, 'plateau');
  assert.equal(t.stuck, 5);
});
test('gerileyen hareket "down" sayılır', () => {
  assert.equal(exerciseTrend(series('squat', [100, 100, 100, 92, 90, 88]), e1, today).state, 'down');
});
test('az veride ya da uzun aradan sonra yorum yapılmaz', () => {
  assert.equal(exerciseTrend(series('bench', [80, 80, 80]), e1, today), null);
  assert.equal(exerciseTrend(series('bench', [80, 80, 80, 80, 80]).map(s => ({ ...s, date: day(40 + +s.date.slice(-2)) })), e1, today), null);
});
test('ısınma setleri eğilime girmez', () => {
  const s = series('bench', [60, 62.5, 65, 67.5, 70]).concat({ exId: 'bench', date: day(1), w: 200, r: 1, warm: true });
  assert.equal(exerciseTrend(s, e1, today).state, 'up');
});
test('hacim: ana kas 1, yardımcı kas 0,5 set', () => {
  const v = volume(series('bench', [80, 80, 80, 80]), id => EX_BY_ID[id], today);
  assert.equal(v.weeks, 3); // ilk set 22 gün önce
  assert.ok(v.per.gogus.avg > 0);
  assert.equal(v.per.kol.avg, v.per.gogus.avg / 2);
});
test('hafif hafta: 6+ hafta aralıksız yükten sonra önerilir, yakın zamanda yapıldıysa önerilmez', () => {
  const sets = [...Array(9)].flatMap((_, w) => series('bench', [80], 8, 7, 12).map(s => ({ ...s, date: day(w * 7 + 2) })));
  assert.equal(deload(sets, today).need, true);
  assert.equal(deload(sets, today, { lastDeload: day(10) }).need, false);
  assert.equal(deload(sets.filter(s => s.date > day(20)), today).need, false);
});
test('kalori ayarı: kilo vermiyorsa azalt, hedef hızdaysa dokunma, sınırları aşma', () => {
  const w = rate => [0, 1, 2, 3].map(i => ({ date: day(24 - i * 8), kg: 84 + (rate * i * 8) / 7 }));
  assert.equal(calorieTune({ weights: w(0), food: {}, goal: 'lose', today }).delta, -300);
  assert.equal(calorieTune({ weights: w(-0.5), food: {}, goal: 'lose', today }).delta, 0);
  assert.equal(calorieTune({ weights: w(-1.2), food: {}, goal: 'lose', today }).delta, 300);
  assert.equal(calorieTune({ weights: w(0), food: {}, goal: 'lose', today, noDeficit: true }).delta, 0);
  assert.equal(calorieTune({ weights: w(0).slice(0, 2), food: {}, goal: 'lose', today }).ready, false);
});
test('kalori ayarı taban kalorinin altına inmez', () => {
  const db = { sets: [], weights: [0, 1, 2, 3].map(i => ({ date: day(24 - i * 8), kg: 60 })), food: {}, profile: { goal: 'lose' }, settings: {} };
  const a = analyze(db, { getEx: id => EX_BY_ID[id], score: (ex, s) => e1(s), today, regionName: id => REGION_BY_ID[id].name, metrics: { tdee: 1700, goalKcal: 1300, floor: 1200, bmi: 22 } });
  assert.equal(a.kcal.delta, -100);
});
test('analiz: öneriler öncelik sırasında ve her birinin başlığı var', () => {
  const sets = [...series('bench', [80, 80, 80, 80, 80, 80]), ...series('squat', [100, 100, 100, 92, 90, 88])];
  const a = analyze({ sets, weights: [], food: {}, profile: { goal: 'gain' }, settings: {} }, { getEx: id => EX_BY_ID[id], score: (ex, s) => e1(s), today, regionName: id => REGION_BY_ID[id].name });
  assert.ok(a.insights.length >= 2);
  assert.ok(a.insights.every((x, i, l) => x.title && x.text && (!i || l[i - 1].pri >= x.pri)));
  assert.equal(a.insights[0].kind, 'down');
});

test('ilk 8 haftada plato ve hafif hafta uyarısı verilmez, sonrasında verilir', () => {
  const ctx = { getEx: id => EX_BY_ID[id], score: (ex, s) => e1(s), today, regionName: id => REGION_BY_ID[id]?.name || id };
  const mk = weeks => ({ sets: series('bench', Array(weeks).fill(80)), weights: [], food: {}, profile: { goal: 'maintain' }, settings: {} });
  const young = analyze(mk(7), ctx), old = analyze(mk(10), ctx);
  assert.equal(young.novice, true);
  assert.equal(young.insights.filter(i => i.kind === 'plateau' || i.kind === 'deload').length, 0);
  assert.equal(old.novice, false);
  assert.ok(old.insights.some(i => i.kind === 'plateau'));
});
