// Form kontrolü çekirdeği: duruş noktalarından ölçüm, titreme filtresi, kadraj kontrolü, squat tekrar sayma,
// değerlendirme ve ayrıntılı set raporu.
// Saf fonksiyonlar: kamera, model ve ekran formui.js tarafındadır; burası yalnızca sayılarla çalışır (testlerde de kullanılır).
// Noktalar MediaPipe Pose sırasındadır: x, y görüntüye göre 0–1 (y aşağı doğru artar), visibility 0–1.
// 0 burun · 11/12 omuz · 13/14 dirsek · 15/16 bilek · 23/24 kalça · 25/26 diz · 27/28 ayak bileği · 29/30 topuk · 31/32 ayak ucu (tek: sol, çift: sağ)
export const BONES = [[11, 12], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28], [11, 13], [13, 15], [12, 14], [14, 16], [27, 29], [29, 31], [27, 31], [28, 30], [30, 32], [28, 32]];
const deg = r => (r * 180) / Math.PI;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

// b köşesindeki açı (derece)
export function angle(a, b, c) {
  const v1 = [a.x - b.x, a.y - b.y], v2 = [c.x - b.x, c.y - b.y];
  const d = Math.hypot(...v1) * Math.hypot(...v2);
  return d ? deg(Math.acos(clamp((v1[0] * v2[0] + v1[1] * v2[1]) / d, -1, 1))) : 180;
}

// ── Titreme filtresi (One Euro): dururken güçlü yumuşatır, hızlı harekette gecikmeyi azaltır. t saniye.
export function oneEuro({ minCutoff = 1.2, beta = 8, dCutoff = 1 } = {}) {
  let x0 = null, dx0 = 0, t0 = 0;
  const alpha = (cut, dt) => 1 / (1 + 1 / (2 * Math.PI * cut * dt));
  return (x, t) => {
    if (x0 == null) { x0 = x; t0 = t; return x; }
    const dt = Math.max(1e-3, t - t0); t0 = t;
    dx0 += alpha(dCutoff, dt) * ((x - x0) / dt - dx0);
    x0 += alpha(minCutoff + beta * Math.abs(dx0), dt) * (x - x0);
    return x0;
  };
}
// Tüm noktalar için filtre: (noktalar, milisaniye) → yumuşatılmış noktalar
export function createSmoother() {
  const f = [];
  return (lm, tMs) => lm.map((p, i) => {
    const g = (f[i] ||= [oneEuro(), oneEuro()]);
    return { x: g[0](p.x, tMs / 1000), y: g[1](p.y, tMs / 1000), z: p.z, visibility: p.visibility };
  });
}

// ── Kadraj kontrolü: 'back' geri git (vücut sığmıyor), 'closer' yaklaş (çok uzak), 'ok' iyi, 'none' kimse yok
export function framing(lm) {
  if (!lm || lm.length < 33) return { state: 'none' };
  const v = i => lm[i].visibility ?? 1;
  const top = lm[0].y, bot = Math.max(lm[27].y, lm[28].y), h = bot - top;
  if (Math.max(v(11), v(12), v(23), v(24)) < 0.5) return { state: 'none' };
  if (v(0) < 0.5 || Math.max(v(27), v(28)) < 0.5 || top < 0.03 || bot > 0.97 || h > 0.86) return { state: 'back', h };
  if (h < 0.42) return { state: 'closer', h };
  return { state: 'ok', h };
}

// ── Bir kareden ölçüm. aspect = görüntü genişliği / yüksekliği. calib.thigh: önden çekimde dik dururken uyluğun dikey boyu.
// view: 'side' yandan, 'front' önden, 'angled' çapraz (yandan gibi ölçülür ama güven düşük).
// depth: uyluğun yataya göre açısı (dik dururken ~-90°, paralelde 0°, altında artı).
// Yandan: lean gövdenin öne eğimi, heelUp topuğun ayak ucuna göre yüksekliği (ayak boyuna oranla), sx omzun ayak bileğine göre yatay konumu (bacak boyuna oranla).
// Önden: kneeRatio diz aralığı / ayak aralığı, shift kalça ortasının ayak ortasından sapması (ayak aralığına oranla; artı = kişinin soluna).
export function measure(lm, aspect = 1, calib = {}) {
  if (!lm || lm.length < 33) return { ok: false, why: 'none' };
  const P = i => ({ x: lm[i].x * aspect, y: lm[i].y, v: lm[i].visibility ?? 1 });
  const ls = P(11), rs = P(12), lh = P(23), rh = P(24), lk = P(25), rk = P(26), la = P(27), ra = P(28);
  const Lv = Math.min(ls.v, lh.v, lk.v, la.v), Rv = Math.min(rs.v, rh.v, rk.v, ra.v);
  if (Math.max(Lv, Rv) < 0.5) return { ok: false, why: 'hidden' };
  const torso = dist(mid(ls, rs), mid(lh, rh));
  if (torso < 0.08) return { ok: false, why: 'far' };
  const w = Math.abs(ls.x - rs.x) / torso;
  const view = w < 0.45 ? 'side' : w > 0.8 && Math.min(Lv, Rv) >= 0.5 ? 'front' : 'angled';
  if (view === 'front') {
    const thighV = (lk.y - lh.y + (rk.y - rh.y)) / 2, thighMax = Math.max(calib.thigh || 0, thighV, 1e-6);
    const ankleW = Math.abs(la.x - ra.x) || 1e-6;
    return {
      ok: true, view, side: 'both', idx: { sh: 11, hip: 23, knee: 25, ankle: 27 },
      knee: (angle(lh, lk, la) + angle(rh, rk, ra)) / 2,
      depth: -deg(Math.asin(clamp(thighV / thighMax, -1, 1))),
      lean: null, heelUp: null, sx: null, thighV,
      kneeRatio: Math.abs(lk.x - rk.x) / ankleW,
      shift: ((mid(lh, rh).x - mid(la, ra).x) / ankleW) * Math.sign(lh.x - rh.x || 1),
      bar: mid(lm[11], lm[12]),
    };
  }
  const L = Lv >= Rv, [sh, hip, knee, ankle] = L ? [ls, lh, lk, la] : [rs, rh, rk, ra];
  const heel = P(L ? 29 : 30), toe = P(L ? 31 : 32), foot = dist(heel, toe), leg = dist(hip, knee) + dist(knee, ankle);
  return {
    ok: true, view, side: L ? 'l' : 'r', idx: L ? { sh: 11, hip: 23, knee: 25, ankle: 27 } : { sh: 12, hip: 24, knee: 26, ankle: 28 },
    knee: angle(hip, knee, ankle),
    depth: deg(Math.atan2(hip.y - knee.y, Math.abs(hip.x - knee.x) || 1e-6)),
    lean: deg(Math.atan2(Math.abs(sh.x - hip.x), hip.y - sh.y)),
    heelUp: foot > 0.01 && Math.min(heel.v, toe.v) > 0.4 ? (toe.y - heel.y) / foot : null,
    sx: leg ? (sh.x - ankle.x) / leg : null,
    kneeRatio: null, shift: null,
    bar: { x: lm[L ? 11 : 12].x, y: lm[L ? 11 : 12].y },
  };
}

// ── Squat tekrar sayacı: uyluk açısında tepe/dip takibi. Uyluk son dik duruştan 25° yatınca iniş başlar,
// en alt noktadan 25° kalkınca kalkış sayılır; kalkış bitince (dikilince ya da yeniden inmeye başlayınca) tekrar tamamlanır. Sabit "tam dikil" eşiği yoktur: dizini üstte kilitlemeyenlerin tekrarları da sayılır.
export function createSquat() {
  let phase = 'up', s = null, rep = null, lost = 0, valley = -90, base = {}, heelS = 0, top = 0, tTop = 0;
  const calib = { thigh: 0 }, reps = [], hist = [];
  const ema = (prev, v, a = 0.45) => (prev == null ? v : prev + a * (v - prev));
  const reset = () => { phase = 'up'; rep = null; s = null; valley = -90; hist.length = 0; };
  const close = () => {
    const done = rep; rep = null; phase = 'up'; valley = Math.min(top, s.depth);
    const out = {
      n: reps.length + 1, view: done.view, t0: done.t0, tBottom: done.tBottom, t1: tTop,
      depth: done.depth, lean: done.lean, downMs: done.tBottom - done.t0, upMs: tTop - done.tBottom,
      heel: done.base.heel != null ? done.heel : null, drift: done.sxMax != null ? done.sxMax - done.sxMin : null,
      valgus: done.ratioMin != null && done.base.ratio ? 1 - done.ratioMin / done.base.ratio : null,
      shift: done.view === 'front' ? done.shift : null, path: done.path,
    };
    Object.assign(out, judgeSquat(out));
    reps.push(out);
    return out;
  };
  return {
    reps, calib,
    // Set biterken kalkışı süren son tekrarı da kapatır
    flush() { return phase === 'rise' ? close() : null; },
    get phase() { return phase === 'rise' ? 'down' : phase; },
    get live() { return s; },
    get current() { return rep; },
    // Kareyi ölç (önden çekim kalibrasyonunu günceller)
    read(lm, aspect) {
      const m = measure(lm, aspect, calib);
      if (m.ok && m.view === 'front') calib.thigh = Math.max(calib.thigh, m.thighV);
      return m;
    },
    // m: ölçüm, t: milisaniye. Tekrar bittiğinde değerlendirilmiş tekrarı döndürür, yoksa null.
    update(m, t) {
      if (!m.ok) { if (!lost) lost = t; if (t - lost > 1200) reset(); return null; }
      lost = 0;
      s = { depth: ema(s?.depth, m.depth), knee: ema(s?.knee, m.knee), lean: m.lean == null ? null : ema(s?.lean, m.lean) };
      hist.push([t, m.depth]); while (hist.length && t - hist[0][0] > 4000) hist.shift();
      if (phase === 'up') {
        valley = Math.min(valley, s.depth);
        if (s.depth < -70) base = { heel: m.heelUp, ratio: m.kneeRatio, shift: m.shift }; // dik duruştaki son değerler
        if (!(s.depth > valley + 25 && s.depth > -65)) return null;
        // İnişin başladığı an: geriye doğru son dik duruşu (yerel en düşük açı) bul, ondan 5° ayrıldığı kareyi al.
        // Sabit bir "en dik" değerine bakılmaz: sehpadan çıkarken daha dik durup sonra hafif bükük bekleyen kişide süre şişmesin.
        let lo = Infinity, t0 = hist[0][0];
        for (let i = hist.length - 1; i >= 0 && hist[i][1] <= lo + 2; i--) lo = Math.min(lo, hist[i][1]);
        for (let i = hist.length - 1; i >= 0; i--) if (hist[i][1] <= lo + 5) { t0 = hist[i][0]; break; }
        phase = 'down'; heelS = 0;
        rep = { t0, tBottom: t, sd: s.depth, depth: m.depth, lean: s.lean, heel: 0, sxMin: m.sx, sxMax: m.sx, ratioMin: m.kneeRatio, shift: 0, view: m.view, base: { ...base }, path: [] };
        return null;
      }
      if (phase === 'rise') {
        // Kalkışın sonu: dik duruşa ulaşıldı, yükseliş durdu (yeniden iniyor) ya da 2,5 sn geçti
        if (m.depth < top - 0.5) { top = m.depth; tTop = t; }
        if (m.sx != null) { rep.sxMin = Math.min(rep.sxMin ?? m.sx, m.sx); rep.sxMax = Math.max(rep.sxMax ?? m.sx, m.sx); }
        if (m.bar) rep.path.push([t, m.bar.x, m.bar.y]);
        if (!(m.depth < -72 || m.depth > top + 8 || t - tTop > 250 || t - rep.tBottom > 3500)) return null;
        return close();
      }
      rep.sd = Math.max(rep.sd, s.depth);
      // Ham değer: yumuşatma hızlı tekrarda en alt noktayı ve anını kaçırır, bu da haksız "sığ" uyarısı ve yanlış tempo olur
      if (m.depth > rep.depth) { rep.depth = m.depth; rep.tBottom = t; }
      if (s.lean != null) rep.lean = Math.max(rep.lean ?? 0, s.lean);
      if (m.heelUp != null && rep.base.heel != null) { heelS = ema(heelS, m.heelUp - rep.base.heel, 0.3); rep.heel = Math.max(rep.heel, heelS); }
      if (m.sx != null) { rep.sxMin = Math.min(rep.sxMin ?? m.sx, m.sx); rep.sxMax = Math.max(rep.sxMax ?? m.sx, m.sx); }
      if (m.kneeRatio != null) rep.ratioMin = Math.min(rep.ratioMin ?? m.kneeRatio, m.kneeRatio);
      if (m.shift != null) { const d = m.shift - (rep.base.shift ?? 0); if (Math.abs(d) > Math.abs(rep.shift)) rep.shift = d; }
      if (m.bar) rep.path.push([t, m.bar.x, m.bar.y]);
      if (s.depth > rep.sd - 25) return null;
      if (rep.sd < -45) { rep = null; phase = 'up'; valley = s.depth; return null; } // küçük kıpırdanma, tekrar değil
      phase = 'rise'; top = m.depth; tTop = t;
      return null;
    },
  };
}

// ── Tek tekrarın değerlendirmesi. Eşikler ihtiyatlıdır: emin olunmayan durumda uyarı verilmez.
export const ISSUES = {
  half: { bad: true, title: 'Yarım tekrar', text: 'Kalçan diz hizasına inmiyor.', say: 'Daha derin in',
    fix: 'Ağırlığı azalt ve her tekrarda kalça kıvrımın diz hizasına gelene kadar in. Bir kutu ya da sehpaya hafifçe dokunarak (box squat) derinliği öğrenebilirsin. Ayak bileği sertse topuklarının altına ince plaka koymak ya da halter ayakkabısı işe yarar.' },
  shallow: { title: 'Paralele az kaldı', text: 'Derinlik birkaç derece eksik.', say: 'Biraz daha derin',
    fix: 'En altta yarım saniye durarak (duraklamalı squat) son birkaç dereceyi kazan. Çömelmiş hâlde 30–60 saniye beklemek (derin squat duruşu) kalça ve bilek hareketliliğini açar.' },
  lean: { title: 'Gövde fazla öne yatıyor', text: 'Sırt açısı yükü bele bindiriyor.', say: 'Göğsünü dik tut',
    fix: 'İnmeden önce nefes alıp karnını sık, göğsünü yukarıda tut ve dizlerinin öne gitmesine izin ver. Önde tutulan yük (goblet ya da front squat) dik gövdeyi öğretir. Kalçan dizlerinden önce kalkıyorsa ağırlık fazladır.' },
  fast: { title: 'İniş çok hızlı', text: 'Kontrolsüz iniş dizlere ve bele ani yük bindirir.', say: 'Yavaş in',
    fix: 'İnişi yaklaşık 2 saniyeye yay, en altta sekme. Kontrollü iniş hem kası daha çok çalıştırır hem de dipte dengeni korur.' },
  heel: { title: 'Topuklar kalkıyor', text: 'Ağırlık ayak ucuna kayıyor.', say: 'Topuklarına bas',
    fix: 'Ağırlığı ayağın ortasında tut; ayak başparmağı, serçe parmak ve topuk yere basılı kalsın. Sebep çoğunlukla ayak bileği sertliğidir: duvara diz değdirme esnetmesi yap, geçici olarak topuk altına plaka koy.' },
  drift: { title: 'Yük öne-arkaya geziyor', text: 'Omuz hattı ayak ortasının üstünde kalmıyor.', say: 'Ağırlığı ortada tut',
    fix: 'Halter, inerken de kalkarken de ayak ortasının tam üstünde dikey bir çizgide gitmeli. İnişi kalça ve dizle aynı anda başlat; yalnızca kalçayı geri atmak ya da yalnızca dizleri öne sürmek yükü gezdirir.' },
  valgus: { bad: true, title: 'Dizler içe çöküyor', text: 'Kalkarken dizler birbirine yaklaşıyor.', say: 'Dizlerini dışarı it',
    fix: 'Dizlerini ayak uçlarının baktığı yöne doğru it; "yeri ayaklarınla ikiye ayırıyormuş gibi" düşün. Dizlerin üstüne takılan direnç bandıyla squat ve yan yürüyüş kalça yan kaslarını güçlendirir. Düzelene kadar ağırlığı azalt.' },
  shift: { title: 'Kalça bir yana kayıyor', text: 'İki bacağa eşit yüklenmiyorsun.', say: 'İki bacağa eşit yüklen',
    fix: 'Kaydığın taraf genellikle güçlü olan bacaktır. Tek bacak çalışmaları (bulgarian split squat, tek bacak leg press) ekle ve zayıf taraftan başla. Kayma hep aynı yöne ve ağrılıysa bir uzmana göster.' },
};
export function judgeSquat(r) {
  const ids = [];
  if (r.depth < -22) ids.push('half'); else if (r.depth < -8) ids.push('shallow');
  if (r.valgus != null && r.valgus > 0.25) ids.push('valgus');
  if (r.lean != null && r.lean > 58) ids.push('lean');
  if (r.heel != null && r.heel > 0.45) ids.push('heel'); // ayak noktaları en gürültülü ölçüm: eşik yüksek
  if (r.drift != null && r.drift > 0.32) ids.push('drift');
  if (r.shift != null && Math.abs(r.shift) > 0.22) ids.push('shift');
  if (r.downMs < 450) ids.push('fast');
  const notes = ids.map(id => ({ id, ...ISSUES[id] })).sort((a, b) => !!b.bad - !!a.bad);
  return { notes, grade: notes.some(n => n.bad) ? 'bad' : notes.length ? 'ok' : 'good' };
}
// Bir tekrarın tek cümlelik ölçüm açıklaması (dondurulmuş karede gösterilir)
export function describeRep(r) {
  const d = Math.round(Math.abs(r.depth));
  const depth = r.depth >= 3 ? `Kalçan diz hizasının ${d}° altına indi` : r.depth >= -8 ? 'Kalçan diz hizasına indi' : `Kalçan diz hizasının ${d}° üstünde kaldı`;
  const extra = r.notes.filter(n => !['half', 'shallow'].includes(n.id)).map(n => n.title.toLocaleLowerCase('tr-TR'));
  return `${r.n}. tekrar: ${depth}${extra.length ? '; ' + extra.join(', ') : ''}.`;
}

// ── Set raporu: özet, yorgunluk eğilimi, en zayıf tekrar ve öncelik sırasına dizilmiş öneriler
export function report(reps) {
  const n = reps.length, avg = (k, list = reps) => { const v = list.map(r => r[k]).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const count = {};
  for (const r of reps) for (const x of r.notes) count[x.id] = (count[x.id] || 0) + 1;
  const issues = Object.entries(count).map(([id, c]) => ({ id, n: c, ...ISSUES[id] })).sort((a, b) => !!b.bad - !!a.bad || b.n - a.n);
  const pts = r => (r.grade === 'good' ? 100 : r.grade === 'ok' ? 100 - 15 * r.notes.length : 55 - 10 * (r.notes.length - 1));
  // Yorgunluk: son yarıdaki tekrarlar ilk yarıya göre ne kadar yavaş kalkıyor ve ne kadar sığ
  let fatigue = null;
  if (n >= 4) {
    const h = Math.floor(n / 2), a = reps.slice(0, h), b = reps.slice(n - h);
    fatigue = { slow: avg('upMs', b) / Math.max(1, avg('upMs', a)) - 1, depthLoss: avg('depth', a) - avg('depth', b) };
    fatigue.level = fatigue.slow > 0.5 || fatigue.depthLoss > 10 ? 'high' : fatigue.slow > 0.2 || fatigue.depthLoss > 5 ? 'some' : 'none';
  }
  const worst = n ? reps.reduce((w, r) => (pts(r) < pts(w) || (pts(r) === pts(w) && r.depth < w.depth) ? r : w)) : null;
  return {
    reps: n, good: reps.filter(r => r.grade === 'good').length, view: reps[0]?.view || null,
    score: n ? Math.round(clamp(reps.reduce((a, r) => a + pts(r), 0) / n, 0, 100)) : 0,
    depth: avg('depth') ?? 0, lean: avg('lean'), downMs: avg('downMs') ?? 0, upMs: avg('upMs') ?? 0,
    heel: avg('heel'), drift: avg('drift'), valgus: avg('valgus'), shift: avg('shift'),
    issues, fatigue, worst: worst ? worst.n : null,
  };
}
