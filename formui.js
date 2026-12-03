// Form kontrolü ekranı: kamera ya da galeriden video, duruş modeli, renkli yönlendirme, canlı çizim, kayıt, tekrar izleme ve rapor.
// Ölçüm ve değerlendirme form.js'tedir. Görüntü cihazdan çıkmaz; kayıt yalnızca bellekte tutulur ve ekran kapanınca silinir.
// Duruş modeli: MediaPipe Pose (Apache 2.0), vendor/mediapipe altında; ilk kullanımda indirilir, sonra internetsiz çalışır.
import { BONES, createSmoother, framing, createSquat, describeRep, report } from './form.js';
import { esc, fmtN, fmtInt, clamp } from './util.js';
import { icon } from './icons.js';

export const FORM_EX = new Set(['squat', 'bodyweight-squat', 'goblet-squat', 'front-squat', 'smith-squat', 'box-squat', 'db-squat', 'kb-front-squat']);

// ── Model: önce tam model; telefon yetişemezse hafif modele geçilir ve bu tercih hatırlanır.
const PREF = 'gymtakip.pose';
const pose = { model: null, kind: null, lib: null, files: null };
async function loadPose(kind) {
  kind ||= localStorage.getItem(PREF) === 'lite' ? 'lite' : 'full';
  if (pose.model && pose.kind === kind) return pose.model;
  pose.lib ||= await import('./vendor/mediapipe/vision_bundle.js');
  pose.files ||= await pose.lib.FilesetResolver.forVisionTasks(new URL('vendor/mediapipe/wasm', location.href).href);
  const make = delegate => pose.lib.PoseLandmarker.createFromOptions(pose.files, { baseOptions: { modelAssetPath: new URL(`vendor/mediapipe/pose_landmarker_${kind}.task`, location.href).href, delegate }, runningMode: 'VIDEO', numPoses: 1 });
  let model;
  try { model = await make('GPU'); } catch { model = await make('CPU'); }
  try { pose.model?.close(); } catch { /* kapalı */ }
  pose.model = model; pose.kind = kind;
  return model;
}

// ── Çizim. Ayna görüntüsünde x elle çevrilir; böylece yazılar ters çıkmaz.
const TONE = { red: '#ff5a6e', yellow: '#ffc93c', blue: '#4fb6ff' };
const depthTone = d => (d >= -8 ? 'blue' : d >= -22 ? 'yellow' : 'red');
function fit(canvas, vw, vh, cover) {
  const u = Math.min(2, window.devicePixelRatio || 1), cw = Math.round(canvas.clientWidth * u), ch = Math.round(canvas.clientHeight * u);
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  const s = cover ? Math.max(cw / vw, ch / vh) : Math.min(cw / vw, ch / vh);
  return { u, w: vw * s, h: vh * s, ox: (cw - vw * s) / 2, oy: (ch - vh * s) / 2 };
}
function paint(ctx, g, lm, m, { mirror = false, path = null, active = false, plain = false } = {}) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  if (!lm) return;
  const X = p => g.ox + (mirror ? 1 - p.x : p.x) * g.w, Y = p => g.oy + p.y * g.h, seen = p => (p.visibility ?? 1) > 0.5;
  const side = Math.min(ctx.canvas.width, ctx.canvas.height), lw = Math.max(3 * g.u, side / 105), fs = Math.max(13 * g.u, side / 26);
  const line = (a, b) => { ctx.beginPath(); ctx.moveTo(X(a), Y(a)); ctx.lineTo(X(b), Y(b)); ctx.stroke(); };
  const label = (text, x, y, color = '#fff') => {
    ctx.font = `700 ${fs}px Outfit, -apple-system, sans-serif`;
    const w = ctx.measureText(text).width + fs * 0.9, h = fs * 1.55;
    x = clamp(x, w / 2 + 4, ctx.canvas.width - w / 2 - 4); y = clamp(y, h / 2 + 4, ctx.canvas.height - h / 2 - 4);
    ctx.fillStyle = 'rgba(10,11,18,.78)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill();
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y + fs * 0.04);
  };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([]);
  ctx.lineWidth = lw; ctx.strokeStyle = m?.ok ? 'rgba(255,255,255,.8)' : 'rgba(255,255,255,.4)';
  for (const [a, b] of BONES) if (seen(lm[a]) && seen(lm[b])) line(lm[a], lm[b]);
  if (!m?.ok || plain) return;
  const col = TONE[depthTone(m.depth)], front = m.view === 'front';
  const thighs = front ? [[23, 25], [24, 26]] : [[m.idx.hip, m.idx.knee]];
  for (const [hi, ki] of thighs) {
    const h = lm[hi], k = lm[ki], len = Math.hypot(X(h) - X(k), Y(h) - Y(k)) || 1, dir = Math.sign(X(h) - X(k)) || 1;
    if (!front) { // paralel çizgisi: kalça kıvrımının inmesi gereken seviye
      ctx.setLineDash([lw * 2, lw * 2.4]); ctx.lineWidth = lw * 0.7; ctx.strokeStyle = 'rgba(255,255,255,.9)';
      ctx.beginPath(); ctx.moveTo(X(k) - dir * len * 0.25, Y(k)); ctx.lineTo(X(k) + dir * len * 1.3, Y(k)); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.lineWidth = lw * 2; ctx.strokeStyle = col; line(h, k);
  }
  if (front) {
    // Önden: dizler ve ayaklar arası çizgi ile ayak ortasından çıkan şakül (kalça kayması buna göre okunur)
    ctx.lineWidth = lw * 0.8; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.setLineDash([lw * 2, lw * 2.4]);
    line(lm[25], lm[26]); line(lm[27], lm[28]);
    const ax = (X(lm[27]) + X(lm[28])) / 2, ay = (Y(lm[27]) + Y(lm[28])) / 2, hy = (Y(lm[23]) + Y(lm[24])) / 2, hx = (X(lm[23]) + X(lm[24])) / 2;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax, hy - (ay - hy) * 0.25); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = Math.abs(m.shift) > 0.22 ? TONE.red : Math.abs(m.shift) > 0.12 ? TONE.yellow : TONE.blue;
    ctx.beginPath(); ctx.arc(hx, hy, lw * 1.8, 0, 7); ctx.fill();
  } else {
    // Yandan: ayak ortasından çıkan dikey çizgi; yük (omuz hattı) bunun üstünde kalmalı
    const hl = lm[m.side === 'l' ? 29 : 30], toe = lm[m.side === 'l' ? 31 : 32], sh = lm[m.idx.sh];
    if (seen(hl) && seen(toe)) {
      const fx = (X(hl) + X(toe)) / 2, fy = (Y(hl) + Y(toe)) / 2;
      ctx.lineWidth = lw * 0.6; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.setLineDash([lw, lw * 2.2]);
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, Math.min(Y(sh), fy) - lw * 6); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  if (path && path.length > 1) { // yük yolu
    ctx.lineWidth = lw * 0.9; ctx.strokeStyle = '#c9a6ff';
    ctx.beginPath(); path.forEach((p, i) => { const q = { x: p[1], y: p[2] }; if (i) ctx.lineTo(X(q), Y(q)); else ctx.moveTo(X(q), Y(q)); }); ctx.stroke();
  }
  ctx.fillStyle = '#fff';
  for (const i of new Set(BONES.flat())) if (seen(lm[i])) { ctx.beginPath(); ctx.arc(X(lm[i]), Y(lm[i]), lw * 0.85, 0, 7); ctx.fill(); }
  if (!active && m.depth < -60) return; // dik dururken sayı kalabalığı yapma
  const k = lm[m.idx.knee], h = lm[m.idx.hip], s = lm[m.idx.sh], out = front ? -1 : Math.sign(X(k) - X(h)) || 1;
  label(`${Math.round(m.knee)}°`, X(k) + out * fs * 2.4, Y(k));
  label(m.depth >= -8 ? 'paralel ✓' : `${Math.round(-m.depth)}° kaldı`, X(h) - out * fs * 3.4, Y(h), col);
  if (m.lean != null) label(`gövde ${Math.round(m.lean)}°`, (X(s) + X(h)) / 2 - out * fs * 3.6, (Y(s) + Y(h)) / 2);
}

// ── Rapor parçaları
const lvl = (v, ok, warn) => (v <= ok ? 'blue' : v <= warn ? 'yellow' : 'red');
function tiles(R) {
  const t = [], add = (title, value, sub, tone) => t.push(`<div class="fr-tile ${tone || ''}"><span>${title}</span><b>${value}</b><em>${sub}</em></div>`);
  const d = Math.round(Math.abs(R.depth));
  add('Derinlik', R.depth >= -8 ? (R.depth >= 3 ? `${d}° altı` : 'Paralel') : `${d}° eksik`, 'ortalama, paralele göre', depthTone(R.depth));
  if (R.lean != null) add('Gövde eğimi', `${fmtInt(R.lean)}°`, 'en eğik an, ortalama', lvl(R.lean, 58, 66));
  add('İniş', `${fmtN(R.downMs / 1000, 1)} sn`, 'ideal 1,5–3 sn', R.downMs >= 800 ? 'blue' : R.downMs >= 450 ? 'yellow' : 'red');
  add('Kalkış', `${fmtN(R.upMs / 1000, 1)} sn`, 'ortalama', '');
  if (R.heel != null) add('Topuk', R.heel <= 0.3 ? 'Yerde' : R.heel <= 0.45 ? 'Hafif kalktı' : 'Kalkıyor', 'ayak tabanı', lvl(R.heel, 0.3, 0.45));
  if (R.drift != null) add('Yük yolu', R.drift <= 0.2 ? 'Dikey' : R.drift <= 0.32 ? 'Biraz gezdi' : 'Geziyor', `bacak boyunun %${fmtInt(R.drift * 100)}'i`, lvl(R.drift, 0.2, 0.32));
  if (R.valgus != null) add('Diz aralığı', R.valgus <= 0.05 ? 'Sabit' : `%${fmtInt(R.valgus * 100)} daraldı`, 'en dar an, ortalama', lvl(R.valgus, 0.12, 0.25));
  if (R.shift != null) add('Sağ-sol denge', Math.abs(R.shift) <= 0.06 ? 'Ortada' : `${R.shift > 0 ? 'Sola' : 'Sağa'} %${fmtInt(Math.abs(R.shift) * 100)}`, 'kalça kayması', lvl(Math.abs(R.shift), 0.12, 0.22));
  return t.join('');
}
function fatigueText(f) {
  if (!f) return '';
  const parts = [];
  if (f.slow > 0.2) parts.push(`son tekrarlarda kalkış %${fmtInt(f.slow * 100)} yavaşladı`);
  if (f.depthLoss > 5) parts.push(`derinlik ${fmtInt(f.depthLoss)}° azaldı`);
  const head = f.level === 'high' ? 'Belirgin yorulma' : f.level === 'some' ? 'Hafif yorulma' : 'Set boyunca tutarlı';
  const tail = f.level === 'high' ? 'Formun bozulmaya başladığı yerde seti bitirmek ya da ağırlığı biraz düşürmek daha verimli.' : f.level === 'some' ? 'Bu normal; son tekrarlarda derinliği korumaya odaklan.' : 'Hız ve derinlik baştan sona aynı kaldı.';
  return `<div class="fr-fat ${f.level}"><b>${head}</b><span>${parts.length ? parts.join(', ').replace(/^./, c => c.toLocaleUpperCase('tr-TR')) + '. ' : ''}${tail}</span></div>`;
}
function reportHTML(R, reps, hasVideo) {
  const tone = R.score >= 85 ? 'blue' : R.score >= 60 ? 'yellow' : 'red';
  const viewText = R.view === 'front' ? 'Önden çekim: derinlik, diz aralığı ve sağ-sol denge ölçüldü. Gövde eğimi, topuk ve yük yolu için yandan çek.' : 'Yandan çekim: derinlik, gövde eğimi, topuk ve yük yolu ölçüldü. Dizlerin içe çökmesi ve sağ-sol denge için önden çek.';
  const bar = r => `<i class="${r.grade}" style="height:${clamp(((r.depth + 90) / 120) * 100, 8, 100)}%"><u>${r.n}</u></i>`;
  return `<div class="fr-head"><div class="fr-ring ${tone}" style="--p:${R.score}"><b class="num">${R.score}</b><span>puan</span></div>
      <div><h2>${R.reps} tekrar · ${R.good} temiz</h2><p>${R.good === R.reps ? 'Tüm tekrarlar temizdi.' : R.issues[0] ? `En çok tekrarlanan: ${esc(R.issues[0].title.toLocaleLowerCase('tr-TR'))}.` : ''}</p></div></div>
    <div class="fr-card"><div class="fr-stage" id="fr-stage"><video playsinline muted preload="auto"${hasVideo ? '' : ' hidden'}></video><canvas></canvas><button class="fr-play" id="fr-play" aria-label="Oynat">${icon('play')}</button></div>
      <input type="range" class="fr-seek" id="fr-seek" min="0" max="1000" value="0" aria-label="Zaman">
      <div class="fr-ctl"><div class="fr-chips" id="fr-chips">${reps.map(r => `<button class="${r.grade}" data-rep="${r.n}">${r.n}</button>`).join('')}</div><button class="fr-rate" id="fr-rate">1×</button></div>
      <p class="fr-cap" id="fr-cap"></p></div>
    <h3>Ölçümler</h3><div class="fr-tiles">${tiles(R)}</div>
    <h3>Tekrar tekrar derinlik</h3><div class="fr-bars"><div class="fr-par"><span>paralel</span></div>${reps.map(bar).join('')}</div>
    ${fatigueText(R.fatigue)}
    <h3>${R.issues.length ? 'Ne yapmalısın' : 'Değerlendirme'}</h3>
    ${R.issues.length ? R.issues.map(i => `<div class="fr-adv ${i.bad ? 'red' : 'yellow'}"><b>${esc(i.title)} <i>${i.n}/${R.reps} tekrar</i></b><p>${esc(i.text)} ${esc(i.fix)}</p></div>`).join('') : `<div class="fr-adv blue"><b>Temiz set</b><p>Ölçülen her şeyde iyi aralıktaydın. Aynı formu koruyarak ağırlığı kademeli artırabilirsin.</p></div>`}
    <h3>Tekrarlar</h3>
    <div class="fr-table">${reps.map(r => `<button data-rep="${r.n}"><i class="${r.grade}">${r.n}</i><span><b>${r.depth >= -8 ? (r.depth >= 3 ? `${Math.round(r.depth)}° altı` : 'Paralel') : `${Math.round(-r.depth)}° eksik`}</b> · iniş ${fmtN(r.downMs / 1000, 1)} sn · kalkış ${fmtN(r.upMs / 1000, 1)} sn<em>${r.notes.length ? esc(r.notes.map(n => n.title).join(' · ')) : 'Temiz'}</em></span></button>`).join('')}</div>
    <p class="faint small">${viewText}</p>
    <p class="faint small">Ölçümler telefonunda, tek kameradan tahminle yapılır; bol kıyafet, kötü ışık ve çapraz açı sonucu saptırabilir. Yorumlar ipucudur; ağrı ya da sakatlıkta bir uzmana danış.</p>
    <button class="btn" id="fr-again">${icon('play')} Bir set daha</button><button class="alt" id="fr-close">Kapat</button>`;
}

// ── Ekran. d: { toast, speak, unlockSpeech, keepAwake, leave, again }
export function mountForm(view, ex, d) {
  let alive = true, state = 'intro', source = 'cam', facing = 'user', mirror = false;
  let stream = null, raf = 0, lastCt = -1, tBase = 0, recT0 = 0, fileUrl = null, clipUrl = null, recorder = null, chunks = [];
  let sq = createSquat(), smooth = createSmoother(), timeline = [], audio = null;
  let tone = '', toneAt = 0, saidTone = '', saidAt = 0, okSince = 0, countEnd = 0, countN = 0, badSince = 0, lostSince = 0, flashT = 0;
  let inferMs = 0, inferN = 0, swapping = false, replayOff = null;
  view.innerHTML = `<div class="fc" data-state="intro">
    <video class="fc-v" playsinline muted></video><canvas class="fc-c"></canvas>
    <div class="fc-frame"></div>
    <div class="fc-top"><button class="mbtn glass" id="fc-back" aria-label="Kapat">${icon('x')}</button><span class="glass fc-title">${esc(ex.name)} <i class="beta">beta</i></span><button class="mbtn glass" id="fc-flip" aria-label="Kamerayı çevir">${icon('swap')}</button></div>
    <div class="fc-sig" id="fc-sig"><b></b><span></span></div>
    <div class="fc-live"><div class="fc-count"><b class="num" id="fc-n">0</b></div><div class="fc-fb" id="fc-fb"></div><button class="btn" id="fc-end">Bitir ve raporu gör</button></div>
    <div class="fc-busy glass" id="fc-busy" hidden></div>
    <div class="fc-intro" id="fc-intro">
      <div class="ic">${icon('video')}</div><h2>Form kontrolü</h2>
      <p class="muted">Telefonu yere ya da bir sehpaya yasla, 2–3 metre geri çekil. Ekranı okumana gerek yok; <b>renkler ve ses</b> seni yönlendirir.</p>
      <div class="fc-legend"><div class="red"><i></i><b>Kırmızı</b><span>Geri git, vücudun sığmıyor</span></div><div class="yellow"><i></i><b>Sarı</b><span>Yaklaş ya da yan dön</span></div><div class="blue"><i></i><b>Mavi</b><span>İyi, orada dur. Geri sayım başlar</span></div></div>
      <ul><li><b>Yandan</b> çekersen derinlik, gövde eğimi, topuk ve yük yolu ölçülür.</li><li><b>Tam önden</b> çekersen dizlerin içe çökmesi ve sağ-sol dengen ölçülür.</li><li>Sette her tekrardan sonra ekran <b>mavi</b> (temiz), <b>sarı</b> (düzeltilebilir) ya da <b>kırmızı</b> (hatalı) yanar; set bitince tekrarlarını üstünde açılarla izlersin.</li></ul>
      <button class="btn" id="fc-start">${icon('play')} Kamerayı aç</button>
      <label class="btn ghost" id="fc-pick">${icon('video')} Galeriden video seç<input type="file" accept="video/*" hidden></label>
      <p class="faint small">Görüntü telefonundan çıkmaz; kayıt yalnızca tekrar izlemen için bellekte tutulur ve ekranı kapatınca silinir. İlk kullanımda yaklaşık 25 MB'lık model indirilir, sonra internetsiz çalışır. Tamamen ücretsizdir.</p>
      <button class="alt" id="fc-cancel">Vazgeç</button>
    </div>
    <div class="fc-report" id="fc-report" hidden></div></div>`;
  const $ = s => view.querySelector(s);
  const root = $('.fc'), video = $('.fc-v'), canvas = $('.fc-c'), ctx = canvas.getContext('2d'), sig = $('#fc-sig'), busy = $('#fc-busy'), fb = $('#fc-fb');
  const setState = s => { state = s; root.dataset.state = s; };
  const say = msg => { busy.textContent = msg || ''; busy.hidden = !msg; };
  const beep = (freq = 660, dur = 0.12, when = 0) => {
    if (!audio) return;
    try {
      const t = audio.currentTime + when, o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = freq; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur + 0.02);
    } catch { /* ses yok */ }
  };
  const WORD = { red: ['GERİ GİT', 'Vücudun kadraja sığmıyor'], yellow: ['YAKLAŞ', 'Biraz öne gel'], turn: ['YAN DÖN', 'Yandan ya da tam önden dur'], blue: ['İYİ, DUR', 'Orada kal'], none: ['KADRAJA GİR', 'Başından ayağına görün'] };
  const VOICE = { red: 'Geri git', yellow: 'Yaklaş', turn: 'Yan dön ya da tam karşıdan dur', blue: 'Tamam, orada kal' };
  const setTone = (t, big, small) => {
    const c = t === 'turn' ? 'yellow' : t;
    if (root.dataset.tone !== c) root.dataset.tone = c;
    if (big != null && sig.firstChild.textContent !== big) sig.firstChild.textContent = big;
    if (small != null && sig.lastChild.textContent !== small) sig.lastChild.textContent = small;
  };
  const flash = grade => { root.dataset.flash = grade; clearTimeout(flashT); flashT = setTimeout(() => { delete root.dataset.flash; }, 1100); };

  const stopCam = () => { cancelAnimationFrame(raf); stream?.getTracks().forEach(t => t.stop()); stream = null; };
  const openCam = async () => {
    stopCam();
    stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: facing, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } } });
    mirror = facing === 'user';
    video.srcObject = stream; video.classList.toggle('mirror', mirror);
    await video.play();
  };
  const startRec = () => {
    chunks = []; recorder = null;
    if (!stream || typeof MediaRecorder === 'undefined') return;
    const mime = ['video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find(t => { try { return MediaRecorder.isTypeSupported(t); } catch { return false; } });
    try {
      recorder = new MediaRecorder(stream, { ...(mime ? { mimeType: mime } : {}), videoBitsPerSecond: 1_500_000 });
      recorder.ondataavailable = e => { if (e.data?.size) chunks.push(e.data); };
      recorder.start(1000);
    } catch { recorder = null; }
  };
  const stopRec = () => new Promise(res => {
    if (!recorder || recorder.state === 'inactive') return res(null);
    const r = recorder; recorder = null;
    const done = () => res(chunks.length ? new Blob(chunks, { type: r.mimeType || 'video/mp4' }) : null);
    r.onstop = done; setTimeout(done, 2500);
    try { r.stop(); } catch { done(); }
  });

  const startLive = t => {
    const thigh = sq.calib.thigh;
    sq = createSquat(); sq.calib.thigh = thigh; timeline = []; recT0 = t;
    if (source === 'cam') startRec();
    setState('live'); setTone('none'); $('#fc-n').textContent = '0'; fb.textContent = '';
    beep(990, 0.35); d.speak('Başla');
  };
  const onRep = r => {
    $('#fc-n').textContent = r.n;
    flash(r.grade);
    const n0 = r.notes[0];
    fb.textContent = n0 ? n0.title : 'Temiz tekrar';
    if (r.grade === 'good') beep(880, 0.14); else if (r.grade === 'ok') beep(620, 0.2); else { beep(300, 0.18); beep(300, 0.18, 0.24); }
    d.speak(n0 ? `${r.n}. ${n0.say}` : String(r.n));
  };
  // Kadraj durumuna göre renk, ses ve geri sayım (yalnızca kamerada)
  const guide = (lm, m, t) => {
    const f = framing(lm);
    const now = f.state === 'back' ? 'red' : f.state === 'closer' ? 'yellow' : f.state === 'ok' ? (m.ok && m.view === 'angled' ? 'turn' : m.ok ? 'blue' : 'none') : 'none';
    if (now !== tone) { tone = now; toneAt = t; }
    const stable = t - toneAt > 450;
    if (state === 'setup') {
      setTone(tone, ...WORD[tone]);
      if (stable && VOICE[tone] && (saidTone !== tone || (tone !== 'blue' && t - saidAt > 6000))) { saidTone = tone; saidAt = t; d.speak(VOICE[tone]); }
      okSince = tone === 'blue' ? okSince || t : 0;
      if (okSince && t - okSince > 1400) { setState('count'); countEnd = t + 3000; countN = 4; badSince = 0; }
    } else if (state === 'count') {
      badSince = tone === 'blue' ? 0 : badSince || t;
      if (badSince && t - badSince > 500) { setState('setup'); okSince = 0; saidTone = ''; return; }
      const n = Math.ceil((countEnd - t) / 1000);
      if (n <= 0) return startLive(t);
      if (n !== countN) { countN = n; setTone('blue', String(n), 'Hazır ol'); beep(660, 0.12); }
    } else if (state === 'live') {
      lostSince = m.ok ? 0 : lostSince || t;
      if (lostSince && t - lostSince > 900 && (tone === 'red' || tone === 'yellow')) {
        setTone(tone, ...WORD[tone]); root.dataset.lost = '1';
        if (t - saidAt > 5000) { saidAt = t; d.speak(VOICE[tone]); }
      } else { delete root.dataset.lost; setTone(sq.current && m.ok && m.depth >= -8 ? 'blue' : 'none'); }
    }
  };
  const tuneModel = ms => {
    inferMs += ms; inferN++;
    if (inferN !== 45 || swapping || pose.kind !== 'full' || inferMs / inferN < 85) return;
    swapping = true; // telefon tam modele yetişemiyor: hafif modele geç ve hatırla
    try { localStorage.setItem(PREF, 'lite'); } catch { /* dolu */ }
    loadPose('lite').then(() => { if (alive) d.toast('Telefonun için hızlı modele geçildi', 'bolt'); }).catch(() => {}).finally(() => { swapping = false; });
  };
  const step = () => {
    if (!alive || (state !== 'setup' && state !== 'count' && state !== 'live')) return;
    raf = requestAnimationFrame(step);
    if (!pose.model || swapping || video.readyState < 2 || !video.videoWidth) return;
    const ct = video.currentTime;
    if (ct === lastCt) return;
    lastCt = ct;
    const now = performance.now();
    let raw = null;
    try { raw = pose.model.detectForVideo(video, now).landmarks?.[0] || null; } catch { return; }
    tuneModel(performance.now() - now);
    const t = source === 'file' ? ct * 1000 : now - tBase;
    const lm = raw ? smooth(raw, t) : null;
    const m = sq.read(lm, video.videoWidth / video.videoHeight);
    if (source === 'cam') guide(lm, m, t);
    else setTone(sq.current && m.ok && m.depth >= -8 ? 'blue' : 'none');
    let rep = null;
    if (state === 'live') {
      rep = sq.update(m, t);
      timeline.push({ t, lm, m });
      if (rep) onRep(rep);
      if (t - recT0 > 240000) return finish(); // 4 dakikadan uzun set olmaz; belleği koru
    }
    paint(ctx, fit(canvas, video.videoWidth, video.videoHeight, true), lm, m, { mirror, path: sq.current?.path, active: !!sq.current, plain: state !== 'live' });
  };
  const prepare = async () => {
    say('Model yükleniyor… ilk seferde biraz sürer');
    try { await loadPose(); }
    catch {
      try { await loadPose('lite'); }
      catch { say(''); return false; }
    }
    say('');
    return alive;
  };
  const fail = msg => { stopCam(); say(''); setState('intro'); d.toast(msg, 'x'); };
  const begin = async () => {
    d.unlockSpeech();
    try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume?.(); } catch { audio = null; }
  };
  const startCam = async () => {
    await begin(); source = 'cam'; setState('setup'); setTone('none', '', ''); say('Kamera açılıyor…');
    try { await openCam(); } catch { return fail('Kamera açılamadı: Ayarlar’dan kamera iznini kontrol et'); }
    if (!(await prepare())) return alive && fail('Model yüklenemedi: ilk kullanım için internet gerekir');
    d.keepAwake(true);
    tBase = performance.now(); smooth = createSmoother(); tone = ''; okSince = 0; saidTone = '';
    step();
  };
  const startFile = async file => {
    if (!file) return;
    await begin(); source = 'file'; mirror = false; video.classList.remove('mirror');
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    fileUrl = URL.createObjectURL(file);
    setState('live'); setTone('none'); fb.textContent = 'Video inceleniyor…';
    if (!(await prepare())) return alive && fail('Model yüklenemedi: ilk kullanım için internet gerekir');
    video.srcObject = null; video.src = fileUrl; video.loop = false;
    video.onended = () => finish();
    video.onerror = () => fail('Bu video açılamadı');
    sq = createSquat(); smooth = createSmoother(); timeline = []; recT0 = 0; lastCt = -1;
    try { await video.play(); }
    catch { await new Promise(r => setTimeout(r, 300)); try { await video.play(); } catch { return fail('Video oynatılamadı'); } }
    d.keepAwake(true);
    step();
  };
  let finishing = false;
  const finish = async () => {
    if (finishing || state !== 'live') return;
    finishing = true;
    cancelAnimationFrame(raf);
    sq.flush();
    video.onended = null; video.onerror = null;
    const vw = video.videoWidth || 3, vh = video.videoHeight || 4;
    let src = null;
    if (source === 'cam') { say('Rapor hazırlanıyor…'); const blob = await stopRec(); if (blob) { clipUrl = URL.createObjectURL(blob); src = clipUrl; } }
    else { video.pause(); src = fileUrl; }
    stopCam(); video.removeAttribute('src'); video.srcObject = null; d.keepAwake(false); say('');
    try { speechSynthesis.cancel(); } catch { /* yok */ }
    if (!alive) return;
    if (!sq.reps.length) {
      finishing = false; setState('intro');
      d.toast(source === 'file' ? 'Bu videoda squat tekrarı bulunamadı: tüm vücut yandan ya da önden görünmeli' : 'Tekrar algılanmadı: tüm vücudun görünsün, yandan ya da tam önden dur', 'info');
      return;
    }
    const R = report(sq.reps), box = $('#fc-report');
    box.innerHTML = reportHTML(R, sq.reps, !!src);
    box.hidden = false; box.scrollTop = 0; setState('report'); delete root.dataset.tone;
    replayOff = mountReplay(box, { src, mirror, timeline, reps: sq.reps, recT0, vw, vh, focus: R.worst });
    box.querySelector('#fr-again').addEventListener('click', d.again);
    box.querySelector('#fr-close').addEventListener('click', d.leave);
    d.speak(`${R.reps} tekrar, ${R.good} temiz. Puan ${R.score}.`);
  };

  $('#fc-start').addEventListener('click', startCam);
  $('#fc-pick input').addEventListener('change', e => startFile(e.target.files?.[0]));
  $('#fc-cancel').addEventListener('click', d.leave);
  $('#fc-back').addEventListener('click', d.leave);
  $('#fc-end').addEventListener('click', finish);
  $('#fc-flip').addEventListener('click', async () => {
    if (source !== 'cam' || !stream || state === 'live') return;
    facing = facing === 'user' ? 'environment' : 'user';
    cancelAnimationFrame(raf);
    try { await openCam(); smooth = createSmoother(); tBase = performance.now(); setState('setup'); okSince = 0; step(); } catch { d.toast('Kamera çevrilemedi', 'x'); }
  });
  return () => {
    alive = false; stopCam(); clearTimeout(flashT); replayOff?.(); d.keepAwake(false);
    try { recorder?.stop(); } catch { /* durmuş */ }
    try { audio?.close(); } catch { /* kapalı */ }
    try { speechSynthesis.cancel(); } catch { /* yok */ }
    video.pause(); video.removeAttribute('src'); video.srcObject = null;
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    if (clipUrl) URL.revokeObjectURL(clipUrl);
  };
}

// ── Tekrar izleme: kayıt (varsa) üstünde iskelet ve açılar; kayıt yoksa yalnızca iskelet oynar.
function mountReplay(box, { src, mirror, timeline, reps, recT0, vw, vh, focus }) {
  const stage = box.querySelector('#fr-stage'), v = stage.querySelector('video'), c = stage.querySelector('canvas'), ctx = c.getContext('2d');
  const seekEl = box.querySelector('#fr-seek'), cap = box.querySelector('#fr-cap'), playBtn = box.querySelector('#fr-play'), rateBtn = box.querySelector('#fr-rate');
  const dur = timeline.length ? Math.max(1, timeline.at(-1).t - recT0) : 1;
  let alive = true, raf = 0, virt = !src, vt = 0, playing = false, last = 0, rate = 1, curRep = -1, dragging = false;
  stage.style.aspectRatio = `${vw} / ${vh}`;
  stage.classList.toggle('skeleton', virt);
  const toVirtual = () => { if (virt) return; vt = v.currentTime * 1000 || 0; virt = true; v.hidden = true; stage.classList.add('skeleton'); };
  if (!virt) {
    v.classList.toggle('mirror', mirror);
    v.onerror = toVirtual;
    // Tarayıcı kaydı süre bilgisi olmadan yazabilir; sona atlamak süreyi hesaplatır ve aramayı açar
    v.onloadedmetadata = () => { if (!Number.isFinite(v.duration)) { const back = () => { v.removeEventListener('timeupdate', back); jump(focus); }; v.addEventListener('timeupdate', back); try { v.currentTime = 1e101; } catch { toVirtual(); } } };
    v.onended = () => setPlaying(false);
    v.src = src;
  }
  const now = () => (virt ? vt : v.currentTime * 1000);
  const frameAt = ms => {
    const t = ms + recT0; let a = 0, b = timeline.length - 1;
    while (a < b) { const k = (a + b + 1) >> 1; if (timeline[k].t <= t) a = k; else b = k - 1; }
    return timeline[a];
  };
  const seek = ms => { ms = clamp(ms, 0, dur); if (virt) vt = ms; else { try { v.currentTime = ms / 1000; } catch { toVirtual(); vt = ms; } } };
  const setPlaying = on => {
    playing = on; playBtn.innerHTML = icon(on ? 'pause' : 'play'); stage.classList.toggle('playing', on);
    if (virt) { if (on && vt >= dur - 30) vt = 0; return; }
    if (on) { v.playbackRate = rate; v.play().catch(() => { toVirtual(); }); } else v.pause();
  };
  const jump = n => { const r = reps.find(x => x.n === n) || reps[0]; if (!r) return; setPlaying(false); seek(r.tBottom - recT0); };
  const draw = ts => {
    if (!alive) return;
    raf = requestAnimationFrame(draw);
    if (virt && playing) { vt += (ts - last) * rate; if (vt >= dur) { vt = dur; setPlaying(false); } }
    last = ts;
    if (!c.clientWidth || !timeline.length) return;
    const ms = now(), f = frameAt(ms), T = ms + recT0;
    const rep = reps.find(r => T >= r.t0 - 200 && T <= r.t1 + 500);
    paint(ctx, fit(c, vw, vh, false), f.lm, f.m, { mirror, path: rep?.path.filter(p => p[0] <= T), active: !!rep });
    if (!dragging) seekEl.value = Math.round((ms / dur) * 1000);
    const n = rep ? rep.n : 0;
    if (n !== curRep) {
      curRep = n;
      box.querySelectorAll('#fr-chips button').forEach(b => b.classList.toggle('on', +b.dataset.rep === n));
      cap.textContent = rep ? describeRep(rep) : 'Bir tekrar numarasına dokun: en alt noktasında durur.';
      cap.className = 'fr-cap ' + (rep ? rep.grade : '');
    }
  };
  playBtn.addEventListener('click', () => setPlaying(!playing));
  rateBtn.addEventListener('click', () => { rate = rate === 1 ? 0.5 : rate === 0.5 ? 0.25 : 1; rateBtn.textContent = rate === 1 ? '1×' : rate === 0.5 ? '0,5×' : '0,25×'; if (!virt) v.playbackRate = rate; });
  seekEl.addEventListener('input', () => { dragging = true; setPlaying(false); seek((seekEl.value / 1000) * dur); });
  seekEl.addEventListener('change', () => { dragging = false; });
  box.addEventListener('click', e => { const b = e.target.closest('[data-rep]'); if (!b) return; jump(+b.dataset.rep); if (b.closest('.fr-table')) stage.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  jump(focus);
  raf = requestAnimationFrame(draw);
  return () => { alive = false; cancelAnimationFrame(raf); try { v.pause(); v.removeAttribute('src'); v.load(); } catch { /* yok */ } };
}
