// Antrenman çekirdeği: veri şeması, rekorlar, program sırası, ilerleme önerisi, oturum
import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../core.js';
import { e1rm, rankSearch, near1, dayKey } from '../util.js';

const W = { id: 'bench' }, BW = { id: 'pullup', type: 'bodyweight' }, T = { id: 'plank', type: 'time' };
let n = 0;
const set = (exId, date, w, r, extra = {}) => ({ id: 's' + ++n, exId, date, ts: new Date(date + 'T18:00:00').getTime() + n * 1000, w, r, ...extra });
const plan = { sets: 3, min: 8, max: 12 };

test('normalize: bozuk ya da boş veri güvenli boş şemaya döner', () => {
  for (const bad of [null, undefined, 'x', 42, {}, { sets: 'yok' }]) {
    const d = C.normalize(bad);
    assert.deepEqual(d.sets, []);
    assert.equal(d.session, null);
    assert.equal(d.settings.rest, 90);
    assert.equal(d.profile.goal, 'maintain');
  }
});
test('normalize: var olan veri ve ayarlar korunur, eksik alanlar tamamlanır', () => {
  const d = C.normalize({ sets: [{ id: 'a' }], settings: { rest: 120 }, profile: { goal: 'gain' } });
  assert.equal(d.sets.length, 1);
  assert.equal(d.settings.rest, 120);
  assert.equal(d.settings.step, 2.5);
  assert.equal(d.profile.goal, 'gain');
  assert.deepEqual(d.workouts, []);
  assert.deepEqual(d.foodLog, {});
});
test('normalize sonucu JSON ile gidip geldiğinde aynı kalır', () => {
  const d = C.normalize({ sets: [set('bench', '2026-11-01', 60, 8)], workouts: [{ id: 'w', key: 'free', start: 1, end: 2 }] });
  assert.deepEqual(C.normalize(JSON.parse(JSON.stringify(d))), d);
});

test('set puanı: ağırlıkta tahmini 1TM, vücut ağırlığında tekrar, sürede saniye', () => {
  assert.equal(e1rm(100, 1), 100);
  assert.ok(Math.abs(e1rm(100, 10) - 133.33) < 0.01);
  assert.ok(C.setScore(W, { w: 80, r: 8 }) > C.setScore(W, { w: 80, r: 6 }));
  assert.ok(C.setScore(BW, { w: 0, r: 10 }) > C.setScore(BW, { w: 0, r: 8 }));
  assert.ok(C.setScore(BW, { w: 5, r: 8 }) > C.setScore(BW, { w: 0, r: 10 }));
  assert.ok(C.setScore(T, { w: 0, r: 60 }) > C.setScore(T, { w: 0, r: 45 }));
});
test('en iyi set ısınmaları saymaz', () => {
  const a = set('bench', '2026-11-01', 100, 5, { warm: true }), b = set('bench', '2026-11-01', 80, 8);
  assert.equal(C.bestSet(W, [a, b]), b);
  assert.equal(C.bestSet(W, [a]), null);
});
test('rekor: ilk set rekor değildir, öncekini geçen settir, ısınma olamaz', () => {
  const a = set('bench', '2026-11-01', 60, 8), b = set('bench', '2026-11-03', 62.5, 8), c = set('bench', '2026-11-05', 60, 8), w = set('bench', '2026-11-07', 100, 5, { warm: true });
  const all = [a, b, c, w];
  assert.equal(C.isPR(W, a, all), false);
  assert.equal(C.isPR(W, b, all), true);
  assert.equal(C.isPR(W, c, all), false);
  assert.equal(C.isPR(W, w, all), false);
});
test('günlere göre gruplama: en yeni gün önce, gün içinde zaman sırası', () => {
  const a = set('bench', '2026-11-01', 60, 8), b = set('bench', '2026-11-03', 60, 9), c = set('bench', '2026-11-03', 60, 8);
  const g = C.groupByDay([c, a, b]);
  assert.deepEqual(g.map(x => x[0]), ['2026-11-03', '2026-11-01']);
  assert.deepEqual(g[0][1], [b, c]);
});
test('son antrenman: ısınmalar ve düzenlenen setler hariç en son gün', () => {
  const a = set('bench', '2026-11-01', 60, 8), b = set('bench', '2026-11-03', 40, 10, { warm: true }), c = set('bench', '2026-11-03', 62.5, 8), d = set('bench', '2026-11-05', 65, 6);
  assert.deepEqual(C.lastSession([a, b, c, d]), [d]);
  assert.deepEqual(C.lastSession([a, b, c, d], new Set([d.id])), [c]);
  assert.deepEqual(C.lastSession([]), []);
});

test('program: gün sayısına göre bölünme ve hedefe göre set düzeni', () => {
  assert.equal(C.splitKey(2), 'full'); assert.equal(C.splitKey(3), 'full'); assert.equal(C.splitKey(4), 'ul'); assert.equal(C.splitKey(6), 'ppl');
  assert.deepEqual(C.scheme('gain', undefined, 0), { sets: 4, min: 6, max: 8 });
  assert.deepEqual(C.scheme('lose', 'weight', 1), { sets: 3, min: 12, max: 15 });
  assert.deepEqual(C.scheme('gain', 'time', 0), { sets: 3, min: 30, max: 60 });
  assert.deepEqual(C.scheme('maintain', 'bodyweight', 0), { sets: 3, min: 8, max: 12 });
});
test('sıradaki gün: son bitirilenden sonraki, sonda başa döner, tanınmayan antrenmanlar yok sayılır', () => {
  const days = [{ key: 'a' }, { key: 'b' }, { key: 'c' }];
  assert.equal(C.nextDay([], []), null);
  assert.equal(C.nextDay(days, []).key, 'a');
  assert.equal(C.nextDay(days, [{ key: 'a', end: 1 }]).key, 'b');
  assert.equal(C.nextDay(days, [{ key: 'a', end: 1 }, { key: 'c', end: 5 }, { key: 'b', end: 3 }]).key, 'a');
  assert.equal(C.nextDay(days, [{ key: 'b', end: 1 }, { key: 'free', end: 9 }]).key, 'c');
});
test('ilerleme: yalnızca oturum başından beri yapılan çalışma setleri sayılır, silinmiş hareket atlanır', () => {
  const since = new Date('2026-11-03T00:00:00').getTime();
  const sets = [set('bench', '2026-11-01', 60, 8), set('bench', '2026-11-03', 40, 10, { warm: true }), set('bench', '2026-11-03', 60, 8), set('bench', '2026-11-03', 60, 8)];
  const getEx = id => (id === 'gone' ? null : { id });
  const p = C.progress([{ exId: 'bench', sets: 3 }, { exId: 'gone', sets: 3 }, { exId: 'squat', sets: 2 }], sets, since, getEx);
  assert.equal(p.length, 2);
  assert.equal(p[0].done, 2); assert.equal(p[0].complete, false);
  assert.equal(p[1].done, 0);
  sets.push(set('bench', '2026-11-03', 60, 7));
  assert.equal(C.progress([{ exId: 'bench', sets: 3 }], sets, since, getEx)[0].complete, true);
});

test('öneri: ilk kez yapılan harekette ağırlık önerilmez', () => {
  assert.deepEqual([C.suggest(W, plan, []).w, C.suggest(W, plan, []).r], [null, 8]);
  assert.equal(C.suggest(T, null, []).r, 30);
});
test('öneri: tüm setlerde üst sınıra ulaşınca ağırlık artar', () => {
  const last = [1, 2, 3].map(() => set('bench', '2026-11-01', 60, 12));
  const s = C.suggest(W, plan, last, { step: 2.5 });
  assert.equal(s.w, 62.5); assert.equal(s.r, 8); assert.equal(s.up, true);
  assert.equal(C.suggest(W, plan, last, { step: 1.25 }).w, 61.25);
});
test('öneri: üst sınıra ulaşılmadıysa aynı ağırlıkta bir tekrar fazla', () => {
  const last = [set('bench', '2026-11-01', 60, 10), set('bench', '2026-11-01', 60, 9), set('bench', '2026-11-01', 60, 9)];
  const s = C.suggest(W, plan, last);
  assert.equal(s.w, 60); assert.equal(s.r, 10); assert.ok(!s.up);
});
test('öneri: tekrarlar hedefin altındaysa aynı ağırlıkta alt sınır', () => {
  const last = [set('bench', '2026-11-01', 70, 5), set('bench', '2026-11-01', 70, 4), set('bench', '2026-11-01', 70, 8)];
  const s = C.suggest(W, plan, last);
  assert.equal(s.w, 70); assert.equal(s.r, 8); assert.ok(!s.up);
});
test('öneri: düşük zorlukta (RPE ≤ 7) üst sınır beklenmeden artar, yüksek zorlukta artmaz', () => {
  const easy = [1, 2, 3].map(() => set('bench', '2026-11-01', 60, 9, { rpe: 6 }));
  assert.equal(C.suggest(W, plan, easy).w, 62.5);
  const hard = [1, 2, 3].map(() => set('bench', '2026-11-01', 60, 9, { rpe: 9 }));
  assert.equal(C.suggest(W, plan, hard).w, 60);
});
test('öneri: hafif haftada ağırlık %10 düşer ve adım katına yuvarlanır', () => {
  const last = [1, 2, 3].map(() => set('bench', '2026-11-01', 100, 12));
  const s = C.suggest(W, plan, last, { step: 2.5, deload: true });
  assert.equal(s.w, 90); assert.equal(s.r, 8); assert.ok(!s.up);
});
test('öneri: vücut ağırlığı ve süre hareketleri', () => {
  const few = [set('pullup', '2026-11-01', 0, 8), set('pullup', '2026-11-01', 0, 6)];
  assert.deepEqual([C.suggest(BW, plan, few).w, C.suggest(BW, plan, few).r], [0, 9]);
  const top = [1, 2, 3].map(() => set('pullup', '2026-11-01', 0, 12));
  assert.deepEqual([C.suggest(BW, plan, top, { step: 2.5 }).w, C.suggest(BW, plan, top).r], [2.5, 8]);
  assert.equal(C.suggest(T, { sets: 3, min: 30, max: 60 }, [set('plank', '2026-11-01', 0, 45)]).r, 50);
});
test('öneri hiçbir durumda geçersiz sayı üretmez', () => {
  for (const ex of [W, BW, T]) for (const step of [undefined, 0, 1, 2.5]) for (const deload of [false, true]) {
    const last = [set(ex.id, '2026-11-01', 0, 1), set(ex.id, '2026-11-01', 20, 30)];
    const s = C.suggest(ex, undefined, last, { step, deload });
    assert.ok(Number.isFinite(s.w) && s.w >= 0 && Number.isFinite(s.r) && s.r > 0, JSON.stringify([ex.id, step, deload, s]));
  }
});

test('oturum: hafif haftada set sayısı azalır ama 2\'nin altına inmez', () => {
  const items = [{ exId: 'a', sets: 4, min: 6, max: 8, ss: 1 }, { exId: 'b', sets: 2, min: 8, max: 12 }];
  assert.deepEqual(C.sessionItems(items, false).map(i => i.sets), [4, 2]);
  assert.deepEqual(C.sessionItems(items, true).map(i => i.sets), [2, 2]);
  assert.deepEqual(Object.keys(C.sessionItems(items, false)[0]), ['exId', 'sets', 'min', 'max']);
});
test('oturum: yalnızca başlangıçtan sonraki setler sayılır, ısınma planı doldurmaz', () => {
  const start = new Date('2026-11-03T17:00:00').getTime();
  const session = { start, key: 'k', name: 'İtme', items: [{ exId: 'bench', sets: 3 }, { exId: 'ohp', sets: 3 }] };
  const sets = [set('bench', '2026-11-01', 60, 8), set('bench', '2026-11-03', 40, 10, { warm: true }), set('bench', '2026-11-03', 60, 8)];
  assert.deepEqual(C.sessionState(session, sets), { count: 2, planned: 6, done: 1 });
  assert.deepEqual(C.sessionSets(null, sets), []);
  const w = C.workoutRecord(session, 'w1', start + 3600e3);
  assert.deepEqual(w, { id: 'w1', date: dayKey(new Date(start)), start, end: start + 3600e3, key: 'k', name: 'İtme' });
});

test('arama: ad eşleşmesi önce gelir, tek yazım hatası tolere edilir, eşleşmeyen elenir', () => {
  const items = [{ n: 'Squat', k: 'bacak' }, { n: 'Bench Press', k: 'göğüs' }, { n: 'Leg Press', k: 'bacak' }];
  const run = q => rankSearch(items, q, x => x.n, x => x.k, x => x.n).map(x => x.n);
  assert.deepEqual(run('press'), ['Bench Press', 'Leg Press']);
  assert.deepEqual(run('bench'), ['Bench Press']);
  assert.deepEqual(run('sqaut'), ['Squat']);
  assert.deepEqual(run('gogus'), ['Bench Press']);
  assert.deepEqual(run('zzz'), []);
  assert.equal(run('').length, 3);
  assert.ok(near1('curl', 'crul') && near1('curl', 'cur') && !near1('curl', 'cable'));
});

test('program paylaşımı: kodlanıp çözülen program aynı kalır, Türkçe adlar ve özel hareketler korunur', () => {
  const days = [{ id: 'r1', name: 'Göğüs & Arka kol', items: [{ exId: 'bench', sets: 4, min: 6, max: 8 }, { exId: 'c-1', sets: 3, min: 10, max: 15, ss: 1 }] }, { name: 'Çekiş', items: [{ exId: 'pullup', sets: 3, min: 5, max: 10 }] }];
  const customs = [{ id: 'c-1', name: 'Özel şınav', region: 'gogus', type: 'bodyweight' }, { id: 'c-2', name: 'Kullanılmayan', region: 'kol' }];
  const code = C.encodeProgram(days, customs);
  assert.match(code, /^[A-Za-z0-9_-]+$/);
  const p = C.decodeProgram(code);
  assert.deepEqual(p.days, [{ name: 'Göğüs & Arka kol', items: [{ exId: 'bench', sets: 4, min: 6, max: 8 }, { exId: 'c-1', sets: 3, min: 10, max: 15, ss: 1 }] }, { name: 'Çekiş', items: [{ exId: 'pullup', sets: 3, min: 5, max: 10 }] }]);
  assert.deepEqual(p.custom, [{ id: 'c-1', name: 'Özel şınav', region: 'gogus', type: 'bodyweight', animFrom: null }]);
  assert.deepEqual(C.decodeProgram('https://ornek.dev/gym/#/p/' + code + '\n'), p);
});
test('program paylaşımı: bozuk ya da kötü niyetli bağlantı güvenle reddedilir ya da sınırlandırılır', () => {
  for (const bad of ['', 'abc', '%%%', 'https://x/#/p/', btoa('{"v":2,"d":[]}'), btoa('{"v":1,"d":"x"}'), btoa('{"v":1,"d":[["Bos",[]]]}')]) assert.equal(C.decodeProgram(bad), null);
  const enc = o => btoa(JSON.stringify(o));
  const p = C.decodeProgram(enc({ v: 1, d: [['x'.repeat(500), [['bench', 9999, -5, 'a'], [null, 3, 8, 12], ['squat', 3, 12, 8]]]], c: [['c', '<img onerror=x>', 'yok', 'evil']] }));
  assert.equal(p.days[0].name.length, 40);
  assert.deepEqual(p.days[0].items, [{ exId: 'bench', sets: 3, min: 8, max: 12 }, { exId: 'squat', sets: 3, min: 12, max: 12 }]);
  assert.equal(p.custom[0].type, 'weight');
  assert.equal(C.decodeProgram(enc({ v: 1, d: Array(50).fill(['G', [['bench', 3, 8, 12]]]) })).days.length, 14);
});

test('beslenme: sık yenenler öğüne göre sıralanır, elle girilenler sayılmaz, eski kayıtlar düşer', () => {
  const log = {
    '2026-11-28': [{ fid: 'egg', slot: 'breakfast', qty: 2 }, { fid: 'simit', slot: 'breakfast', qty: 1 }, { fid: 'rice', slot: 'dinner', qty: 1 }],
    '2026-11-29': [{ fid: 'egg', slot: 'breakfast', qty: 3 }, { fid: 'rice', slot: 'dinner', qty: 1 }, { fid: 'rice', slot: 'lunch', qty: 2 }, { name: 'Elle', kcal: 300, slot: 'breakfast' }],
    '2026-11-30': [{ off: { code: '869' }, slot: 'snack', qty: 1 }],
    '2026-08-01': [{ fid: 'old', slot: 'breakfast', qty: 1 }],
  };
  const f = C.frequentFoods(log, { slot: 'breakfast', today: '2026-12-01' });
  assert.deepEqual(f.map(C.foodKey), ['egg', 'simit', 'rice', 'off:869']);
  assert.equal(f[0].qty, 3);
  assert.equal(C.frequentFoods(log, { slot: 'dinner', today: '2026-12-01' })[0].fid, 'rice');
  assert.equal(C.frequentFoods(log, { slot: 'dinner', today: '2026-12-01' })[0].slot, 'dinner');
  assert.equal(C.frequentFoods(log, { slot: 'breakfast', today: '2026-12-01', limit: 1 }).length, 1);
  assert.deepEqual(C.frequentFoods({}, { slot: 'lunch', today: '2026-12-01' }), []);
});
test('beslenme: son öğün bugünü saymaz, en yakın günü bulur, 14 günden eskiyi önermez', () => {
  const log = { '2026-11-29': [{ fid: 'egg', slot: 'breakfast', kcal: 150 }], '2026-11-30': [{ fid: 'rice', slot: 'dinner', kcal: 200 }], '2026-12-01': [{ fid: 'simit', slot: 'breakfast', kcal: 350 }] };
  const m = C.lastMeal(log, 'breakfast', '2026-12-01');
  assert.equal(m.day, '2026-11-29'); assert.equal(m.kcal, 150); assert.equal(m.items.length, 1);
  assert.equal(C.lastMeal(log, 'lunch', '2026-12-01'), null);
  assert.equal(C.lastMeal(log, 'breakfast', '2026-12-20'), null);
});
