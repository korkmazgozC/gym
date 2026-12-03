// Antrenman çekirdeği: veri şeması, set puanı ve rekorlar, program, ilerleme önerisi, oturum.
// Saf fonksiyonlar: tarayıcıya ve kayıtlı veriye doğrudan dokunmaz; app.js bunları kendi verisiyle çağırır.
import { e1rm, fmtN, clamp, dayKey } from './util.js';

// ── Veri şeması
export const DEFAULT_SETTINGS = { rest: 90, step: 2.5, useRoutines: true, lastBackup: 0, backupSnooze: 0, onboarded: false, awake: true, voice: true, lockTimer: false };
export const DEFAULT_PROFILE = { sex: null, age: null, height: null, activity: 1.55, goal: 'maintain', days: 3, target: null };
export function normalize(d) {
  d = d && Array.isArray(d.sets) ? d : {};
  return {
    sets: d.sets || [], custom: d.custom || [], weights: d.weights || [],
    routines: d.routines || [], workouts: d.workouts || [], session: d.session || null,
    measures: d.measures || [], cardio: d.cardio || [], food: d.food || {}, menu: d.menu || {}, notes: d.notes || {}, activities: d.activities || [], opponents: d.opponents || {}, foodLog: d.foodLog || {}, offCache: d.offCache || {}, recipes: d.recipes || [],
    settings: { ...DEFAULT_SETTINGS, ...d.settings },
    profile: { ...DEFAULT_PROFILE, ...d.profile },
  };
}

// ── Setler ve rekorlar
export const working = sets => sets.filter(s => !s.warm);
export function groupByDay(sets) {
  const m = new Map();
  for (const s of sets) (m.get(s.date) || m.set(s.date, []).get(s.date)).push(s);
  return [...m.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1)).map(([d, ss]) => [d, ss.sort((a, b) => a.ts - b.ts)]);
}
export function fmtSet(ex, s) {
  const type = ex?.type || 'weight';
  if (type === 'time') return s.w ? `${s.r} sn · +${fmtN(s.w)} kg` : `${s.r} sn`;
  if (type === 'bodyweight') return s.w ? `+${fmtN(s.w)} kg × ${s.r}` : `${s.r} tekrar`;
  return `${fmtN(s.w)} kg × ${s.r}`;
}
export const setScore = (ex, s) => (!ex?.type || ex.type === 'weight' ? e1rm(s.w, s.r) : ex.type === 'time' ? s.r + s.w * 10 : s.r + s.w * 2);
export function bestSet(ex, sets) {
  let best = null;
  for (const s of working(sets)) if (!best || setScore(ex, s) > setScore(ex, best)) best = s;
  return best;
}
// Rekor: aynı hareketin daha önceki en iyi setinden yüksek puanlı (ilk set rekor sayılmaz)
export function isPR(ex, s, exSets) {
  if (s.warm) return false;
  const prev = bestSet(ex, exSets.filter(x => x.ts < s.ts));
  return !!prev && setScore(ex, s) > setScore(ex, prev);
}

// ── Program
export const SPLITS = {
  full: { name: 'Tüm Vücut', days: [
    { n: 'Tüm Vücut A', ex: ['squat', 'bench', 'bb-row', 'ohp', 'plank'] },
    { n: 'Tüm Vücut B', ex: ['deadlift', 'incline-db', 'lat-pulldown', 'lunge', 'hanging-leg-raise'] },
  ] },
  ul: { name: 'Üst / Alt', days: [
    { n: 'Üst Vücut', ex: ['bench', 'bb-row', 'ohp', 'lat-pulldown', 'biceps-curl', 'triceps-pushdown'] },
    { n: 'Alt Vücut', ex: ['squat', 'rdl', 'leg-press', 'leg-curl', 'calf-raise', 'plank'] },
  ] },
  ppl: { name: 'İtme / Çekme / Bacak', days: [
    { n: 'İtme (Push)', ex: ['bench', 'incline-db', 'ohp', 'lateral-raise', 'triceps-pushdown'] },
    { n: 'Çekme (Pull)', ex: ['pullup', 'bb-row', 'lat-pulldown', 'face-pull', 'hammer-curl'] },
    { n: 'Bacak', ex: ['squat', 'rdl', 'leg-press', 'leg-curl', 'calf-raise'] },
  ] },
};
export const splitKey = days => (days <= 3 ? 'full' : days === 4 ? 'ul' : 'ppl');
export function scheme(goal, type, i) {
  if (type === 'time') return { sets: 3, min: 30, max: 60 };
  if (goal === 'gain') return i === 0 ? { sets: 4, min: 6, max: 8 } : { sets: 3, min: 8, max: 12 };
  if (goal === 'lose') return i === 0 ? { sets: 3, min: 8, max: 10 } : { sets: 3, min: 12, max: 15 };
  return { sets: 3, min: 8, max: 12 };
}
export const schemeText = (it, ex) => `${it.sets} × ${it.min}–${it.max}${ex?.type === 'time' ? ' sn' : ''}`;
// Sıradaki program günü: en son bitirilen günden sonraki (dönerek)
export function nextDay(days, workouts) {
  if (!days.length) return null;
  const last = [...workouts].sort((a, b) => b.end - a.end).find(w => days.some(d => d.key === w.key));
  return days[last ? (days.findIndex(d => d.key === last.key) + 1) % days.length : 0];
}
// Bir günün hareketleri: verilen andan beri yapılan çalışma setleriyle (ısınma sayılmaz)
export function progress(items, sets, since, getEx) {
  return items.filter(it => getEx(it.exId)).map(it => {
    const done = working(sets.filter(s => s.exId === it.exId && s.ts >= since)).length;
    return { ...it, ex: getEx(it.exId), done, complete: done >= it.sets };
  });
}

// ── Oturum
// Hafif haftada set sayısı %60'a iner (en az 2)
export const sessionItems = (items, deload) => items.map(i => ({ exId: i.exId, sets: deload ? Math.max(2, Math.round(i.sets * 0.6)) : i.sets, min: i.min, max: i.max }));
export const sessionSets = (session, sets) => (session ? sets.filter(s => s.ts >= session.start) : []);
// Bitirme durumu: planlanan ve yapılan çalışma seti sayısı
export function sessionState(session, sets) {
  const mine = sessionSets(session, sets);
  return { count: mine.length, planned: session.items.reduce((a, i) => a + (i.sets || 0), 0), done: working(mine).length };
}
export const workoutRecord = (session, id, now) => ({ id, date: dayKey(new Date(session.start)), start: session.start, end: now, key: session.key, name: session.name });

// ── Otomatik ilerleme önerisi
// Bir hareketin en son antrenman günündeki çalışma setleri (o an düzenlenen setler hariç)
export const lastSession = (exSets, excludeIds = new Set()) => groupByDay(exSets.filter(s => !excludeIds.has(s.id) && !s.warm))[0]?.[1] || [];
export function suggest(ex, t, last, { step = 2.5, deload = false } = {}) {
  step = step || 2.5;
  const type = ex.type || 'weight';
  t = t || { sets: 3, min: 8, max: 12 };
  if (!last.length) return { w: null, r: type === 'time' ? 30 : t.min, title: 'İlk kez yapıyorsun', sub: 'Rahatça 2–3 tekrar daha yapabileceğin bir ağırlıkla başla' };
  const maxR = Math.max(...last.map(s => s.r));
  if (type === 'time') return { w: last.at(-1).w, r: maxR + 5, title: `${maxR + 5} sn dene`, sub: `Geçen sefer en uzun ${maxR} sn` };
  if (type === 'bodyweight') {
    const allTop = last.length >= t.sets && last.every(s => s.r >= t.max);
    return allTop
      ? { w: (last.at(-1).w || 0) + step, r: t.min, title: 'Ek ağırlık zamanı', sub: `Tüm setlerde ${t.max}+ tekrar yaptın; ağırlık yeleği/dambıl ekle` }
      : { w: last.at(-1).w || 0, r: maxR + 1, title: `${maxR + 1} tekrar hedefle`, sub: `Geçen sefer en çok ${maxR} tekrar` };
  }
  const topW = Math.max(...last.map(s => s.w));
  const atTop = last.filter(s => s.w === topW);
  if (deload) {
    const st = step, w = Math.max(0, Math.round((topW * 0.9) / st) * st);
    return { w, r: t.min, title: `Hafif hafta: ${fmtN(w, 2)} kg × ${t.min}`, sub: 'Ağırlık %10 hafif; temiz tekrar yap, tükenişe gitme' };
  }
  // Zorluk (RPE) düşükse üst sınırı beklemeden artır
  const rp = atTop.filter(s => s.rpe).map(s => s.rpe), ar = rp.length ? rp.reduce((a, b) => a + b, 0) / rp.length : null;
  if (ar != null && ar <= 7 && atTop.length >= Math.min(2, t.sets) && atTop.every(s => s.r >= t.min)) {
    const w = Math.round((topW + step) * 100) / 100;
    return { w, r: t.min, up: true, title: `${fmtN(w, 2)} kg × ${t.min}–${t.max}`, sub: `Geçen sefer kolay geldi (zorluk ${fmtN(ar)}/10); ağırlığı artır` };
  }
  if (atTop.length >= t.sets && atTop.every(s => s.r >= t.max)) {
    const w = Math.round((topW + step) * 100) / 100;
    return { w, r: t.min, up: true, title: `${fmtN(w, 2)} kg × ${t.min}–${t.max}`, sub: `Geçen sefer ${atTop.length}×${t.max}+ yaptın, ağırlığı artırma zamanı` };
  }
  if (atTop.filter(s => s.r < t.min).length > atTop.length / 2) {
    return { w: topW, r: t.min, title: `${fmtN(topW, 2)} kg × ${t.min}`, sub: 'Tekrarlar hedefin altında kaldı; aynı ağırlıkla hedefe ulaş' };
  }
  const r = clamp(Math.min(...atTop.map(s => s.r)) + 1, t.min, t.max);
  return { w: topW, r, title: `${fmtN(topW, 2)} kg × ${r}`, sub: 'Aynı ağırlıkla her sette 1 tekrar fazla dene' };
}

// ── Program paylaşımı
// Günler kısa bir metne çevrilir (JSON → base64url) ve bağlantının sonuna eklenir; sunucu gerekmez.
// Kendi eklenen hareketler de tanımıyla birlikte gider. Çözerken her alan doğrulanır: bağlantı dışarıdan gelir.
const b64e = str => btoa(String.fromCharCode(...new TextEncoder().encode(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = str => new TextDecoder().decode(Uint8Array.from(atob(str.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
const int = (v, lo, hi, def) => (Number.isInteger(v) && v >= lo && v <= hi ? v : def);
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
export function encodeProgram(days, customs = []) {
  const used = new Set(days.flatMap(d => d.items.map(i => i.exId)));
  return b64e(JSON.stringify({
    v: 1,
    d: days.map(d => [d.name, d.items.map(i => (i.ss ? [i.exId, i.sets, i.min, i.max, i.ss] : [i.exId, i.sets, i.min, i.max]))]),
    c: customs.filter(c => used.has(c.id)).map(c => [c.id, c.name, c.region, c.type || 'weight', c.animFrom || '']),
  }));
}
export function decodeProgram(text) {
  try {
    const code = String(text).trim().split('#/p/').pop().split(/[\s/?&]/)[0];
    const o = JSON.parse(b64d(code));
    if (o?.v !== 1 || !Array.isArray(o.d)) return null;
    const days = o.d.slice(0, 14).map(([name, items]) => ({
      name: str(name, 40) || 'Gün',
      items: (Array.isArray(items) ? items : []).slice(0, 30).filter(i => Array.isArray(i) && str(i[0], 60)).map(([exId, sets, min, max, ss]) => {
        const lo = int(min, 1, 600, 8), it = { exId: str(exId, 60), sets: int(sets, 1, 20, 3), min: lo, max: Math.max(lo, int(max, 1, 600, 12)) };
        if (Number.isInteger(ss) && ss > 0 && ss < 100) it.ss = ss;
        return it;
      }),
    })).filter(d => d.items.length);
    const custom = (Array.isArray(o.c) ? o.c : []).slice(0, 60).filter(c => Array.isArray(c) && str(c[0], 60) && str(c[1], 60))
      .map(([id, name, region, type, animFrom]) => ({ id: str(id, 60), name: str(name, 60), region: str(region, 20), type: ['weight', 'bodyweight', 'time'].includes(type) ? type : 'weight', animFrom: str(animFrom, 60) || null }));
    return days.length ? { days, custom } : null;
  } catch { return null; }
}

// ── Beslenme kaydı kısayolları
// Bir kaydın yiyecek anahtarı: veritabanı/tarif kimliği ya da barkod. Elle girilen kalorilerin anahtarı yoktur.
export const foodKey = e => (e.fid ? e.fid : e.off?.code ? 'off:' + e.off.code : null);
// Sık yenenler: son 60 günde bu öğünde en çok kaydedilenler; yetmezse diğer öğünlerden tamamlanır. Her yiyeceğin en son kaydı döner.
export function frequentFoods(foodLog, { slot = null, today, limit = 8, days = 60 } = {}) {
  const from = new Date(today + 'T12:00:00'); from.setDate(from.getDate() - days);
  const min = dayKey(from), stat = new Map();
  for (const day of Object.keys(foodLog).filter(d => d >= min && d <= today).sort()) for (const e of foodLog[day] || []) {
    const k = foodKey(e);
    if (!k) continue;
    const st = stat.get(k) || { n: 0, inSlot: 0, last: e, lastDay: day };
    st.n++; if (e.slot === slot) st.inSlot++;
    if (e.slot === slot || st.last.slot !== slot) { st.last = e; st.lastDay = day; }
    stat.set(k, st);
  }
  return [...stat.values()].sort((a, b) => b.inSlot - a.inSlot || b.n - a.n || (a.lastDay < b.lastDay ? 1 : -1)).slice(0, limit).map(st => st.last);
}
// Bu öğünün bugünden önceki en son kaydedildiği gün (son 14 gün) ve o günkü kayıtlar
export function lastMeal(foodLog, slot, today) {
  const from = new Date(today + 'T12:00:00'); from.setDate(from.getDate() - 14);
  const min = dayKey(from);
  for (const day of Object.keys(foodLog).filter(d => d < today && d >= min).sort().reverse()) {
    const items = (foodLog[day] || []).filter(e => e.slot === slot);
    if (items.length) return { day, items, kcal: items.reduce((a, e) => a + (e.kcal || 0), 0) };
  }
  return null;
}
