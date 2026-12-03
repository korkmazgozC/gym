// Veri güvenliği: telefonda otomatik yedekler (IndexedDB), CSV dışa aktarma ve Hevy / Strong içe aktarma.
// CSV ve eşleştirme fonksiyonları saftır; yalnızca "snap*" fonksiyonları tarayıcı deposunu kullanır.

// ── Otomatik yedekler (uygulama verisinden ayrı bir depoda tutulur)
const IDB = 'gymtakip-yedek', STORE = 'snaps';
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(IDB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'id' });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
const tx = async (mode, fn) => { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(STORE, mode), q = fn(t.objectStore(STORE)); t.oncomplete = () => { d.close(); res(q?.result); }; t.onerror = t.onabort = () => { d.close(); rej(t.error); }; }); };
export const countsOf = d => ({ sets: d.sets?.length || 0, workouts: d.workouts?.length || 0, food: Object.keys(d.foodLog || {}).length || Object.keys(d.food || {}).length, acts: d.activities?.length || 0 });
export async function snapSave(db, reason = 'auto') {
  const now = Date.now();
  await tx('readwrite', s => s.put({ id: now, reason, counts: countsOf(db), json: JSON.stringify(db) }));
  await snapPrune();
  return now;
}
export async function snapList() {
  try { return ((await tx('readonly', s => s.getAll())) || []).map(({ json, ...m }) => ({ ...m, kb: Math.round(json.length / 1024) })).sort((a, b) => b.id - a.id); } catch { return []; }
}
export async function snapGet(id) { const r = await tx('readonly', s => s.get(id)); return r ? JSON.parse(r.json) : null; }
export const snapDelete = id => tx('readwrite', s => s.delete(id));
// Saklama: son 10 günlük yedek, daha eskiler için haftada bir (12 hafta), işlem öncesi alınanlardan son 6
export function pruneList(list, now = Date.now()) {
  const keep = new Set(), auto = list.filter(x => x.reason === 'auto').sort((a, b) => b.id - a.id), other = list.filter(x => x.reason !== 'auto').sort((a, b) => b.id - a.id);
  auto.slice(0, 10).forEach(x => keep.add(x.id));
  const weeks = new Set();
  for (const x of auto.slice(10)) { const w = Math.floor(x.id / (7 * 864e5)); if (now - x.id < 84 * 864e5 && !weeks.has(w)) { weeks.add(w); keep.add(x.id); } }
  other.slice(0, 6).forEach(x => keep.add(x.id));
  return list.filter(x => !keep.has(x.id)).map(x => x.id);
}
async function snapPrune() { for (const id of pruneList(await snapList())) await snapDelete(id); }

// ── CSV
export function parseCSV(text) {
  text = text.replace(/^\uFEFF/, '');
  const head = text.slice(0, text.indexOf('\n') > 0 ? text.indexOf('\n') : text.length);
  const sep = (head.match(/;/g) || []).length > (head.match(/,/g) || []).length ? ';' : ',';
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === sep) { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.length > 1 || row[0] !== '') rows.push(row); row = []; }
    else cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  if (!rows.length) return [];
  const keys = rows[0].map(k => k.trim().toLowerCase());
  return rows.slice(1).map(r => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? '').trim()])));
}
const cell = v => { v = v == null ? '' : String(v); return /[",\n;]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
export const toCSV = (head, rows) => '\uFEFF' + [head, ...rows].map(r => r.map(cell).join(',')).join('\r\n');
const pad = n => String(n).padStart(2, '0');
const stamp = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
export function setsCSV(db, getEx) {
  const wk = [...db.workouts].sort((a, b) => a.start - b.start);
  const order = new Map();
  const rows = [...db.sets].sort((a, b) => a.ts - b.ts).map(s => {
    const ex = getEx(s.exId), w = wk.find(x => s.ts >= x.start && s.ts <= x.end + 6e4), k = `${s.date}|${s.exId}`;
    order.set(k, (order.get(k) || 0) + 1);
    return [s.date, stamp(s.ts), w?.name || '', ex?.name || s.exId, ex?.en || ex?.alt || '', order.get(k), s.warm ? 'ısınma' : s.kind === 'drop' ? 'drop' : s.kind === 'fail' ? 'tükeniş' : 'normal',
      ex?.type === 'time' ? '' : s.w ?? '', ex?.type === 'time' ? '' : s.r, ex?.type === 'time' ? s.r : '', s.rpe ?? ''];
  });
  return toCSV(['Tarih', 'Saat', 'Antrenman', 'Hareket', 'Hareket (EN)', 'Set', 'Tür', 'Kilo (kg)', 'Tekrar', 'Süre (sn)', 'RPE'], rows);
}
export function bodyCSV(db) {
  const days = new Set([...db.weights.map(w => w.date), ...db.measures.map(m => m.date), ...Object.keys(db.food || {})]);
  const rows = [...days].sort().map(d => { const w = db.weights.find(x => x.date === d), m = db.measures.find(x => x.date === d) || {}, f = db.food?.[d] || {};
    return [d, w?.kg ?? '', m.waist ?? '', m.chest ?? '', m.arm ?? '', m.hip ?? '', m.thigh ?? '', m.neck ?? '', f.kcal ? Math.round(f.kcal) : '', f.protein ? Math.round(f.protein) : '', f.water ? Math.round(f.water) : '']; });
  return toCSV(['Tarih', 'Kilo (kg)', 'Bel', 'Göğüs', 'Kol', 'Kalça', 'Uyluk', 'Boyun', 'Kalori', 'Protein (g)', 'Su (ml)'], rows);
}

// ── Hevy / Strong
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; };
const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
export function parseDate(v) {
  let m = /^(\d{1,2}) (\w{3})\w* (\d{4}),? (\d{1,2}):(\d{2})/.exec(v); // Hevy: 21 Dec 2023, 18:30
  if (m && MON[m[2].toLowerCase()] != null) return new Date(+m[3], MON[m[2].toLowerCase()], +m[1], +m[4], +m[5]).getTime();
  m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(v); // Strong: 2023-12-21 18:30:00
  if (m) return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)).getTime();
  const t = Date.parse(v);
  return Number.isFinite(t) ? t : null;
}
const durMs = v => { let t = 0; for (const [, n, u] of String(v).matchAll(/(\d+)\s*(h|m|s)/g)) t += n * (u === 'h' ? 3600e3 : u === 'm' ? 60e3 : 1e3); return t; };
export const detect = row => (row && 'exercise_title' in row ? 'hevy' : row && 'exercise name' in row ? 'strong' : null);
// Çıktı: [{ name, ts, w (kg), r, sec, rpe, kind, workout, start, end }]
export function parseLog(rows, { lb = false } = {}) {
  const kind = detect(rows[0]); if (!kind) return null;
  const k = lb ? 0.45359237 : 1, out = [], seq = new Map();
  for (const r of rows) {
    let o;
    if (kind === 'hevy') {
      const start = parseDate(r.start_time); if (!start || !r.exercise_title) continue;
      const w = r.weight_kg !== undefined ? num(r.weight_kg) : num(r.weight_lbs) != null ? num(r.weight_lbs) * 0.45359237 : null;
      o = { name: r.exercise_title, start, end: parseDate(r.end_time) || start + 3600e3, workout: r.title || 'Antrenman', w, r: num(r.reps), sec: num(r.duration_seconds), rpe: num(r.rpe),
        kind: /warm/.test(r.set_type) ? 'warm' : /drop/.test(r.set_type) ? 'drop' : /fail/.test(r.set_type) ? 'fail' : 'n' };
    } else {
      const start = parseDate(r.date); if (!start || !r['exercise name']) continue;
      const ord = r['set order'] || '';
      if (/rest|note/i.test(ord)) continue;
      const w = num(r.weight);
      o = { name: r['exercise name'], start, end: start + (durMs(r.duration) || 3600e3), workout: r['workout name'] || 'Antrenman', w: w == null ? null : w * k, r: num(r.reps), sec: num(r.seconds), rpe: num(r.rpe),
        kind: /^w/i.test(ord) ? 'warm' : /^d/i.test(ord) ? 'drop' : /^f/i.test(ord) ? 'fail' : 'n' };
    }
    if (!(o.r > 0) && !(o.sec > 0)) continue;
    const n = seq.get(o.start) || 0; seq.set(o.start, n + 1);
    o.ts = o.start + 60e3 + n * 150e3; // setlere sıralı zaman ver
    if (o.w != null) o.w = Math.round(o.w * 4) / 4;
    out.push(o);
  }
  return { kind, sets: out };
}

// ── Hareket adı eşleştirme: "Bench Press (Barbell)" → kütüphanedeki hareket
const EQ = { barbell: 'barbell', dumbbell: 'dumbbell', dumbbells: 'dumbbell', cable: 'cable', machine: 'machine', smith: 'smith', 'smith machine': 'smith', kettlebell: 'kettlebell', band: 'band', bodyweight: 'body', weighted: 'body', assisted: 'machine', 'ez bar': 'barbell' };
const SYN = [[/\bdb\b/g, 'dumbbell'], [/\bbb\b/g, 'barbell'], [/\bkb\b/g, 'kettlebell'], [/pull[- ]?ups?\b/g, 'pullup'], [/chin[- ]?ups?\b/g, 'chinup'], [/push[- ]?ups?\b/g, 'pushup'], [/sit[- ]?ups?\b/g, 'situp'], [/pull[- ]?downs?\b/g, 'pulldown'], [/push[- ]?downs?\b/g, 'pushdown'],
  [/\bohp\b/g, 'overhead press'], [/\brdl\b/g, 'romanian deadlift'], [/extensions\b/g, 'extension'], [/curls\b/g, 'curl'], [/raises\b/g, 'raise'], [/rows\b/g, 'row'], [/squats\b/g, 'squat'], [/lunges\b/g, 'lunge'], [/presses\b/g, 'press'], [/flyes?\b|flies\b/g, 'fly'], [/dips\b/g, 'dip'], [/crunches\b/g, 'crunch'], [/shrugs\b/g, 'shrug'], [/tricep\b/g, 'triceps'], [/bicep\b/g, 'biceps']];
export function norm(s) {
  s = String(s).toLowerCase().replace(/[()\-_/,.']/g, ' ');
  for (const [a, b] of SYN) s = s.replace(a, b);
  return s.replace(/\s+/g, ' ').trim();
}
const toks = s => new Set(norm(s).split(' ').filter(t => t && !['the', 'a', 'with', 'on', 'machine'].includes(t)));
export function buildIndex(exercises) {
  const exact = new Map(), list = [];
  for (const e of exercises) {
    const names = [e.en, e.alt, ...(e.aka || []), e.name].filter(Boolean);
    for (const n of names) { const k = [...toks(n)].sort().join(' '); if (k && !exact.has(k)) exact.set(k, e); }
    for (const n of [e.en, e.alt, ...(e.aka || [])].filter(Boolean)) list.push([toks(n), e]);
  }
  return { exact, list };
}
export function matchExercise(name, index) {
  const eq = /\(([^)]+)\)\s*$/.exec(name), equip = eq ? EQ[eq[1].toLowerCase().trim()] : null;
  const t = toks(name), key = [...t].sort().join(' ');
  if (index.exact.has(key)) return { ex: index.exact.get(key), score: 1 };
  if (eq) { const k2 = [...toks(name.replace(eq[0], ''))].sort().join(' '); const e = index.exact.get(k2); if (e && (!equip || e.equip === equip)) return { ex: e, score: 0.95 }; }
  let best = null, bs = 0;
  for (const [s, e] of index.list) {
    let inter = 0; for (const x of t) if (s.has(x)) inter++;
    let sc = inter / (t.size + s.size - inter);
    if (equip && e.equip === equip) sc += 0.08; else if (equip && e.equip && e.equip !== equip) sc -= 0.12;
    if (sc > bs) { bs = sc; best = e; }
  }
  return bs >= 0.6 ? { ex: best, score: bs } : null;
}
const REGION_KW = [['gogus', /bench|chest|fly|push ?up|pec|dip/], ['sirt', /row|pull ?(up|down)|chin|lat\b|deadlift|back|shrug|hyperext/], ['bacak', /squat|leg|lunge|calf|glute|hip|hamstring|quad|thrust/], ['omuz', /shoulder|overhead|lateral|delt|face pull|military|arnold/], ['kol', /curl|tricep|bicep|skull|pushdown|forearm|wrist/], ['karin', /crunch|plank|ab\b|abs|sit ?up|core|twist|leg raise/]];
export const guessRegion = name => REGION_KW.find(([, re]) => re.test(norm(name)))?.[0] || 'tum';
