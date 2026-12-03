import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCSV, toCSV, parseLog, parseDate, buildIndex, matchExercise, guessRegion, pruneList, setsCSV } from '../backup.js';
import { EXERCISES, EX_BY_ID } from '../exercises.js';

test('CSV: tırnak, virgül, satır sonu ve noktalı virgül ayracı', () => {
  assert.deepEqual(parseCSV('a,b\r\n"x, ""y""","2\n3"\r\n'), [{ a: 'x, "y"', b: '2\n3' }]);
  assert.deepEqual(parseCSV('A;B\n1;2'), [{ a: '1', b: '2' }]);
  assert.deepEqual(parseCSV(toCSV(['a', 'b'], [['x,y', 'z"q']])), [{ a: 'x,y', b: 'z"q' }]);
});
test('tarih biçimleri', () => {
  assert.equal(new Date(parseDate('21 Dec 2023, 18:30')).getHours(), 18);
  assert.equal(new Date(parseDate('2023-12-21 18:30:00')).getDate(), 21);
  assert.equal(parseDate('saçma'), null);
});
const HEVY = `"title","start_time","end_time","description","exercise_title","superset_id","exercise_notes","set_index","set_type","weight_kg","reps","distance_km","duration_seconds","rpe"
"Push, day","21 Dec 2023, 18:30","21 Dec 2023, 19:40","","Bench Press (Barbell)",,"",0,"warmup",40,10,,,
"Push, day","21 Dec 2023, 18:30","21 Dec 2023, 19:40","","Bench Press (Barbell)",,"",1,"normal",80,8,,,8.5
"Push, day","21 Dec 2023, 18:30","21 Dec 2023, 19:40","","Plank",,"",0,"normal",,,,60,`;
test('Hevy dosyası', () => {
  const p = parseLog(parseCSV(HEVY));
  assert.equal(p.kind, 'hevy');
  assert.equal(p.sets.length, 3);
  assert.deepEqual([p.sets[0].kind, p.sets[1].w, p.sets[1].r, p.sets[1].rpe, p.sets[2].sec], ['warm', 80, 8, 8.5, 60]);
  assert.equal(new Set(p.sets.map(s => s.ts)).size, 3);
});
test('Strong dosyası (pound → kg, ısınma, dinlenme satırı atlanır)', () => {
  const p = parseLog(parseCSV(`Date;Workout Name;Duration;Exercise Name;Set Order;Weight;Reps;Distance;Seconds;Notes;Workout Notes;RPE
2023-12-21 18:30:00;"Evening";1h 5m;"Squat (Barbell)";1;225;5;0;0;"";"";
2023-12-21 18:30:00;"Evening";1h 5m;"Squat (Barbell)";W;135;5;0;0;"";"";
2023-12-21 18:30:00;"Evening";1h 5m;"Squat (Barbell)";Rest Timer;0;0;0;120;"";"";`), { lb: true });
  assert.equal(p.kind, 'strong');
  assert.equal(p.sets.length, 2);
  assert.equal(p.sets[0].w, 102);
  assert.equal(p.sets[1].kind, 'warm');
  assert.equal(p.sets[0].end - p.sets[0].start, 65 * 60e3);
});
test('tanınmayan dosya', () => { assert.equal(parseLog(parseCSV('x,y\n1,2')), null); });
test('hareket adı eşleştirme', () => {
  const idx = buildIndex(EXERCISES);
  const want = { 'Bench Press (Barbell)': 'bench', 'Bench Press (Dumbbell)': 'db-bench', 'Squat (Barbell)': 'squat', 'Lat Pulldown (Cable)': 'lat-pulldown', 'Pull Up': 'pullup', 'Romanian Deadlift (Barbell)': 'rdl',
    'Lateral Raise (Dumbbell)': 'lateral-raise', 'Hip Thrust (Barbell)': 'hip-thrust', 'Plank': 'plank', 'Leg Press (Machine)': 'leg-press' };
  for (const [n, id] of Object.entries(want)) assert.equal(matchExercise(n, idx)?.ex.id, id, n);
  assert.equal(matchExercise('Underwater Basket Weaving', idx), null);
  assert.equal(guessRegion('Skullcrusher (Barbell)'), 'kol');
});
test('yedek saklama: son 10 günlük + haftalıklar kalır, en yeni asla silinmez', () => {
  const now = Date.UTC(2026, 5, 30), list = [...Array(60)].map((_, i) => ({ id: now - i * 864e5, reason: 'auto' }));
  const del = new Set(pruneList(list, now));
  assert.ok(!del.has(list[0].id) && !del.has(list[9].id));
  const kept = list.filter(x => !del.has(x.id));
  assert.ok(kept.length >= 16 && kept.length <= 19);
  assert.equal(pruneList([...Array(9)].map((_, i) => ({ id: i + 1, reason: 'elle alındı' }))).length, 3);
});
test('set CSV dışa aktarma', () => {
  const csv = setsCSV({ sets: [{ exId: 'bench', date: '2026-06-01', ts: Date.UTC(2026, 5, 1, 10), w: 80, r: 8, rpe: 8 }], workouts: [] }, id => EX_BY_ID[id]);
  const rows = parseCSV(csv);
  assert.equal(rows.length, 1);
  assert.equal(rows[0]['kilo (kg)'], '80');
  assert.equal(rows[0]['hareket'], EX_BY_ID.bench.name);
});
