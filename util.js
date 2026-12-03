// Genel yardımcılar: biçimlendirme, tarih, arama. Tarayıcıya bağlı değildir (testlerde de kullanılır).
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const num = v => { const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : 0; };
export const fmtN = (n, d = 1) => (Math.round(n * 10 ** d) / 10 ** d).toLocaleString('tr-TR');
export const fmtInt = n => Math.round(n).toLocaleString('tr-TR');
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const pad2 = n => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
export const parseDay = k => new Date(k + 'T12:00:00');
export const fmtDay = (k, opts = { weekday: 'long', day: 'numeric', month: 'long' }) => parseDay(k).toLocaleDateString('tr-TR', opts);
export const e1rm = (w, r) => (r <= 1 ? w : w * (1 + r / 30));
export const norm = s => s.toLocaleLowerCase('tr-TR').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, '');
// En fazla 1 yazım hatası: ekleme, silme, değiştirme veya yan yana iki harfin yer değiştirmesi
export function near1(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) {
    const diff = [];
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diff.push(i);
    return diff.length <= 1 || (diff.length === 2 && diff[1] === diff[0] + 1 && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]]);
  }
  const [s, l] = a.length < b.length ? [a, b] : [b, a];
  for (let i = 0; i < l.length; i++) if (l.slice(0, i) + l.slice(i + 1) === s) return true;
  return false;
}
// Arama sıralaması: ad ve takma adlar, kas/ekipman eşleşmelerinden önce gelir; ifadenin tamamı geçiyorsa ek puan.
// Tüm kelimeler eşleşmeli; 4+ harfli kelimelerde 1 yazım hatası tolere edilir.
export function rankSearch(items, query, primaryOf, secondaryOf, nameOf) {
  const full = norm(query).trim().replace(/\s+/g, ' ');
  const qs = full.split(' ').filter(Boolean);
  if (!qs.length) return items;
  const toks = t => t.split(/[^a-z0-9]+/).filter(Boolean);
  const out = [];
  items.forEach((it, idx) => {
    const name = norm(nameOf(it)), pri = norm(primaryOf(it)), sec = norm(secondaryOf(it));
    const pw = toks(pri), sw = toks(sec);
    let score = pri.includes(full) && qs.length > 1 ? 4 : 0;
    for (const q of qs) {
      const typo = w => q.length >= 4 && (near1(q, w) || near1(q, w.slice(0, q.length)));
      const sc = name.startsWith(q) ? 5 : pw.some(w => w.startsWith(q)) ? 3 : pri.includes(q) ? 2
        : sw.some(w => w.startsWith(q)) ? 1.5 : sec.includes(q) ? 1 : pw.some(typo) ? 0.8 : sw.some(typo) ? 0.4 : 0;
      if (!sc) return;
      score += sc;
    }
    out.push([score, idx, it]);
  });
  return out.sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(x => x[2]);
}
export function fmtDur(ms) {
  const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return h ? `${h}:${pad2(m)}:${pad2(s % 60)}` : `${m}:${pad2(s % 60)}`;
}
export function daysAgo(k) {
  const diff = Math.round((parseDay(dayKey()) - parseDay(k)) / 864e5);
  if (diff === 0) return 'bugün';
  if (diff === 1) return 'dün';
  if (diff < 7) return `${diff} gün önce`;
  if (diff < 30) return `${Math.floor(diff / 7)} hafta önce`;
  return fmtDay(k, { day: 'numeric', month: 'short' });
}
export function weekStart(d = new Date()) {
  const m = new Date(d); m.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return m;
}
