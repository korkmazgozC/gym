// Akıllı koç: kayıtlı veriden plato, haftalık hacim dengesi, hafif hafta ihtiyacı ve kalori ayarı çıkarır.
// Arayüzden bağımsız saf fonksiyonlar; uygulama verisi (db) ve hareket sözlüğü dışarıdan verilir.
const DAY = 864e5;
const parse = k => new Date(k + 'T12:00:00');
const keyOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const shift = (k, n) => { const d = parse(k); d.setDate(d.getDate() + n); return keyOf(d); };
const gap = (a, b) => Math.round((parse(b) - parse(a)) / DAY);
const mean = a => (a.length ? a.reduce((t, x) => t + x, 0) / a.length : 0);
const fmt = (n, d = 1) => (Math.round(n * 10 ** d) / 10 ** d).toLocaleString('tr-TR');

// Yardımcı kasların bölgesi (yardımcı kas yarım set sayılır)
const SEC = { 'Omuz': 'omuz', 'Kalça': 'bacak', 'Arka bacak': 'bacak', 'Baldır': 'bacak', 'Ön bacak': 'bacak', 'İç bacak': 'bacak', 'Bacak': 'bacak',
  'Triceps': 'kol', 'Biceps': 'kol', 'Ön kol': 'kol', 'Karın': 'karin', 'Trapez': 'sirt', 'Orta sırt': 'sirt', 'Bel': 'sirt', 'Latissimus': 'sirt', 'Sırt': 'sirt', 'Göğüs': 'gogus' };
export const VOLUME_GOAL = { gogus: [10, 20], sirt: [10, 20], bacak: [10, 22], omuz: [8, 20], kol: [8, 20], karin: [6, 15] };

// ── Hareket eğilimi: son seanslarda en iyi set ilerliyor mu?
export function exerciseTrend(sets, score, today) {
  const by = new Map();
  for (const s of sets) { if (s.warm) continue; const v = score(s); if (!(v > 0)) continue; if (!by.has(s.date) || v > by.get(s.date).best) by.set(s.date, { date: s.date, best: v, set: s }); }
  const ses = [...by.values()].sort((a, b) => (a.date < b.date ? -1 : 1)).filter(x => gap(x.date, today) <= 84);
  if (ses.length < 4 || gap(ses.at(-1).date, today) > 21) return null;
  const last3 = ses.slice(-3), prior = ses.slice(0, -3);
  const priorMax = Math.max(...prior.map(x => x.best)), lastMax = Math.max(...last3.map(x => x.best));
  // Kaç seanstır önceki en iyinin üstüne çıkılamadı
  let stuck = 0, run = -Infinity;
  const maxBefore = ses.map(x => { const m = run; run = Math.max(run, x.best); return m; });
  for (let i = ses.length - 1; i > 0 && ses[i].best <= maxBefore[i] * 1.005; i--) stuck++;
  const since = ses[ses.length - stuck]?.date || ses.at(-1).date;
  const base = { sessions: ses.length, stuck, weeks: Math.max(1, Math.round(gap(since, today) / 7)), peak: ses.reduce((a, b) => (b.best > a.best ? b : a)).set, lastSet: ses.at(-1).set,
    pct: ((ses.at(-1).best - ses[0].best) / ses[0].best) * 100 };
  if (lastMax > priorMax * 1.005) return { state: 'up', ...base };
  if (gap(last3[0].date, today) < 12) return { state: 'flat', ...base };
  if (lastMax < priorMax * 0.95 && last3[2].best <= last3[0].best) return { state: 'down', ...base, drop: (1 - lastMax / priorMax) * 100 };
  return { state: 'plateau', ...base };
}

// ── Haftalık hacim: son 4 haftada bölge başına ortalama set (ana kas 1, yardımcı kas 0,5)
export function volume(sets, getEx, today) {
  const first = sets.reduce((m, s) => (s.date < m ? s.date : m), today);
  const n = Math.min(4, Math.max(1, Math.floor((gap(first, today) + 1) / 7)));
  const from = shift(today, -(7 * n - 1)), cur0 = shift(today, -6);
  const per = Object.fromEntries(Object.keys(VOLUME_GOAL).map(k => [k, { sum: 0, cur: 0 }])), sub = {};
  for (const s of sets) {
    if (s.warm || s.date < from || s.date > today) continue;
    const ex = getEx(s.exId); if (!ex) continue;
    const credit = {};
    if (per[ex.region]) credit[ex.region] = 1;
    for (const m of ex.secondary || []) { const r = SEC[m]; if (r && !credit[r]) credit[r] = 0.5; }
    for (const [r, c] of Object.entries(credit)) { per[r].sum += c; if (s.date >= cur0) per[r].cur += c; }
    if (ex.sub) sub[`${ex.region}/${ex.sub}`] = (sub[`${ex.region}/${ex.sub}`] || 0) + 1 / n;
  }
  for (const k in per) { per[k].avg = per[k].sum / n; per[k].goal = VOLUME_GOAL[k]; }
  return { weeks: n, days: gap(first, today) + 1, per, sub };
}

// ── Hafif hafta (deload): üst üste kaç haftadır tam yükle çalışılıyor?
export function deload(sets, today, { lastDeload = null, downs = 0 } = {}) {
  const wk = Array(12).fill(0);
  for (const s of sets) { if (s.warm) continue; const i = Math.floor(gap(s.date, today) / 7); if (i >= 0 && i < 12) wk[i]++; }
  const ref = mean(wk.slice(1, 5).filter(Boolean));
  let streak = 0;
  for (let i = 1; i < 12; i++) {
    if (wk[i] < Math.max(8, ref * 0.6)) break;
    if (lastDeload && shift(today, -7 * i - 6) <= lastDeload) break;
    streak++;
  }
  const rp = sets.filter(s => !s.warm && s.rpe && gap(s.date, today) <= 14).map(s => s.rpe);
  const hard = rp.length >= 8 && mean(rp) >= 9;
  const recent = lastDeload && gap(lastDeload, today) < 21;
  const need = !recent && (streak >= 6 || (streak >= 4 && (downs >= 2 || hard)));
  return { need, streak, hard, rpe: rp.length ? mean(rp) : null, weekly: wk };
}

// ── Kendini ayarlayan kalori: kilo eğilimi hedef hıza uymuyorsa günlük kaloriyi düzelt
export const RATE = { lose: -0.5, maintain: 0, gain: 0.25 }; // kg / hafta
export function calorieTune({ weights, food, goal, today, lastAdj = null, tdee = null, noDeficit = false, bmi = null }) {
  const from = shift(today, -27), start = lastAdj && lastAdj > from ? lastAdj : from;
  const w = weights.filter(x => x.date >= start && x.date <= today && x.kg > 0).sort((a, b) => (a.date < b.date ? -1 : 1));
  const span = w.length ? gap(w[0].date, w.at(-1).date) : 0;
  if (w.length < 3 || span < 13) return { ready: false, entries: w.length, span, need: lastAdj && lastAdj > from ? 'adj' : 'data' };
  // En küçük kareler eğimi (kg/gün)
  const xs = w.map(x => gap(w[0].date, x.date)), ys = w.map(x => x.kg), mx = mean(xs), my = mean(ys);
  const slope = xs.reduce((t, x, i) => t + (x - mx) * (ys[i] - my), 0) / xs.reduce((t, x) => t + (x - mx) ** 2, 0);
  const perWeek = slope * 7, target = RATE[goal] ?? 0;
  const logged = Object.entries(food || {}).filter(([d, f]) => d >= w[0].date && d <= w.at(-1).date && f.kcal >= 800);
  const intake = logged.length >= 10 ? mean(logged.map(([, f]) => f.kcal)) : null;
  const realTdee = intake ? intake - slope * 7700 : null; // 1 kg ≈ 7700 kcal
  const tol = goal === 'maintain' ? 0.2 : 0.15;
  let delta = 0;
  if (Math.abs(perWeek - target) > tol) delta = (target - perWeek) * 7700 / 7;
  delta = Math.max(-300, Math.min(300, Math.round(delta / 50) * 50));
  if (noDeficit && delta < 0) delta = 0;
  if (bmi != null && bmi < 18.5 && delta < 0) delta = 0;
  return { ready: true, perWeek, target, delta, entries: w.length, span, intake, realTdee, days: logged.length, estTdee: tdee };
}

// ── Hepsini birleştir: öncelik sırasına dizilmiş öneriler
export function analyze(db, { getEx, score, today, regionName, metrics = null }) {
  const sets = db.sets, out = [];
  const byEx = new Map();
  for (const s of sets) (byEx.get(s.exId) || byEx.set(s.exId, []).get(s.exId)).push(s);
  const trends = [];
  for (const [id, ss] of byEx) { const ex = getEx(id); if (!ex) continue; const t = exerciseTrend(ss, s => score(ex, s), today); if (t) trends.push({ ex, ...t }); }
  const downs = trends.filter(t => t.state === 'down'), plats = trends.filter(t => t.state === 'plateau').sort((a, b) => b.stuck - a.stuck), ups = trends.filter(t => t.state === 'up').sort((a, b) => b.pct - a.pct);
  const goal = db.profile.goal, st = db.settings;
  // İlk 8 hafta: yeni başlayan (ya da uygulamaya yeni geçen) için eşikler yumuşak.
  // Bu dönemde ilerleme dalgalıdır; plato ve hafif hafta uyarısı erken olur, haftalık set hedefi de yarısıdır.
  const first = sets.reduce((m, s) => (!m || s.date < m ? s.date : m), null);
  const novice = !first || gap(first, today) < 56;
  const minSets = v => (novice ? Math.ceil(v.goal[0] / 2) : v.goal[0]);

  const dl = deload(sets, today, { lastDeload: st.deloadStart || null, downs: downs.length });
  const active = !!(st.deloadUntil && st.deloadUntil >= today);
  if (active) out.push({ id: 'deload-on', kind: 'deload', pri: 100, icon: 'moon', tone: 'violet', title: `Hafif hafta sürüyor · ${gap(today, st.deloadUntil) + 1} gün kaldı`,
    text: 'Antrenmanlarda set sayısı azaltıldı ve ağırlıklar %10 hafifletildi. Tekniğe odaklan, tükenişe gitme; haftaya daha güçlü döneceksin.', action: 'deload-stop', actionLabel: 'Hafif haftayı bitir' });
  else if (dl.need && !novice) out.push({ id: 'deload', kind: 'deload', pri: 95, icon: 'moon', tone: 'violet', title: 'Hafif hafta zamanı',
    text: `${dl.streak} haftadır aralıksız tam yükle çalışıyorsun${downs.length >= 2 ? ` ve ${downs.length} harekette güç düşüyor` : dl.hard ? ` ve setlerin ortalama zorluğu ${fmt(dl.rpe)} (çok yüksek)` : ''}. Bir hafta boyunca setleri azaltıp ağırlıkları %10 hafifletmek eklemleri ve sinir sistemini toparlar; çoğu kişi ardından rekor kırar.`,
    action: 'deload-start', actionLabel: 'Hafif haftayı başlat' });

  for (const t of downs) out.push({ id: 'down-' + t.ex.id, kind: 'down', pri: 80 + Math.min(10, t.drop), icon: 'trend', tone: 'danger', exId: t.ex.id, title: `${t.ex.name}: güç düşüyor`,
    text: `Son 3 seansta en iyi setin önceki zirvenin %${fmt(t.drop, 0)} altında. ${goal === 'lose' ? 'Kalori açığında küçük düşüşler normaldir; proteinini ve uykunu koru. ' : 'Uyku, beslenme ve dinlenme günlerini gözden geçir. '}Bir sonraki seansta ağırlığı %10 düşür, temiz tekrarlarla yeniden yüksel.` });
  for (const t of novice ? [] : plats.slice(0, 6)) {
    const r = t.lastSet.r, heavy = r <= 8;
    out.push({ id: 'plat-' + t.ex.id, kind: 'plateau', pri: 60 + Math.min(15, t.stuck * 2), icon: 'pause', tone: 'warn', exId: t.ex.id, title: `${t.ex.name}: ${t.weeks} haftadır aynı seviyede`,
      text: `${t.stuck} seanstır önceki en iyini geçemedin. ${heavy ? `2–3 hafta boyunca ağırlığı %10 düşürüp ${r + 3}–${r + 5} tekrar çalış` : `2–3 hafta boyunca ağırlığı artırıp ${Math.max(4, r - 5)}–${Math.max(6, r - 3)} tekrar çalış`}, sonra eski aralığına dön. Olmazsa benzer bir hareketle değiştir.`, alt: true });
  }

  const vol = volume(sets, getEx, today);
  if (vol.days >= 14 && sets.some(s => gap(s.date, today) <= 14)) {
    const low = Object.entries(vol.per).filter(([, v]) => v.avg < minSets(v) * 0.7).sort((a, b) => a[1].avg / a[1].goal[0] - b[1].avg / b[1].goal[0]);
    for (const [id, v] of low.slice(0, 3)) out.push({ id: 'low-' + id, kind: 'low', pri: 50 + (1 - v.avg / v.goal[0]) * 15, icon: 'bars', tone: 'blue', region: id, title: `${regionName(id)}: haftada ${fmt(v.avg)} set, az kalıyor`,
      text: `${novice ? 'İlk aylarda' : 'Kas gelişimi için'} hedef haftada en az ${minSets(v)} set. ${v.avg < 1 ? 'Bu bölgeyi programına ekle' : `Haftaya ${Math.ceil(minSets(v) - v.avg)} set daha ekle`}: bir antrenmana 1 hareket × 3 set eklemek çoğu zaman yeter.` });
    for (const [id, v] of Object.entries(vol.per).filter(([, v]) => v.avg > v.goal[1] * 1.25)) out.push({ id: 'high-' + id, kind: 'high', pri: 45, icon: 'bars', tone: 'warn', region: id, title: `${regionName(id)}: haftada ${fmt(v.avg)} set, fazla`,
      text: `${v.goal[1]} setin üzeri çoğu kişide ek kazanç getirmez, toparlanmayı zorlaştırır. Birkaç seti az çalıştığın bölgelere kaydır.` });
    const sb = k => vol.sub[k] || 0;
    const push = vol.per.gogus.avg + sb('omuz/on') + sb('omuz/yan'), pull = vol.per.sirt.avg + sb('omuz/arka');
    if (push >= 8 && push > pull * 1.5) out.push({ id: 'bal-pushpull', kind: 'balance', pri: 55, icon: 'swap', tone: 'warn', region: 'sirt', title: 'İtme, çekmeden çok fazla',
      text: `Haftada ${fmt(push)} set itme (göğüs, ön ve yan omuz), ${fmt(pull)} set çekme (sırt, arka omuz) yapıyorsun. Omuz sağlığı ve duruş için çekiş setlerini itişe yaklaştır: kürek çekiş ve face pull ekle.` });
    const quad = sb('bacak/on'), post = sb('bacak/arka') + sb('bacak/kalca');
    if (quad >= 6 && quad > post * 2) out.push({ id: 'bal-leg', kind: 'balance', pri: 52, icon: 'swap', tone: 'warn', region: 'bacak', title: 'Arka bacak geride kalıyor',
      text: `Ön bacağa haftada ${fmt(quad)}, arka bacak ve kalçaya ${fmt(post)} set düşüyor. Diz sağlığı için Romanian deadlift, leg curl veya hip thrust ekle.` });
  }

  let kcal = null;
  if (metrics) {
    kcal = calorieTune({ weights: db.weights, food: db.food, goal, today, lastAdj: db.profile.kcalAdjDate || null, tdee: metrics.tdee, noDeficit: metrics.noDeficit, bmi: metrics.bmi });
    if (kcal.ready && kcal.delta < 0) { // taban kalorinin altına inme
      const minK = metrics.noDeficit ? metrics.tdee : metrics.floor || 0;
      if (metrics.goalKcal + kcal.delta < minK) kcal.delta = -Math.floor(Math.max(0, metrics.goalKcal - minK) / 50) * 50;
    }
    if (kcal.ready && kcal.delta) {
      const next = Math.round(metrics.goalKcal + kcal.delta);
      const pace = `${kcal.perWeek > 0 ? '+' : ''}${fmt(kcal.perWeek, 2)} kg/hafta`;
      out.push({ id: 'kcal', kind: 'kcal', pri: 70, icon: 'fork', tone: 'sun', title: `Kalori hedefini ${kcal.delta > 0 ? 'artır' : 'azalt'}: ${fmt(next, 0)} kcal`,
        text: `Son ${kcal.span + 1} günde kilon ${pace} değişti; hedefin ${goal === 'maintain' ? 'sabit kalmak' : `${kcal.target > 0 ? '+' : ''}${fmt(kcal.target, 2)} kg/hafta`}. ${kcal.realTdee ? `Kayıtlarına göre gerçek günlük harcaman yaklaşık ${fmt(kcal.realTdee, 0)} kcal. ` : ''}Günlük hedefi ${Math.abs(kcal.delta)} kcal ${kcal.delta > 0 ? 'artırmak' : 'azaltmak'} seni hedef hıza getirir.`,
        action: 'kcal-apply', actionLabel: `${fmt(next, 0)} kcal olarak uygula`, delta: kcal.delta });
    }
  }
  out.sort((a, b) => b.pri - a.pri);
  return { insights: out, novice, trends, ups, plats, downs, vol, deload: { ...dl, active }, kcal };
}
