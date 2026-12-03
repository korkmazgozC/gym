// Veri bütünlüğü: hareket kütüphanesi, 3D pozlar ve besin veritabanı tutarlı mı?
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { EXERCISES, REGIONS, SUBS, EQUIPMENT } from '../exercises.js';
import { GYM_FIGS } from '../gymfigs.js';
import { FOOD_DB } from '../foods.js';

const root = new URL('..', import.meta.url);
test('hareket kimlikleri benzersiz, bölge / alt grup / ekipman / seviye geçerli', () => {
  const ids = new Set(), regions = new Set(REGIONS.map(r => r.id)), eq = new Set(EQUIPMENT.map(e => e[0]));
  for (const e of EXERCISES) {
    assert.ok(!ids.has(e.id), 'tekrar eden kimlik: ' + e.id); ids.add(e.id);
    assert.ok(e.name && regions.has(e.region), e.id + ': bölge');
    if (e.sub) assert.ok(SUBS[e.region]?.some(s => s[0] === e.sub), e.id + ': alt grup ' + e.sub);
    if (e.equip) assert.ok(eq.has(e.equip), e.id + ': ekipman ' + e.equip);
    assert.ok(['beginner', 'intermediate', 'expert'].includes(e.level), e.id + ': seviye');
    assert.ok(!e.type || ['weight', 'bodyweight', 'time'].includes(e.type), e.id + ': tür');
  }
});
test('hareket fotoğrafları diskte var', () => {
  const missing = EXERCISES.flatMap(e => (e.img || []).filter(p => !existsSync(new URL(p, root))));
  assert.deepEqual(missing, []);
});
test('hareket çizimleri diskte var', () => {
  const withArt = EXERCISES.filter(e => e.art);
  assert.ok(withArt.length > 200);
  assert.deepEqual(withArt.flatMap(e => e.art.filter(p => !existsSync(new URL(p, root)))), []);
});
test('3D pozlar: her biri var olan bir harekete ait, en az iki poz ve sayısal açılar', () => {
  const ids = new Set(EXERCISES.map(e => e.id));
  for (const [id, f] of Object.entries(GYM_FIGS)) {
    assert.ok(ids.has(id), '3D poz var ama hareket yok: ' + id);
    assert.ok(f.poses.length >= 2, id + ': poz sayısı');
    for (const p of f.poses) for (const k of ['t', 'ua', 'fa', 'th', 'sh']) assert.ok(Number.isFinite(p[k]), `${id}: ${k}`);
  }
});
test('besin veritabanı: kimlikler benzersiz, değerler makul', () => {
  const ids = new Set();
  for (const f of FOOD_DB) {
    assert.ok(!ids.has(f.id), 'tekrar eden besin: ' + f.id); ids.add(f.id);
    assert.ok(f.n && f.kcal >= 0 && f.kcal <= 900 && f.p >= 0 && f.c >= 0 && f.f >= 0, f.id);
    assert.ok(f.p + f.c + f.f <= 101, f.id + ': makrolar 100 g\'ı aşıyor');
  }
});
test('çevrimdışı önbellek listesi diskteki dosyalarla uyumlu', () => {
  const sw = readFileSync(new URL('sw.js', root), 'utf8');
  const shell = sw.slice(sw.indexOf('const SHELL'), sw.indexOf('];', sw.indexOf('const SHELL')));
  const files = [...shell.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]).filter(Boolean);
  assert.ok(files.includes('app.js') && files.includes('core.js') && files.includes('util.js') && files.includes('icons.js') && files.includes('form.js') && files.includes('formui.js') && files.includes('coach.js') && files.includes('backup.js'));
  assert.deepEqual(files.filter(f => !existsSync(new URL(f, root))), []);
});
test('seviye etiketleri: temel serbest ağırlık hareketleri orta, olimpik kaldırışlar ileri, makineler başlangıç', async () => {
  const { EX_BY_ID } = await import('../exercises.js');
  for (const id of ['squat', 'bench', 'deadlift', 'pullup', 'ohp', 'bulgarian']) assert.equal(EX_BY_ID[id].level, 'intermediate', id);
  for (const id of ['snatch', 'clean-jerk', 'pistol-squat', 'dragon-flag']) assert.equal(EX_BY_ID[id].level, 'expert', id);
  for (const id of ['leg-press', 'lat-pulldown', 'chest-press', 'pushup', 'plank']) assert.equal(EX_BY_ID[id].level, 'beginner', id);
});
