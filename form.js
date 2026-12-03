// Form kontrolü çekirdeği: duruş noktalarından açı ölçümü, tekrar sayma ve squat değerlendirmesi.
// Saf fonksiyonlar: kamera ve model app.js tarafındadır; burası yalnızca sayılarla çalışır (testlerde de kullanılır).
// Noktalar MediaPipe Pose sırasındadır: x, y görüntüye göre 0–1 (y aşağı doğru artar), visibility 0–1.
export const LM = { ls: 11, rs: 12, lh: 23, rh: 24, lk: 25, rk: 26, la: 27, ra: 28 };
export const BONES = [[11, 12], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28], [11, 13], [13, 15], [12, 14], [14, 16], [27, 31], [28, 32]];
const deg = r => (r * 180) / Math.PI;

// b köşesindeki açı (derece)
export function angle(a, b, c) {
  const v1 = [a.x - b.x, a.y - b.y], v2 = [c.x - b.x, c.y - b.y];
  const d = Math.hypot(...v1) * Math.hypot(...v2);
  return d ? deg(Math.acos(Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / d)))) : 180;
}

// Bir kareden ölçüm: kameraya dönük taraf seçilir. aspect = görüntü genişliği / yüksekliği.
// knee: diz açısı (dik dururken ~175°). depth: uyluğun yataya göre açısı (dik dururken ~-85°, paralelde 0°, altında artı).
// lean: gövdenin dikeyden öne yatma açısı. sideView: omuzlar üst üste biniyorsa (yandan çekim) doğru.
export function measure(lm, aspect = 1) {
  if (!lm || lm.length < 29) return { ok: false, why: 'none' };
  const P = i => ({ x: lm[i].x * aspect, y: lm[i].y, v: lm[i].visibility ?? 1 });
  const L = [P(LM.ls), P(LM.lh), P(LM.lk), P(LM.la)], R = [P(LM.rs), P(LM.rh), P(LM.rk), P(LM.ra)];
  const vis = s => Math.min(...s.map(p => p.v));
  const side = vis(L) >= vis(R) ? 'l' : 'r', [sh, hip, knee, ankle] = side === 'l' ? L : R;
  if (vis(side === 'l' ? L : R) < 0.5) return { ok: false, why: 'hidden' };
  const torso = Math.hypot(sh.x - hip.x, sh.y - hip.y);
  if (torso < 0.08) return { ok: false, why: 'far' };
  return {
    ok: true, side,
    knee: angle(hip, knee, ankle),
    depth: deg(Math.atan2(hip.y - knee.y, Math.abs(hip.x - knee.x) || 1e-6)),
    lean: deg(Math.atan2(Math.abs(sh.x - hip.x), hip.y - sh.y)),
    sideView: Math.abs(L[0].x - R[0].x) / torso < 0.45,
  };
}

// Squat tekrar sayacı: tepe/dip takibi. Diz açısı son tepeden 35° düşünce iniş başlar, dipten 35° yükselince tekrar biter.
// Sabit "tam dikil" eşiği kullanılmaz: dizini üstte kilitlemeyen (ör. smith, sürekli gerilim) kişilerin tekrarları da sayılır.
export function createSquat() {
  let phase = 'up', s = null, rep = null, lost = 0, peak = 0;
  const reps = [];
  const ema = (prev, v) => (prev == null ? v : prev + 0.45 * (v - prev));
  return {
    reps,
    get phase() { return phase; },
    get live() { return s; },
    // m: measure() sonucu, t: milisaniye. Tekrar bittiğinde değerlendirilmiş tekrarı döndürür, yoksa null.
    update(m, t) {
      if (!m.ok) { if (!lost) lost = t; if (t - lost > 1200) { phase = 'up'; rep = null; s = null; peak = 0; } return null; }
      lost = 0;
      s = { knee: ema(s?.knee, m.knee), depth: ema(s?.depth, m.depth), lean: ema(s?.lean, m.lean) };
      if (phase === 'up') {
        peak = Math.max(peak, s.knee);
        if (s.knee < peak - 35 && s.knee < 140) { phase = 'down'; rep = { t0: t, tBottom: t, minKnee: s.knee, depth: m.depth, lean: s.lean }; }
        return null;
      }
      if (s.knee < rep.minKnee) { rep.minKnee = s.knee; rep.tBottom = t; }
      rep.depth = Math.max(rep.depth, m.depth); // ham değer: yumuşatma hızlı tekrarda en alt noktayı kaçırır, bu da haksız "sığ" uyarısı olur
      rep.lean = Math.max(rep.lean, s.lean);
      if (s.knee < rep.minKnee + 35) return null;
      phase = 'up'; peak = s.knee;
      const done = rep; rep = null;
      if (done.minKnee > 120) return null; // küçük kıpırdanma, tekrar değil
      const out = { n: reps.length + 1, minKnee: done.minKnee, depth: done.depth, lean: done.lean, downMs: done.tBottom - done.t0, upMs: t - done.tBottom };
      Object.assign(out, judgeSquat(out));
      reps.push(out);
      return out;
    },
  };
}

// Tek tekrarın değerlendirmesi. Eşikler ihtiyatlıdır: emin olunmayan durumda uyarı verilmez.
export function judgeSquat(r) {
  const notes = [];
  if (r.depth < -22) notes.push({ id: 'half', bad: true, text: 'Yarım tekrar: kalçan diz hizasına kadar insin', say: 'Daha derin in' });
  else if (r.depth < -8) notes.push({ id: 'shallow', text: 'Biraz daha derin: paralele çok az kaldı', say: 'Biraz daha derin' });
  if (r.lean > 58) notes.push({ id: 'lean', text: 'Gövden fazla öne yatıyor: göğsünü dik tut, karnını sık', say: 'Göğsünü dik tut' });
  if (r.downMs < 400) notes.push({ id: 'fast', text: 'İnişi kontrol et: yaklaşık 2 saniyede in', say: 'Yavaş in' });
  return { notes, grade: notes.some(n => n.bad) ? 'bad' : notes.length ? 'ok' : 'good' };
}

// Set özeti: en sık görülen sorun öne çıkar
export function summarize(reps) {
  const count = {};
  for (const r of reps) for (const n of r.notes) (count[n.id] ||= { n: 0, text: n.text }).n++;
  const issues = Object.entries(count).sort((a, b) => b[1].n - a[1].n).map(([id, v]) => ({ id, n: v.n, text: v.text }));
  const avg = k => (reps.length ? reps.reduce((a, r) => a + r[k], 0) / reps.length : 0);
  return { reps: reps.length, good: reps.filter(r => r.grade === 'good').length, depth: avg('depth'), lean: avg('lean'), downMs: avg('downMs'), issues };
}
