import fs from 'node:fs';
import { buildIndex, matchExercise, norm } from 'file:///D:/gym/backup.js';
import { EXERCISES } from 'file:///D:/gym/exercises.js';
const dir = process.argv[2];
const d = JSON.parse(fs.readFileSync(dir + '/x/free.en.json', 'utf8'));
const rex = d.exercises || d;
// RepDB adlarını dizinle: bizim hareketin İngilizce adını RepDB'de ara
const idx = buildIndex(rex.map(r => ({ id: r.id || r.slug, en: r.name, aka: r.aliases || r.alternative_names || [], equip: null, r })));
const out = [], miss = [];
for (const e of EXERCISES) {
  const names = [e.en, e.alt, ...(e.aka || [])].filter(Boolean);
  let best = null;
  for (const n of names) { const m = matchExercise(n, idx); if (m && (!best || m.score > best.score)) best = { ...m, via: n }; }
  if (best) out.push([e.id, e.en || e.alt, best.ex.en, best.score.toFixed(2), best.ex.id]); else miss.push(e.id + ' (' + (e.en || e.alt) + ')');
}
console.log('eşleşen', out.length, '/', EXERCISES.length);
console.log(out.filter(o => o[3] < 0.95).map(o => o.slice(0, 4).join(' | ')).join('\n'));
console.log('YOK:', miss.join(', '));
fs.writeFileSync(dir + '/match.json', JSON.stringify(out));
