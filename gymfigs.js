// Gym hareketlerinin 3D pozları (figure3d.js ile oynatılır; açı kuralları figure.js ile aynı).
// Açılar: 0 ileri, 90 aşağı, 180 geri, -90 yukarı. Sırtüstü/yüzüstü pozlarda baş 180 (geri) yönündedir.
// uas/fas: kolun yana açılması, ths: bacağın yana açılması, ts: gövdenin yana eğilmesi, shrug: omuz silkme,
// wr: bilek, lift/dz: zıplama ve ileri kayma (m). Hareket alanları: eq (ekipman), bench, seat, lying, hang, bars,
// cable {y, z, x, split}, box, footplate, roller, pin.

// Temel duruşlar
const ST = { t: -90, ua: 90, fa: 90, th: 90, sh: 90 };                 // ayakta
const SQ = { t: -58, th: 8, sh: 118 };                                  // squat dibi
const HG = { t: -18, th: 98, sh: 84 };                                  // kalçadan eğilme (dizler hafif bükük)
const SB = { t: 180, th: 12, sh: 96 };                                  // düz sehpada sırtüstü (ayaklar yerde)
const SI = { t: 214, th: 2, sh: 96 };                                   // eğimli sehpada
const SD = { t: 164, th: -28, sh: 62 };                                 // aşağı eğimli sehpada (ayaklar takılı)
const SE = { t: -90, th: 0, sh: 92 };                                   // oturarak (dik)
const SR = { t: -100, th: 0, sh: 92 };                                  // oturarak, sırt yaslı
const SUP = { t: 180, th: -55, sh: 65, ft: -10 };                       // yerde sırtüstü, dizler bükük
const PR = { t: 198, plank: 'hands', face: -1, ua: 90, fa: 90, wr: 182, uas: 10, th: 20, sh: 20, ft: 142 }; // şınav duruşu

const G = 'gym';
const F = (o, ...poses) => ({ prop: G, dur: 1.7, ...o, poses });
const flat = { bench: { back: true }, seat: 0.45, lying: true };
const incl = { bench: { back: true, seat: true }, seat: 0.5 };
const decl = { bench: { back: true, long: 0.45 }, seat: 0.5, lying: true };
const seatBack = { bench: { back: true, seat: true }, seat: 0.48 };
const seatOnly = { bench: { seat: true }, seat: 0.48 };

// Kalıplar
const press = (base, o, a, b) => F(o, { ...base, ...a }, { ...base, ...b });
// Pres dibinde dirsek gövdenin altına ve ayaklara doğru iner, ön kol dik kalır (bar göğse iner)
const benchPress = (eq, base = SB, o = flat, wide = 50) => press(base, { eq, ...o }, { ua: -90, fa: -90, uas: 9, fas: 5, hl: ['chest'] }, { ua: base.t - 180 + 24, uas: wide, fa: -90, fas: 4, hl: ['chest'] });
const fly = (base, o) => press(base, { eq: 'dumbbell', ...o }, { ua: -90, fa: -88, uas: 10, fas: 6, hl: ['chest'] }, { ua: -90, uas: 80, fa: -90, fas: 64, hl: ['chest'] });
const curl = (eq, o = {}, base = ST) => F({ eq, dur: 1.5, ...o }, { ...base, ua: 92, fa: 92, uas: 6, hl: ['biceps'] }, { ...base, ua: 96, fa: -60, uas: 6, hl: ['biceps'] });
const squat = (eq, top, bottom, o = {}) => F({ eq, ...o }, { ...ST, ...top, hl: ['quads', 'glutes'] }, { ...ST, ...SQ, ...top, ...bottom, hl: ['quads', 'glutes'] });
const backBar = { ua: 150, uas: 58, fa: -72, fas: 30 };                 // halter sırtta
const frontBar = { ua: 44, uas: 16, fa: 262, fas: 6 };                  // halter önde omuzlarda
const calf = (eq, o = {}, arms = {}) => F({ eq, dur: 1.2, ...o }, { ...ST, ...arms, ft: 0, hl: ['calves'] }, { ...ST, ...arms, ft: 42, hl: ['calves'] });
const row = (eq, o = {}, base = HG) => F({ eq, ...o }, { ...ST, ...base, ua: 90, fa: 90, uas: 8, hl: ['lats'] }, { ...ST, ...base, ua: 186, uas: 14, fa: 100, hl: ['lats'] });
const pulldown = (eq, w, o = {}) => F({ eq, ...seatOnly, roller: 'thigh', cable: { y: 2.25, z: 0.08, tz: 0.55 }, ...o },
  { ...SE, t: -94, ua: -90, uas: w, fa: -90, fas: w, hl: ['lats'] }, { ...SE, t: -104, ua: 72, uas: 58, fa: -60, fas: 12, hl: ['lats'] });
const pushup = (o = {}, a = {}, b = {}) => F({ dur: 1.4, hang: true, ...o }, { ...PR, ...a, hl: ['chest'] }, { ...PR, t: 186, ua: -18, uas: 42, fa: 96, th: 6, sh: 6, ...b, hl: ['chest'] });
const shrug = (eq, o = {}, arms = {}) => F({ eq, dur: 1.1, ...o }, { ...ST, ...arms, shrug: 0, hl: ['traps'] }, { ...ST, ...arms, shrug: 26, hl: ['traps'] });
const ohPress = (eq, base, o = {}) => F({ eq, ...o }, { ...base, ua: 62, uas: 40, fa: -98, fas: 8, hl: ['delts'] }, { ...base, ua: -90, uas: 14, fa: -90, fas: 8, hl: ['delts'] });
const raise = (eq, side, o = {}, base = ST) => F({ eq, dur: 1.5, ...o }, { ...base, ua: 92, fa: 92, uas: side ? 10 : 6, fas: side ? 10 : 6, hl: ['delts'] },
  side ? { ...base, ua: 92, uas: 84, fa: 92, fas: 80, hl: ['delts'] } : { ...base, ua: 2, fa: 2, uas: 6, fas: 6, hl: ['delts'] });
const lunge = (eq, o = {}) => F({ eq, ...o }, { ...ST, th2: 90, sh2: 90, ft2: 0, hl: ['quads', 'glutes'] },
  { ...ST, t: -88, th: 6, sh: 92, th2: 116, sh2: 176, ft2: 112, hl: ['quads', 'glutes'] });
const hinge = (eq, o = {}, b = {}, arms = {}) => F({ eq, ...o }, { ...ST, ...arms, hl: ['hams', 'glutes'] }, { ...ST, t: -12, th: 100, sh: 90, ...arms, ...b, hl: ['hams', 'glutes'] });
const pushdown = (eq, o = {}, b = {}) => F({ eq, cable: { y: 1.95, z: 0.34 }, dur: 1.4, ...o }, { ...ST, t: -84, ua: 98, uas: 6, fa: -28, fas: 4, hl: ['triceps'] }, { ...ST, t: -84, ua: 90, uas: 6, fa: 72, fas: 4, ...b, hl: ['triceps'] });
const skull = (eq) => F({ eq, ...flat, dur: 1.5 }, { ...SB, ua: -104, fa: -104, uas: 8, hl: ['triceps'] }, { ...SB, ua: -106, fa: 164, uas: 8, hl: ['triceps'] });
const wrist = (eq) => F({ eq, ...seatOnly, dur: 1.1 }, { ...SE, t: -60, ua: 100, fa: 2, wr: 45, uas: 4, hl: ['forearms'] }, { ...SE, t: -60, ua: 100, fa: 2, wr: -35, uas: 4, hl: ['forearms'] });

export const GYM_FIGS = {
  // ── Göğüs
  'bench': benchPress('barbell'),
  'incline-bench': benchPress('barbell', SI, incl, 50),
  'incline-db': benchPress('dumbbell', SI, incl, 58),
  'db-bench': benchPress('dumbbell', SB, flat, 62),
  'decline-bench': benchPress('barbell', SD, decl, 50),
  'decline-db-press': benchPress('dumbbell', SD, decl, 58),
  'close-grip-bench': press(SB, { eq: 'barbell', ...flat }, { ua: -90, fa: -90, uas: 4, fas: 2, hl: ['triceps', 'chest'] }, { ua: 40, uas: 38, fa: -90, fas: 0, hl: ['triceps', 'chest'] }),
  'db-fly': fly(SB, flat),
  'incline-fly': fly(SI, incl),
  'decline-fly': fly(SD, decl),
  'dips': F({ hang: true, bars: 'dip', lift: 0.25, dur: 1.6 }, { ...ST, t: -80, ua: 92, fa: 92, uas: 9, th: 104, sh: 150, hl: ['chest'] }, { ...ST, t: -64, ua: 142, uas: 16, fa: 94, fas: 6, th: 104, sh: 150, hl: ['chest'] }),
  'pushup': pushup(),
  'wide-pushup': pushup({}, { uas: 30 }, { uas: 62 }),
  'close-pushup': pushup({}, { uas: 2 }, { uas: 10 }),
  'incline-pushup': pushup({ box: { auto: 'hands', w: 0.8 } }, { plankH: 0.5 }, { plankH: 0.5 }),
  'decline-pushup': pushup({ box: { auto: 'feet', w: 0.5 } }, { plankH: -0.42, th: 6, sh: 6 }, { plankH: -0.42, th: -6, sh: -6 }),
  'cable-crossover': F({ cable: { y: 1.95, z: -0.15, split: true }, dur: 1.6 }, { ...ST, t: -74, th: 80, th2: 104, ua: 18, uas: 74, fa: 28, fas: 70, hl: ['chest'] }, { ...ST, t: -74, th: 80, th2: 104, ua: 62, uas: 6, fa: 66, fas: 0, hl: ['chest'] }),
  'low-cable-crossover': F({ cable: { y: 0.18, z: -0.1, split: true }, dur: 1.6 }, { ...ST, t: -82, th: 84, th2: 100, ua: 88, uas: 60, fa: 86, fas: 56, hl: ['chest'] }, { ...ST, t: -82, th: 84, th2: 100, ua: -12, uas: 6, fa: -16, fas: 2, hl: ['chest'] }),
  'pec-deck': F({ ...seatBack, dur: 1.6 }, { ...SR, ua: 2, uas: 84, fa: -40, fas: 80, hl: ['chest'] }, { ...SR, ua: 2, uas: 6, fa: -40, fas: 4, hl: ['chest'] }),
  'chest-press': F({ ...seatBack, eq: 'handle', dur: 1.5 }, { ...SR, ua: 150, uas: 48, fa: 2, fas: 0, hl: ['chest'] }, { ...SR, ua: 2, uas: 10, fa: 2, fas: 8, hl: ['chest'] }),
  'machine-bench': F({ ...seatBack, eq: 'handle', dur: 1.5 }, { ...SR, ua: 150, uas: 48, fa: 2, fas: 0, hl: ['chest'] }, { ...SR, ua: 2, uas: 10, fa: 2, fas: 8, hl: ['chest'] }),
  'pullover': F({ eq: 'dbmid', ...flat, dur: 1.8 }, { ...SB, ua: -88, fa: -92, uas: 6, hl: ['chest', 'lats'] }, { ...SB, ua: 188, fa: 198, uas: 6, hl: ['chest', 'lats'] }),

  // ── Sırt
  'pullup': F({ hang: true, bars: 'pullup', lift: 0.12 }, { ...ST, ua: -90, uas: 24, fa: -90, fas: 24, th: 100, sh: 128, hl: ['lats'] }, { ...ST, t: -84, ua: 90, uas: 70, fa: -88, fas: 22, th: 104, sh: 132, hl: ['lats'] }),
  'chinup': F({ hang: true, bars: 'pullup', lift: 0.12 }, { ...ST, ua: -90, uas: 8, fa: -90, fas: 8, th: 100, sh: 128, hl: ['lats', 'biceps'] }, { ...ST, t: -84, ua: 118, uas: 18, fa: -78, fas: 6, th: 104, sh: 132, hl: ['lats', 'biceps'] }),
  'assisted-pullup': F({ hang: true, bars: 'pullup', lift: 0.05 }, { ...ST, ua: -90, uas: 20, fa: -90, fas: 20, th: 90, sh: 178, hl: ['lats'] }, { ...ST, t: -86, ua: 90, uas: 66, fa: -88, fas: 20, th: 90, sh: 178, hl: ['lats'] }),
  'lat-pulldown': pulldown('latbar', 30),
  'close-grip-pulldown': pulldown('handle', 4),
  'vbar-pulldown': pulldown('handle', 4),
  'seated-row': F({ ...seatOnly, seat: 0.42, eq: 'handle', cable: { y: 0.42, z: 1.05 }, box: { z: 0.78, h: 0.32, d: 0.12 } }, { ...SE, t: -78, th: -6, sh: 12, ua: 4, fa: 4, uas: 4, hl: ['lats'] }, { ...SE, t: -96, th: -6, sh: 12, ua: 113, uas: 12, fa: 6, hl: ['lats'] }),
  'one-arm-cable-row': F({ cable: { y: 1.05, z: 0.8 } }, { ...ST, t: -80, th: 80, th2: 102, ua: 4, fa: 4, ua2: 92, fa2: 92, hl: ['lats'] }, { ...ST, t: -86, th: 80, th2: 102, ua: 122, fa: 6, ua2: 92, fa2: 92, hl: ['lats'] }),
  'bb-row': row('barbell'),
  'db-bent-row': row('dumbbell'),
  'tbar-row': row('handle'),
  'db-row': F({ eq: 'dumbbell1', box: { z: 0.62, h: 0.6, d: 0.5 } }, { ...ST, t: -20, th: 82, th2: 112, sh: 92, ua: 90, fa: 90, ua2: 70, fa2: 70, hl: ['lats'] }, { ...ST, t: -20, th: 82, th2: 112, sh: 92, ua: 196, fa: 100, ua2: 70, fa2: 70, hl: ['lats'] }),
  'inverted-row': F({ hang: true, bars: 'pullup' }, { t: 196, ua: -90, fa: -90, uas: 18, th: 16, sh: 16, ft: -60, hl: ['lats'] }, { t: 200, ua: 104, uas: 58, fa: -80, fas: 14, th: 20, sh: 20, ft: -60, hl: ['lats'] }),
  'straight-arm-pd': F({ eq: 'latbar', cable: { y: 2.05, z: 0.62 } }, { ...ST, t: -74, th: 96, ua: -34, fa: -34, uas: 14, hl: ['lats'] }, { ...ST, t: -74, th: 96, ua: 86, fa: 86, uas: 14, hl: ['lats'] }),
  'deadlift': F({ eq: 'barbell', dur: 1.9 }, { ...ST, t: -28, h: -10, th: 36, sh: 112, ua: 88, fa: 88, uas: 8, hl: ['hams', 'glutes', 'back'] }, { ...ST, uas: 8, hl: ['hams', 'glutes', 'back'] }),
  'sumo-dl': F({ eq: 'barbell', dur: 1.9 }, { ...ST, t: -40, th: 30, ths: 32, sh: 100, shs: 14, ua: 90, fa: 90, uas: 2, hl: ['glutes', 'quads'] }, { ...ST, ths: 14, shs: 14, uas: 2, hl: ['glutes', 'quads'] }),
  'rack-pull': F({ eq: 'barbell', dur: 1.6 }, { ...ST, t: -46, th: 74, sh: 100, ua: 90, fa: 90, uas: 8, hl: ['back', 'traps'] }, { ...ST, uas: 8, hl: ['back', 'traps'] }),
  'good-morning': hinge('barbell', {}, { t: -8, th: 96, sh: 92 }, backBar),
  'hyperextension': F({ seat: 0.95, bench: { seat: true }, roller: 'shin', rollerSide: 'back', dur: 1.6 }, { t: 222, face: -1, ua: 150, fa: 40, th: 44, sh: 44, ft: 120, hl: ['back', 'glutes'] }, { t: 126, face: -1, ua: 70, fa: -30, th: 44, sh: 44, ft: 120, hl: ['back', 'glutes'] }),
  'shrug': shrug('dumbbell'),
  'barbell-shrug': shrug('barbell', {}, { uas: 6 }),
  'cable-shrug': shrug('handle', { cable: { y: 0.1, z: 0.35 } }, { uas: 4 }),
  'machine-shrug': shrug('dumbbell'),

  // ── Bacak
  'squat': squat('barbell', backBar, {}),
  'front-squat': squat('barbell', frontBar, { t: -72 }),
  'smith-squat': squat('smith', backBar, { t: -66 }),
  'box-squat': squat('barbell', backBar, { t: -52, th: 4, sh: 100 }, { box: { z: -0.32, h: 0.42 } }),
  'goblet-squat': squat('dbmid', { ua: 80, uas: 10, fa: -52, fas: -44 }, { t: -70 }),
  'bodyweight-squat': F({}, { ...ST, hl: ['quads', 'glutes'] }, { ...ST, ...SQ, ua: 2, fa: 2, hl: ['quads', 'glutes'] }),
  'hack-squat': F({ bench: { back: true, off: 0.15 }, dur: 1.7 }, { ...ST, t: -102, th: 96, sh: 84, ua: 150, uas: 30, fa: -72, hl: ['quads'] }, { ...ST, t: -102, th: 18, sh: 108, ua: 150, uas: 30, fa: -72, hl: ['quads'] }),
  'leg-press': F({ bench: { back: true, seat: true }, seat: 0.42, footplate: true, dur: 1.7 }, { t: 226, ua: 100, fa: 40, th: -82, sh: 14, ft: -70, hl: ['quads', 'glutes'] }, { t: 226, ua: 100, fa: 40, th: -42, sh: -40, ft: -120, hl: ['quads', 'glutes'] }),
  'leg-press-calf': F({ bench: { back: true, seat: true }, seat: 0.42, footplate: true, dur: 1.2 }, { t: 226, ua: 100, fa: 40, th: -42, sh: -40, ft: -130, hl: ['calves'] }, { t: 226, ua: 100, fa: 40, th: -42, sh: -40, ft: -88, hl: ['calves'] }),
  'leg-ext': F({ ...seatBack, roller: 'shin', rollerSide: 'front', dur: 1.4 }, { ...SR, sh: 92, ua: 110, fa: 60, hl: ['quads'] }, { ...SR, sh: 0, ua: 110, fa: 60, hl: ['quads'] }),
  'leg-curl': F({ bench: { back: true, long: 0.2 }, seat: 0.62, lying: true, roller: 'shin', rollerSide: 'back', dur: 1.4 }, { t: 180, face: -1, ua: 118, fa: 160, th: 0, sh: 0, ft: 0, hl: ['hams'] }, { t: 180, face: -1, ua: 118, fa: 160, th: 0, sh: -112, ft: -150, hl: ['hams'] }),
  'seated-leg-curl': F({ ...seatBack, roller: 'shin', rollerSide: 'back', dur: 1.4 }, { ...SR, sh: 2, ua: 110, fa: 60, hl: ['hams'] }, { ...SR, sh: 112, ua: 110, fa: 60, hl: ['hams'] }),
  'standing-leg-curl': F({ roller: 'shin', rollerSide: 'back', dur: 1.3 }, { ...ST, t: -84, ua: 30, fa: 30, th: 94, sh: 94, th2: 90, sh2: 90, hl: ['hams'] }, { ...ST, t: -84, ua: 30, fa: 30, th: 98, sh: 196, th2: 90, sh2: 90, hl: ['hams'] }),
  'lunge': lunge('dumbbell'),
  'walking-lunge': lunge('dumbbell'),
  'rear-lunge': lunge('dumbbell'),
  'bulgarian': F({ eq: 'dumbbell', box: { auto: 'rear', w: 0.4 } }, { ...ST, t: -86, th: 76, sh: 96, th2: 124, sh2: 214, ft2: 120, hl: ['quads', 'glutes'] }, { ...ST, t: -80, th: 10, sh: 100, th2: 150, sh2: 220, ft2: 120, hl: ['quads', 'glutes'] }),
  'step-up': F({ eq: 'dumbbell', box: { z: 0.36, h: 0.42 } }, { ...ST, th: 26, sh: 100, th2: 90, sh2: 90, lift: 0, hl: ['quads', 'glutes'] }, { ...ST, th: 90, sh: 90, th2: 112, sh2: 140, lift: 0.42, hl: ['quads', 'glutes'] }),
  'rdl': hinge('barbell'),
  'sldl-db': hinge('dumbbell', {}, { t: -8, th: 96, sh: 92 }),
  'hip-thrust': F({ eq: 'barbell', pin: { bone: 'spine_03', y: 0.58 }, box: { z: -0.62, h: 0.42, d: 0.35, w: 1.1 }, dur: 1.6 }, { t: 214, ua: 8, fa: 34, th: -34, sh: 96, ft: 0, hl: ['glutes'] }, { t: 198, ua: 0, fa: 20, th: -20, sh: 96, ft: 0, hl: ['glutes'] }, { t: 182, ua: -4, fa: 36, th: -6, sh: 96, ft: 0, hl: ['glutes'] }),
  'glute-bridge': F({ dur: 1.6 }, { ...SUP, ua: 3, fa: 3, hl: ['glutes'] }, { t: 152, h: 26, ua: 16, fa: 3, th: -8, sh: 88, ft: -6, hl: ['glutes'] }),
  'single-leg-bridge': F({ dur: 1.6 }, { ...SUP, ua: 3, fa: 3, th2: -40, sh2: -40, ft2: -60, hl: ['glutes'] }, { t: 152, h: 26, ua: 16, fa: 3, th: -8, sh: 88, ft: -6, th2: -24, sh2: -24, ft2: -60, hl: ['glutes'] }),
  'glute-kickback': F({ dur: 1.2 }, { kneel: true, t: 195, face: -1, ua: 90, fa: 90, th: 90, sh: 0, ft: 10, th2: 90, sh2: 0, ft2: 10, hl: ['glutes'] }, { kneel: true, t: 195, face: -1, ua: 90, fa: 90, th: 90, sh: 0, ft: 10, th2: -14, sh2: -100, ft2: -150, hl: ['glutes'] }),
  'kb-swing': F({ eq: 'kettlebell', dur: 1.1 }, { ...ST, t: -24, th: 96, sh: 100, ua: 118, fa: 118, uas: 4, hl: ['glutes', 'hams'] }, { ...ST, ua: 2, fa: 2, uas: 4, hl: ['glutes', 'hams'] }),
  'calf-raise': calf('dumbbell'),
  'barbell-calf': calf('barbell', {}, backBar),
  'smith-calf': calf('smith', {}, backBar),
  'machine-calf': calf(null, {}, { ua: 150, uas: 40, fa: -70 }),
  'seated-calf': F({ ...seatOnly, roller: 'thigh', dur: 1.2 }, { ...SE, ua: 60, fa: 60, ft: -20, hl: ['calves'] }, { ...SE, ua: 60, fa: 60, ft: 34, lift: 0.04, hl: ['calves'] }),
  'hip-adduction': F({ ...seatBack, dur: 1.4 }, { ...SR, ths: 38, ua: 110, fa: 60, hl: ['quads'] }, { ...SR, ths: 4, ua: 110, fa: 60, hl: ['quads'] }),
  'hip-abduction': F({ ...seatBack, dur: 1.4 }, { ...SR, ths: 4, ua: 110, fa: 60, hl: ['glutes'] }, { ...SR, ths: 38, ua: 110, fa: 60, hl: ['glutes'] }),
  'box-jump': F({ box: { z: 0.62, h: 0.5 }, dur: 1.1 }, { ...ST, t: -52, th: 18, sh: 116, ua: 160, fa: 160, lift: 0, dz: 0, hl: ['quads', 'glutes'] }, { ...ST, t: -70, th: 40, sh: 110, ua: 20, fa: 20, lift: 0.5, dz: 0.62, hl: ['quads', 'glutes'] }),
  'split-jump': F({ dur: 0.9 }, { ...ST, t: -88, th: 6, sh: 92, th2: 116, sh2: 176, ft2: 112, ua: 60, fa: 20, ua2: 140, fa2: 100, lift: 0, hl: ['quads', 'glutes'] }, { ...ST, th: 70, sh: 100, th2: 110, sh2: 130, ua: 120, fa: 80, ua2: 60, fa2: 20, lift: 0.28, hl: ['quads', 'glutes'] }),
  'lateral-bound': F({ dur: 1 }, { ...ST, t: -70, th: 60, sh: 110, ths: -4, th2: 100, sh2: 150, ths2: 20, ua: 50, fa: 30, lift: 0, hl: ['glutes', 'quads'] }, { ...ST, t: -84, th: 86, sh: 96, ths: 18, th2: 80, sh2: 120, ths2: -6, ua: 120, fa: 80, lift: 0.18, hl: ['glutes', 'quads'] }),
  'lateral-hop': F({ dur: 0.8 }, { ...ST, th2: 100, sh2: 150, ua: 80, fa: 40, ths: 0, lift: 0, hl: ['calves', 'quads'] }, { ...ST, th: 84, ths: 10, th2: 100, sh2: 150, ua: 80, fa: 40, lift: 0.12, hl: ['calves', 'quads'] }),
  'star-jump': F({ dur: 0.9 }, { ...ST, t: -60, th: 30, sh: 112, ua: 110, fa: 110, uas: 6, ths: 4, lift: 0, hl: ['quads', 'glutes'] }, { ...ST, ua: -90, fa: -90, uas: 40, fas: 40, ths: 26, lift: 0.32, hl: ['quads', 'glutes'] }),
  'jump-rope': F({ dur: 0.45 }, { ...ST, ua: 100, uas: 22, fa: 40, fas: 40, ft: 20, lift: 0, hl: ['calves'] }, { ...ST, ua: 100, uas: 22, fa: 60, fas: 40, ft: 40, lift: 0.07, hl: ['calves'] }),
  'carioca': F({ dur: 0.9 }, { ...ST, ths: -14, ths2: 10, th: 80, ua: 90, uas: 40, hl: ['glutes'] }, { ...ST, ths: 14, ths2: -10, th: 100, ua: 90, uas: 40, hl: ['glutes'] }),
  'box-shuffle': F({ box: { z: 0, h: 0.3, d: 0.45 }, dur: 0.8 }, { ...ST, ths: 22, ths2: 8, th2: 90, lift: 0.0, ua: 60, fa: 20, hl: ['calves', 'quads'] }, { ...ST, ths: 8, ths2: 22, lift: 0.1, ua: 60, fa: 20, hl: ['calves', 'quads'] }),
  'mb-scoop-throw': F({ eq: 'ball', dur: 1.1 }, { ...ST, t: -40, th: 40, sh: 112, ua: 104, fa: 104, lift: 0, hl: ['glutes', 'core'] }, { ...ST, t: -100, ua: -64, fa: -64, lift: 0.06, hl: ['glutes', 'core'] }),

  // ── Omuz
  'db-shoulder-press': ohPress('dumbbell', SR, seatBack),
  'machine-shoulder-press': ohPress(null, SR, seatBack),
  'seated-bb-press': ohPress('barbell', SR, seatBack),
  'ohp': F({ eq: 'barbell' }, { ...ST, ua: 58, uas: 28, fa: -90, fas: 6, hl: ['delts'] }, { ...ST, ua: -90, uas: 12, fa: -90, fas: 8, hl: ['delts'] }),
  'push-press': F({ eq: 'barbell', dur: 1.3 }, { ...ST, th: 70, sh: 108, ua: 58, uas: 28, fa: -90, fas: 6, hl: ['delts'] }, { ...ST, ua: -90, uas: 12, fa: -90, fas: 8, hl: ['delts'] }),
  'arnold-press': F({ eq: 'dumbbell', ...seatBack }, { ...SR, ua: 64, uas: 4, fa: -96, fas: 0, hl: ['delts'] }, { ...SR, ua: -90, uas: 16, fa: -90, fas: 10, hl: ['delts'] }),
  'lateral-raise': raise('dumbbell', true),
  'cable-lateral': F({ cable: { y: 0.15, z: 0, x: -0.45 }, dur: 1.5 }, { ...ST, ua: 92, uas: -10, fa: 92, fas: -10, ua2: 50, fa2: 50, hl: ['delts'] }, { ...ST, ua: 92, uas: 82, fa: 92, fas: 78, ua2: 50, fa2: 50, hl: ['delts'] }),
  'front-raise': raise('dumbbell', false),
  'plate-raise': F({ eq: 'plate', dur: 1.5 }, { ...ST, ua: 92, fa: 92, uas: 2, hl: ['delts'] }, { ...ST, ua: -4, fa: -4, uas: 2, hl: ['delts'] }),
  'reverse-fly': raise('dumbbell', true, {}, { ...ST, ...HG }),
  'seated-rear-delt': raise('dumbbell', true, seatOnly, { ...SE, t: -14 }),
  'rear-delt-machine': F({ ...seatOnly, dur: 1.5 }, { ...SE, ua: 0, uas: 6, fa: 0, fas: 6, hl: ['delts'] }, { ...SE, ua: 4, uas: 96, fa: 4, fas: 96, hl: ['delts'] }),
  'cable-rear-delt': F({ cable: { y: 1.6, z: 0.7, split: true, w: 0.7 }, dur: 1.5 }, { ...ST, ua: 0, uas: -8, fa: 0, fas: -8, hl: ['delts'] }, { ...ST, ua: 4, uas: 90, fa: 4, fas: 90, hl: ['delts'] }),
  'face-pull': F({ eq: 'rope', cable: { y: 1.7, z: 0.85 } }, { ...ST, t: -86, ua: -14, fa: -14, uas: 6, hl: ['delts', 'traps'] }, { ...ST, t: -92, ua: 178, uas: 64, fa: -58, fas: 30, hl: ['delts', 'traps'] }),
  'upright-row': F({ eq: 'barbell' }, { ...ST, ua: 92, fa: 92, uas: 6, hl: ['delts', 'traps'] }, { ...ST, ua: 76, uas: 56, fa: 72, fas: -22, hl: ['delts', 'traps'] }, { ...ST, ua: 92, uas: 104, fa: 104, fas: -46, hl: ['delts', 'traps'] }),
  'db-upright-row': F({ eq: 'dumbbell' }, { ...ST, ua: 92, fa: 92, uas: 6, hl: ['delts', 'traps'] }, { ...ST, ua: 92, uas: 104, fa: 104, fas: -46, hl: ['delts', 'traps'] }),
  'band-pull-apart': F({ eq: 'band', dur: 1.3 }, { ...ST, ua: 0, fa: 0, uas: 6, fas: 6, hl: ['delts'] }, { ...ST, ua: 2, uas: 88, fa: 2, fas: 88, hl: ['delts'] }),
  'ext-rot-band': F({ eq: 'band', dur: 1.3 }, { ...ST, ua: 92, uas: 4, fa: 2, fas: 2, hl: ['delts'] }, { ...ST, ua: 92, uas: 4, fa: 2, fas: 64, hl: ['delts'] }),
  'ext-rot-cable': F({ cable: { y: 1.05, z: 0, x: -0.6 }, dur: 1.3 }, { ...ST, ua: 92, uas: 4, fa: 2, fas: -30, hl: ['delts'] }, { ...ST, ua: 92, uas: 4, fa: 2, fas: 60, hl: ['delts'] }),
  'int-rot-band': F({ cable: { y: 1.05, z: 0, x: 0.7 }, dur: 1.3 }, { ...ST, ua: 92, uas: 4, fa: 2, fas: 58, hl: ['delts'] }, { ...ST, ua: 92, uas: 4, fa: 2, fas: -28, hl: ['delts'] }),

  // ── Kol
  'biceps-curl': curl('dumbbell'),
  'hammer-curl': curl('dumbbell'),
  'alt-curl': F({ eq: 'dumbbell', dur: 1.4 }, { ...ST, ua: 96, fa: -60, ua2: 92, fa2: 92, uas: 6, hl: ['biceps'] }, { ...ST, ua: 92, fa: 92, ua2: 96, fa2: -72, uas: 6, hl: ['biceps'] }),
  'barbell-curl': curl('barbell'),
  'ez-curl': curl('ez'),
  'reverse-curl': curl('barbell', {}, ST),
  'cable-curl': curl('handle', { cable: { y: 0.15, z: 0.4 } }),
  'cable-hammer': curl('rope', { cable: { y: 0.15, z: 0.4 } }),
  'incline-curl': F({ eq: 'dumbbell', bench: { back: true, seat: true }, seat: 0.5 }, { t: 236, th: 0, sh: 96, ua: 96, fa: 96, uas: 8, hl: ['biceps'] }, { t: 236, th: 0, sh: 96, ua: 96, fa: -46, uas: 8, hl: ['biceps'] }),
  'preacher-curl': F({ eq: 'ez', ...seatOnly, box: { z: 0.36, h: 1.0, d: 0.16, w: 0.5 } }, { ...SE, t: -80, ua: 48, uas: 10, fa: 46, hl: ['biceps'] }, { ...SE, t: -80, ua: 48, uas: 10, fa: -62, hl: ['biceps'] }),
  'concentration-curl': F({ eq: 'dumbbell1', ...seatOnly }, { ...SE, t: -42, ths: 22, ua: 96, fa: 98, ua2: 70, fa2: 40, hl: ['biceps'] }, { ...SE, t: -42, ths: 22, ua: 96, fa: -40, ua2: 70, fa2: 40, hl: ['biceps'] }),
  'triceps-pushdown': pushdown('handle'),
  'rope-pushdown': pushdown('rope', {}, { fas: 22 }),
  'skull-crusher': skull('ez'),
  'lying-db-ext': skull('dumbbell'),
  'triceps-oh': F({ eq: 'dbmid', dur: 1.5 }, { ...ST, ua: -96, fa: -96, uas: 6, hl: ['triceps'] }, { ...ST, ua: -102, fa: 124, uas: 6, hl: ['triceps'] }),
  'cable-oh-ext': F({ eq: 'rope', cable: { y: 1.85, z: -0.45 }, dur: 1.5 }, { ...ST, t: -66, th: 80, th2: 104, ua: -60, fa: 150, uas: 6, hl: ['triceps'] }, { ...ST, t: -66, th: 80, th2: 104, ua: -40, fa: -30, uas: 6, hl: ['triceps'] }),
  'kickback': F({ eq: 'dumbbell', dur: 1.3 }, { ...ST, ...HG, ua: 184, uas: 6, fa: 92, hl: ['triceps'] }, { ...ST, ...HG, ua: 184, uas: 6, fa: 182, hl: ['triceps'] }),
  'bench-dips': F({ hang: true, lift: 0.34, box: { auto: 'hands', w: 0.9, d: 0.3, back: 0.16 } }, { t: -84, ua: 124, fa: 124, uas: 8, th: -2, sh: 72, ft: -14, hl: ['triceps'] }, { t: -84, ua: 172, fa: 86, uas: 8, th: -2, sh: 72, ft: -14, hl: ['triceps'] }),
  'dips-triceps': F({ hang: true, bars: 'dip', lift: 0.25, dur: 1.5 }, { ...ST, ua: 92, fa: 92, uas: 6, th: 100, sh: 150, hl: ['triceps'] }, { ...ST, t: -86, ua: 146, uas: 6, fa: 92, th: 100, sh: 150, hl: ['triceps'] }),
  'wrist-curl': wrist('barbell'),
  'reverse-wrist-curl': wrist('barbell'),
  'db-wrist-curl': wrist('dumbbell'),
  'farmers-walk': F({ eq: 'dumbbell', dur: 0.7 }, { ...ST, th: 76, sh: 96, th2: 104, sh2: 112, uas: 6, hl: ['forearms', 'traps'] }, { ...ST, th: 104, sh: 112, th2: 76, sh2: 96, uas: 6, hl: ['forearms', 'traps'] }),
  'wrist-roller': F({ eq: 'handle', dur: 0.8 }, { ...ST, ua: 2, fa: 2, wr: 30, uas: 10, hl: ['forearms'] }, { ...ST, ua: 2, fa: 2, wr: -30, uas: 10, hl: ['forearms'] }),
  'plate-pinch': F({ eq: 'plates2', dur: 2 }, { ...ST, uas: 8, hl: ['forearms'] }, { ...ST, uas: 8, shrug: 3, hl: ['forearms'] }),

  // ── Karın
  'crunch': F({ dur: 1.3 }, { ...SUP, ua: 4, fa: 4, ut: 180, h: 0, hl: ['core'] }, { ...SUP, ua: -16, fa: -16, ut: 214, h: 12, hl: ['core'] }),
  'sit-up': F({ dur: 1.6 }, { ...SUP, ua: 4, fa: 4, hl: ['core'] }, { ...SUP, t: -72, h: 10, ua: 6, fa: 6, hl: ['core'] }),
  'oblique-crunch': F({ dur: 1.3 }, { ...SUP, ths: 30, ua: 4, fa: 4, ut: 180, uas: 0, hl: ['core'] }, { ...SUP, ths: 30, ua: -10, fa: -10, ut: 210, uas: -30, hl: ['core'] }),
  'bicycle-crunch': F({ dur: 0.9 }, { t: 180, ut: 208, h: 10, ua: 230, fa: 40, th: -84, sh: 6, th2: -18, sh2: -18, ft: -40, hl: ['core'] }, { t: 180, ut: 208, h: 10, ua: 230, fa: 40, th: -18, sh: -18, th2: -84, sh2: 6, ft: -40, hl: ['core'] }),
  'reverse-crunch': F({ dur: 1.4 }, { t: 180, ua: 2, fa: 2, th: -80, sh: 16, ft: -40, hl: ['core'] }, { t: 168, ua: 2, fa: 2, th: -122, sh: -30, ft: -60, hl: ['core'] }),
  'leg-raise': F({ dur: 1.5 }, { t: 180, ua: 2, fa: 2, th: -6, sh: -6, ft: -70, hl: ['core'] }, { t: 180, ua: 2, fa: 2, th: -88, sh: -88, ft: -160, hl: ['core'] }),
  'dead-bug': F({ dur: 1.4 }, { t: 180, ua: -90, fa: -90, th: -90, sh: 0, ft: -40, hl: ['core'] }, { t: 180, ua: 196, fa: 196, ua2: -90, fa2: -90, th: -90, sh: 0, th2: -12, sh2: -12, ft: -40, hl: ['core'] }),
  'plank': F({ dur: 2 }, { t: 195, plank: 'elbows', face: -1, ua: 92, fa: 178, th: 16, sh: 16, ft: 142, hl: ['core'] }, { t: 197, plank: 'elbows', face: -1, ua: 92, fa: 178, th: 18, sh: 18, ft: 142, hl: ['core'] }),
  'side-plank': F({ dur: 1.4 }, { t: 196, ua: 92, fa: 178, ua2: 5, fa2: 5, th: 8, sh: 8, ft: 80, hl: ['core'] }, { t: 206, ua: 92, fa: 178, ua2: -90, fa2: -90, th: 22, sh: 22, ft: 100, hl: ['core'] }),
  'mountain-climber': F({ dur: 0.6 }, { ...PR, th: 142, sh: 70, th2: 20, sh2: 20, hl: ['core'] }, { ...PR, th: 20, sh: 20, th2: 142, sh2: 70, hl: ['core'] }),
  'hanging-leg-raise': F({ hang: true, bars: 'pullup', lift: 0.32, dur: 1.6 }, { ...ST, ua: -90, uas: 20, fa: -90, fas: 20, th: 94, sh: 94, hl: ['core'] }, { ...ST, t: -96, ua: -90, uas: 20, fa: -90, fas: 20, th: 2, sh: 2, hl: ['core'] }),
  'knee-raise': F({ hang: true, bars: 'dip', lift: 0.3, dur: 1.4 }, { ...ST, ua: 92, fa: 92, uas: 9, th: 92, sh: 92, hl: ['core'] }, { ...ST, t: -94, ua: 92, fa: 92, uas: 9, th: -4, sh: 88, hl: ['core'] }),
  'russian-twist': F({ eq: 'ball', dur: 0.9 }, { t: -56, th: -28, sh: 34, ft: -10, ua: 20, fa: 20, uas: 42, uas2: -42, fas: 42, fas2: -42, hl: ['core'] }, { t: -56, th: -28, sh: 34, ft: -10, ua: 20, fa: 20, uas: -42, uas2: 42, fas: -42, fas2: 42, hl: ['core'] }),
  'cable-crunch': F({ eq: 'rope', cable: { y: 2.0, z: 0.55 }, dur: 1.4 }, { t: -66, th: 90, sh: 180, ft: 100, ua: -40, fa: 200, uas: 18, hl: ['core'] }, { t: 8, th: 90, sh: 180, ft: 100, h: 20, ua: 10, fa: 230, uas: 18, hl: ['core'] }),
  'ab-roller': F({ eq: 'wheel', dur: 1.8 }, { t: -54, th: 92, sh: 180, ft: 100, ua: 70, fa: 70, uas: 6, hl: ['core'] }, { t: -8, th: 152, sh: 180, ft: 100, ua: -6, fa: -6, uas: 6, hl: ['core'] }),
  'decline-crunch': F({ ...decl, dur: 1.4 }, { ...SD, ua: 4, fa: 4, ut: 164, hl: ['core'] }, { ...SD, ua: -20, fa: -20, ut: 224, h: 12, hl: ['core'] }),
  'ab-machine': F({ ...seatBack, dur: 1.4 }, { ...SR, ua: 130, fa: -60, hl: ['core'] }, { ...SR, t: -54, h: 16, ua: 160, fa: -30, hl: ['core'] }),
  'side-bend': F({ eq: 'dumbbell1', dur: 1.4 }, { ...ST, ts: -14, uas: 4, ua2: 130, fa2: -80, hl: ['core'] }, { ...ST, ts: 16, uas: 4, ua2: 130, fa2: -80, hl: ['core'] }),
  'pallof-press': F({ eq: 'handle', cable: { y: 1.2, z: 0, x: -0.75 }, dur: 1.6 }, { ...ST, th: 88, ths: 12, ua: 124, fa: -70, uas: 4, hl: ['core'] }, { ...ST, th: 88, ths: 12, ua: 2, fa: 2, uas: 4, hl: ['core'] }),
  'mb-twist': F({ eq: 'ball', dur: 0.9 }, { ...ST, ua: 30, fa: 30, uas: 40, uas2: -40, fas: 40, fas2: -40, hl: ['core'] }, { ...ST, ua: 30, fa: 30, uas: -40, uas2: 40, fas: -40, fas2: 40, hl: ['core'] }),
  'overhead-slam': F({ eq: 'ball', dur: 1.1 }, { ...ST, t: -96, ua: -88, fa: -88, lift: 0.04, hl: ['core'] }, { ...ST, t: -32, th: 80, sh: 112, ua: 96, fa: 96, lift: 0, hl: ['core'] }),
};
// ═══ İkinci dalga: yeni eklenen hareketler
const pose2 = (o, a, b, hl) => F(o, { ...a, hl }, { ...a, ...b, hl });
const RACK = { ...ST, ...frontBar };                                    // halter omuzda (rack)
const OH = { ...ST, ua: -90, fa: -90, uas: 16, fas: 12 };               // ağırlık baş üstünde
const DLS = { ...ST, t: -28, h: -10, th: 36, sh: 112, ua: 88, fa: 88, uas: 8 }; // deadlift başlangıcı
const HANG = { ...ST, ua: -90, uas: 22, fa: -90, fas: 22, th: 94, sh: 100 };
const PIN = { ...SUP, t: 220, face: -1, th: 34, sh: 50, ft: 150 };       // eğimli sehpada yüzüstü
const pinB = { bench: { back: true }, seat: 0.55, lying: true };
const KN = { t: -90, th: 90, sh: 180, ft: 182 };                         // dizler yerde, gövde dik
const CR = { ...ST, t: -52, th: 18, sh: 116, ua: 160, fa: 160 };         // sıçrama öncesi çömelme
Object.assign(GYM_FIGS, {
  // ── Göğüs
  'smith-incline-bench': benchPress('smith', SI, incl, 50),
  'smith-bench': benchPress('smith'),
  'incline-machine-press': pose2({ ...seatBack, eq: 'handle', dur: 1.5 }, { ...SR, ua: 150, uas: 48, fa: -24, fas: 0 }, { ua: -26, uas: 10, fa: -26, fas: 8 }, ['chest']),
  'seated-cable-fly': pose2({ ...seatBack, cable: { y: 1.1, z: -0.25, split: true, w: 0.85 }, dur: 1.6 }, { ...SR, ua: 4, uas: 84, fa: -6, fas: 76 }, { uas: 6, fa: 0, fas: 2 }, ['chest']),
  'knee-pushup': F({ dur: 1.4, hang: true }, { kneel: true, t: 205, face: -1, ua: 90, fa: 90, wr: 182, uas: 10, th: 28, sh: -50, ft: -140, hl: ['chest'] }, { kneel: true, t: 190, face: -1, ua: -18, uas: 42, fa: 96, wr: 182, th: 14, sh: -60, ft: -150, hl: ['chest'] }),
  'cable-chest-press': pose2({ cable: { y: 1.3, z: -0.5, split: true, w: 0.5 }, dur: 1.5 }, { ...ST, t: -80, th: 80, th2: 104, ua: 150, uas: 46, fa: 2, fas: 0 }, { ua: 2, uas: 8, fa: 2, fas: 6 }, ['chest']),
  'weighted-pushup': pushup(),
  'deficit-pushup': pushup({}, {}, { ua: -30 }),
  'trx-chest-press': F({ cable: { y: 2.35, z: -0.9 }, eq: 'handle', dur: 1.5 }, { t: 232, face: -1, ua: 140, fa: 140, uas: 8, th: 52, sh: 52, ft: 150, hl: ['chest'] }, { t: 218, face: -1, ua: 200, uas: 40, fa: 120, fas: 6, th: 38, sh: 38, ft: 150, hl: ['chest'] }),
  'band-chest-fly': pose2({ dur: 1.5 }, { ...ST, th: 84, th2: 100, ua: 2, uas: 84, fa: 2, fas: 78 }, { uas: 6, fas: 4 }, ['chest']),
  'pushup-plus': pose2({ dur: 1.2, hang: true }, { ...PR, shrug: 12 }, { shrug: -12 }, ['chest']),
  'assisted-dip': F({ hang: true, bars: 'dip', lift: 0.2, dur: 1.6 }, { ...ST, t: -80, ua: 92, fa: 92, uas: 9, th: 90, sh: 178, hl: ['chest'] }, { ...ST, t: -66, ua: 142, uas: 16, fa: 94, fas: 6, th: 90, sh: 178, hl: ['chest'] }),
  'high-low-cable-fly': pose2({ cable: { y: 2.0, z: -0.15, split: true }, dur: 1.6 }, { ...ST, t: -74, th: 80, th2: 104, ua: 10, uas: 76, fa: 20, fas: 72 }, { ua: 70, uas: 6, fa: 74, fas: 0 }, ['chest']),
  'weighted-dip': F({ hang: true, bars: 'dip', lift: 0.25, dur: 1.6 }, { ...ST, t: -80, ua: 92, fa: 92, uas: 9, th: 104, sh: 150, hl: ['chest'] }, { ...ST, t: -64, ua: 142, uas: 16, fa: 94, fas: 6, th: 104, sh: 150, hl: ['chest'] }),

  // ── Sırt
  'neutral-pullup': F({ hang: true, bars: 'pullup', lift: 0.12 }, { ...ST, ua: -90, uas: 12, fa: -90, fas: 12, th: 100, sh: 128, hl: ['lats'] }, { ...ST, t: -84, ua: 110, uas: 30, fa: -80, fas: 8, th: 104, sh: 132, hl: ['lats'] }),
  'weighted-pullup': F({ hang: true, bars: 'pullup', lift: 0.12 }, { ...ST, ua: -90, uas: 24, fa: -90, fas: 24, th: 96, sh: 100, hl: ['lats'] }, { ...ST, t: -84, ua: 90, uas: 70, fa: -88, fas: 22, th: 96, sh: 100, hl: ['lats'] }),
  'band-pullup': F({ hang: true, bars: 'pullup', lift: 0.12 }, { ...ST, ua: -90, uas: 24, fa: -90, fas: 24, th: 80, sh: 130, hl: ['lats'] }, { ...ST, t: -84, ua: 90, uas: 70, fa: -88, fas: 22, th: 80, sh: 130, hl: ['lats'] }),
  'one-arm-pulldown': pose2({ ...seatOnly, roller: 'thigh', cable: { y: 2.25, z: 0.08, tz: 0.55 } }, { ...SE, t: -94, ua: -90, uas: 10, fa: -90, ua2: 60, fa2: 20 }, { t: -98, ua: 100, uas: 30, fa: -80 }, ['lats']),
  'underhand-pulldown': pulldown('latbar', 10),
  'machine-pulldown': pulldown(null, 26, { cable: null }),
  'wide-neutral-pulldown': pulldown('latbar', 36),
  'machine-pullover': pose2({ ...seatBack, eq: 'latbar', dur: 1.7 }, { ...SR, ua: -80, fa: -112, uas: 8 }, { ua: 84, fa: 40 }, ['lats']),
  'chest-supported-row': pose2({ eq: 'dumbbell', ...pinB }, { ...PIN, ua: 90, fa: 90, uas: 6 }, { ua: -30, uas: 22, fa: 96 }, ['lats']),
  'chest-supported-tbar': pose2({ eq: 'handle', ...pinB }, { ...PIN, ua: 90, fa: 90, uas: 6 }, { ua: -30, uas: 22, fa: 96 }, ['lats']),
  'machine-row': pose2({ ...seatOnly, eq: 'handle', dur: 1.5 }, { ...SE, ua: 4, fa: 4, uas: 6 }, { t: -94, ua: 122, uas: 14, fa: 6 }, ['lats']),
  'high-row': pose2({ ...seatOnly, eq: 'handle', cable: { y: 1.9, z: 0.75 }, dur: 1.6 }, { ...SE, t: -96, ua: -50, fa: -50, uas: 14 }, { t: -100, ua: 120, uas: 30, fa: -40 }, ['lats']),
  'wide-cable-row': F({ ...seatOnly, seat: 0.42, eq: 'latbar', cable: { y: 0.42, z: 1.05 }, box: { z: 0.78, h: 0.32, d: 0.12 } }, { ...SE, t: -78, th: -6, sh: 12, ua: 4, fa: 4, uas: 26, hl: ['lats'] }, { ...SE, t: -96, th: -6, sh: 12, ua: 124, uas: 50, fa: 6, fas: 14, hl: ['lats'] }),
  'pendlay-row': row('barbell', {}, { t: -4, th: 100, sh: 86 }),
  'smith-row': row('smith'),
  'seal-row': pose2({ eq: 'barbell', bench: { back: true, long: 0.2 }, seat: 0.95, lying: true }, { t: 180, face: -1, ua: 90, fa: 90, uas: 14, th: 0, sh: 0, ft: 0 }, { ua: -24, uas: 34, fa: 96 }, ['lats']),
  'meadows-row': F({ eq: 'landmine' }, { ...ST, t: -20, th: 82, th2: 112, sh: 92, ua: 90, fa: 90, ua2: 60, fa2: 60, hl: ['lats'] }, { ...ST, t: -20, th: 82, th2: 112, sh: 92, ua: 196, uas: 20, fa: 100, ua2: 60, fa2: 60, hl: ['lats'] }),
  'trx-row': F({ hang: true, eq: 'handle', cable: { y: 2.4, z: -0.2 } }, { t: 214, ua: -100, fa: -100, uas: 10, th: 32, sh: 32, ft: -60, hl: ['lats'] }, { t: 218, ua: 110, uas: 40, fa: -84, fas: 10, th: 36, sh: 36, ft: -60, hl: ['lats'] }),
  'smith-shrug': shrug('smith', {}, { uas: 6 }),
  'scapular-pullup': pose2({ hang: true, bars: 'pullup', lift: 0.14, dur: 1.2 }, { ...HANG, shrug: -6 }, { shrug: 24 }, ['traps', 'lats']),
  'neck-curl': pose2({ ...flat, dur: 1.3 }, { ...SB, ua: 14, fa: 14, h: -22 }, { h: 34 }, ['traps']),
  'neck-extension': pose2({ bench: { back: true }, seat: 0.6, lying: true, dur: 1.3 }, { t: 180, face: -1, ua: 118, fa: 160, th: 0, sh: 0, ft: 0, h: -26 }, { h: 26 }, ['traps']),
  'superman': pose2({ dur: 1.5 }, { t: 180, face: -1, ua: 180, fa: 180, th: 0, sh: 0, ft: 0, h: 0 }, { t: 194, h: 8, ua: 198, fa: 198, th: -10, sh: -10 }, ['back', 'glutes']),
  'machine-back-ext': pose2({ ...seatOnly, dur: 1.6 }, { ...SE, t: -50, ua: 130, fa: -60 }, { t: -112 }, ['back']),
  'reverse-hyper': pose2({ bench: { back: true }, seat: 1.0, lying: true, dur: 1.5 }, { t: 180, face: -1, ua: 118, fa: 160, th: 82, sh: 82, ft: 90 }, { th: -8, sh: -8, ft: 0 }, ['glutes', 'back']),

  // ── Omuz
  'smith-shoulder-press': ohPress('smith', SR, seatBack),
  'landmine-press': F({ eq: 'landmine' }, { ...ST, th: 84, th2: 100, ua: 72, fa: -84, uas: 6, ua2: 92, fa2: 92, hl: ['delts'] }, { ...ST, t: -84, th: 84, th2: 100, ua: -48, fa: -48, uas: 6, ua2: 92, fa2: 92, hl: ['delts'] }),
  'one-arm-db-press': F({ eq: 'dumbbell1' }, { ...ST, ua: 62, uas: 40, fa: -98, ua2: 92, fa2: 92, uas2: 6, hl: ['delts'] }, { ...ST, ua: -90, uas: 14, fa: -90, ua2: 92, fa2: 92, uas2: 6, hl: ['delts'] }),
  'cable-front-raise': pose2({ eq: 'handle', cable: { y: 0.12, z: -0.3 }, dur: 1.5 }, { ...ST, ua: 96, fa: 96, uas: 4 }, { ua: 0, fa: 0 }, ['delts']),
  'pike-pushup': pose2({ hang: true, dur: 1.5 }, { t: 140, face: -1, ua: 142, fa: 142, wr: 182, uas: 8, th: 55, sh: 55, ft: 120 }, { t: 132, ua: 96, uas: 36, fa: 176 }, ['delts']),
  'machine-lateral-raise': raise(null, true, seatOnly, SE),
  'band-lateral-raise': raise(null, true),
  'cable-y-raise': pose2({ cable: { y: 0.12, z: 0.45, split: true, w: 0.45 }, dur: 1.6 }, { ...ST, ua: 84, fa: 84, uas: -10 }, { ua: -60, fa: -60, uas: 40 }, ['delts', 'traps']),
  'leaning-lateral-raise': F({ eq: 'dumbbell1', dur: 1.5 }, { ...ST, ts: -12, ua: 92, uas: 2, fa: 92, ua2: -10, fa2: -10, uas2: 70, hl: ['delts'] }, { ...ST, ts: -12, ua: 92, uas: 88, fa: 92, fas: 84, ua2: -10, fa2: -10, uas2: 70, hl: ['delts'] }),
  'cable-upright-row': F({ eq: 'handle', cable: { y: 0.12, z: 0.3 } }, { ...ST, ua: 92, fa: 92, uas: 6, hl: ['delts', 'traps'] }, { ...ST, ua: 76, uas: 56, fa: 72, fas: -22, hl: ['delts', 'traps'] }, { ...ST, ua: 92, uas: 104, fa: 104, fas: -46, hl: ['delts', 'traps'] }),
  'incline-reverse-fly': pose2({ eq: 'dumbbell', ...pinB, dur: 1.5 }, { ...PIN, ua: 90, fa: 90, uas: 6 }, { uas: 84, fas: 78 }, ['delts']),
  'rear-delt-row': pose2({ eq: 'dumbbell' }, { ...ST, ...HG, ua: 90, fa: 90, uas: 8 }, { ua: 180, uas: 64, fa: 100, fas: 20 }, ['delts']),
  'band-face-pull': pose2({ eq: 'band' }, { ...ST, t: -88, ua: -8, fa: -8, uas: 6 }, { ua: 178, uas: 64, fa: -58, fas: 30 }, ['delts', 'traps']),
  'int-rot-cable': pose2({ cable: { y: 1.05, z: 0, x: 0.7 }, dur: 1.3 }, { ...ST, ua: 92, uas: 4, fa: 2, fas: 58 }, { fas: -28 }, ['delts']),
  'ext-rot-9090': pose2({ eq: 'dumbbell', dur: 1.4 }, { ...ST, ua: 92, uas: 86, fa: 2, fas: 0 }, { fa: -88 }, ['delts']),

  // ── Kol
  'bayesian-curl': F({ cable: { y: 0.12, z: -0.75 }, dur: 1.5 }, { ...ST, t: -84, th: 80, th2: 102, ua: 132, fa: 122, uas: 6, ua2: 92, fa2: 92, hl: ['biceps'] }, { ...ST, t: -84, th: 80, th2: 102, ua: 122, fa: -48, uas: 6, ua2: 92, fa2: 92, hl: ['biceps'] }),
  'machine-curl': pose2({ eq: 'handle', ...seatOnly, box: { z: 0.36, h: 1.0, d: 0.16, w: 0.5 } }, { ...SE, t: -80, ua: 48, uas: 10, fa: 46 }, { fa: -62 }, ['biceps']),
  'db-preacher-curl': F({ eq: 'dumbbell1', ...seatOnly, box: { z: 0.36, h: 1.0, d: 0.16, w: 0.5 } }, { ...SE, t: -80, ua: 48, uas: 10, fa: 46, ua2: 60, fa2: 20, hl: ['biceps'] }, { ...SE, t: -80, ua: 48, uas: 10, fa: -62, ua2: 60, fa2: 20, hl: ['biceps'] }),
  'preacher-hammer-curl': pose2({ eq: 'dumbbell', ...seatOnly, box: { z: 0.36, h: 1.0, d: 0.16, w: 0.5 } }, { ...SE, t: -80, ua: 48, uas: 10, fa: 46 }, { fa: -62 }, ['biceps', 'forearms']),
  'spider-curl': pose2({ eq: 'dumbbell', ...pinB, dur: 1.5 }, { ...PIN, ua: 92, fa: 92, uas: 6 }, { fa: 236 }, ['biceps']),
  'one-arm-cable-curl': F({ cable: { y: 0.15, z: 0.4 }, dur: 1.5 }, { ...ST, ua: 92, fa: 92, uas: 6, ua2: 92, fa2: 92, hl: ['biceps'] }, { ...ST, ua: 96, fa: -60, uas: 6, ua2: 92, fa2: 92, hl: ['biceps'] }),
  'high-cable-curl': pose2({ cable: { y: 1.75, z: 0, split: true, w: 1.15 }, dur: 1.5 }, { ...ST, ua: -8, uas: 88, fa: -8, fas: 88 }, { fa: -70, fas: -6 }, ['biceps']),
  'band-curl': curl(null),
  'zottman-curl': curl('dumbbell'),
  'one-arm-pushdown': F({ cable: { y: 1.95, z: 0.34 }, dur: 1.4 }, { ...ST, t: -84, ua: 98, uas: 6, fa: -28, ua2: 92, fa2: 92, hl: ['triceps'] }, { ...ST, t: -84, ua: 98, uas: 6, fa: 96, ua2: 92, fa2: 92, hl: ['triceps'] }),
  'machine-triceps': pose2({ ...seatOnly, eq: 'handle', dur: 1.4 }, { ...SE, t: -80, ua: 40, fa: -80, uas: 6 }, { fa: 50 }, ['triceps']),
  'dip-machine': pose2({ ...seatBack, dur: 1.4 }, { ...SR, ua: 150, fa: 80, uas: 14 }, { ua: 100, fa: 96, uas: 10 }, ['triceps']),
  'cross-cable-triceps': pose2({ cable: { y: 1.9, z: 0.15, split: true, w: 0.7 }, dur: 1.5 }, { ...ST, ua: 64, uas: 30, fa: -60, fas: -40 }, { fa: 100, fas: 30 }, ['triceps']),
  'cable-kickback-triceps': F({ cable: { y: 0.3, z: 0.8 }, dur: 1.3 }, { ...ST, ...HG, ua: 184, uas: 6, fa: 92, ua2: 70, fa2: 70, hl: ['triceps'] }, { ...ST, ...HG, ua: 184, uas: 6, fa: 182, ua2: 70, fa2: 70, hl: ['triceps'] }),
  'ez-oh-ext': pose2({ eq: 'ez', dur: 1.5 }, { ...ST, ua: -96, fa: -96, uas: 6 }, { ua: -102, fa: 124 }, ['triceps']),
  'one-arm-oh-ext': F({ eq: 'dumbbell1', dur: 1.5 }, { ...ST, ua: -96, fa: -96, uas: 6, ua2: 92, fa2: 92, hl: ['triceps'] }, { ...ST, ua: -102, fa: 124, uas: 6, ua2: 92, fa2: 92, hl: ['triceps'] }),
  'weighted-triceps-dip': F({ hang: true, bars: 'dip', lift: 0.25, dur: 1.5 }, { ...ST, ua: 92, fa: 92, uas: 6, th: 100, sh: 150, hl: ['triceps'] }, { ...ST, t: -86, ua: 146, uas: 6, fa: 92, th: 100, sh: 150, hl: ['triceps'] }),
  'jm-press': pose2({ eq: 'barbell', ...flat, dur: 1.5 }, { ...SB, ua: -90, fa: -90, uas: 6 }, { ua: -30, fa: -150 }, ['triceps']),
  'dead-hang': pose2({ hang: true, bars: 'pullup', lift: 0.15, dur: 2.4 }, { ...HANG, shrug: 0 }, { shrug: 6 }, ['forearms']),
  'db-reverse-wrist-curl': wrist('dumbbell'),
  'behind-back-wrist-curl': pose2({ eq: 'barbell', dur: 1.1 }, { ...ST, ua: 100, fa: 100, uas: 4, wr: 70 }, { wr: 130 }, ['forearms']),

  // ── Bacak
  'split-squat': F({ eq: 'dumbbell' }, { ...ST, th: 68, sh: 98, th2: 112, sh2: 140, ft2: 110, hl: ['quads', 'glutes'] }, { ...ST, t: -88, th: 6, sh: 92, th2: 116, sh2: 176, ft2: 112, hl: ['quads', 'glutes'] }),
  'barbell-lunge': F({ eq: 'barbell' }, { ...ST, ...backBar, th2: 90, sh2: 90, ft2: 0, hl: ['quads', 'glutes'] }, { ...ST, ...backBar, t: -88, th: 6, sh: 92, th2: 116, sh2: 176, ft2: 112, hl: ['quads', 'glutes'] }),
  'smith-lunge': F({ eq: 'smith' }, { ...ST, ...backBar, th: 68, sh: 98, th2: 112, sh2: 140, ft2: 110, hl: ['quads', 'glutes'] }, { ...ST, ...backBar, t: -88, th: 6, sh: 92, th2: 116, sh2: 176, ft2: 112, hl: ['quads', 'glutes'] }),
  'seated-leg-press': pose2({ ...seatBack, footplate: true, dur: 1.6 }, { ...SR, ua: 110, fa: 60, th: -42, sh: 42, ft: -50 }, { th: -10, sh: -6, ft: -92 }, ['quads', 'glutes']),
  'single-leg-press': F({ bench: { back: true, seat: true }, seat: 0.42, footplate: true, dur: 1.7 }, { t: 226, ua: 100, fa: 40, th: -82, sh: 14, ft: -70, th2: -50, sh2: 70, ft2: 0, hl: ['quads', 'glutes'] }, { t: 226, ua: 100, fa: 40, th: -42, sh: -40, ft: -120, th2: -50, sh2: 70, ft2: 0, hl: ['quads', 'glutes'] }),
  'sumo-squat': squat('dbmid', { ua: 92, fa: 92, uas: 2, ths: 26, shs: 8 }, { t: -72, th: 14, sh: 108 }),
  'db-squat': squat('dumbbell', { uas: 8 }, {}),
  'landmine-squat': squat('landmine', { ua: 80, uas: 10, fa: -52, fas: -44 }, { t: -70 }, { lm: 'both' }),
  'belt-squat': squat(null, { ua: 20, fa: 20 }, { t: -74 }, { belt: true }),
  'pendulum-squat': F({ bench: { back: true, off: 0.15 }, dur: 1.7, grip: true }, { ...ST, t: -108, th: 96, sh: 84, ua: 150, uas: 30, fa: -72, hl: ['quads'] }, { ...ST, t: -108, th: 10, sh: 112, ua: 150, uas: 30, fa: -72, hl: ['quads'] }),
  'wall-sit': pose2({ bench: { back: true, off: 0.15 }, dur: 2.5 }, { ...ST, th: 2, sh: 92, ua: 60, fa: 60 }, { th: 3 }, ['quads']),
  'pistol-squat': F({ dur: 2 }, { ...ST, th2: 62, sh2: 62, ua: 0, fa: 0, hl: ['quads', 'glutes'] }, { ...ST, t: -50, th: -4, sh: 126, th2: -6, sh2: -6, ua: 0, fa: 0, hl: ['quads', 'glutes'] }),
  'reverse-nordic': pose2({ dur: 2 }, { ...KN, ua: 92, fa: 92 }, { t: -124, th: 58 }, ['quads']),
  'sissy-squat': pose2({ dur: 1.9 }, { ...ST, ua: 20, fa: 20, ft: 20 }, { t: -122, th: 50, sh: 140, ft: 44 }, ['quads']),
  'trap-bar-dl': F({ eq: 'barbell', dur: 1.9 }, { ...DLS, t: -36, th: 30, uas: 20, hl: ['quads', 'glutes', 'hams'] }, { ...ST, uas: 20, hl: ['quads', 'glutes', 'hams'] }),
  'db-deadlift': F({ eq: 'dumbbell', dur: 1.8 }, { ...DLS, t: -34, uas: 10, hl: ['hams', 'glutes'] }, { ...ST, uas: 10, hl: ['hams', 'glutes'] }),
  'single-leg-rdl': F({ eq: 'dumbbell', dur: 1.9 }, { ...ST, th2: 92, sh2: 96, hl: ['hams', 'glutes'] }, { ...ST, t: -8, th: 96, sh: 92, th2: 176, sh2: 176, ft2: 100, hl: ['hams', 'glutes'] }),
  'sldl': hinge('barbell', {}, { t: -6, th: 94, sh: 92 }),
  'smith-rdl': hinge('smith'),
  'nordic-curl': pose2({ roller: 'shin', rollerSide: 'back', dur: 2.2 }, { ...KN, ua: 60, fa: -60 }, { t: -22, th: 158, ua: 40, fa: -40 }, ['hams']),
  'glute-ham-raise': pose2({ roller: 'shin', rollerSide: 'back', dur: 2.2 }, { ...KN, ua: 120, fa: -70 }, { t: -6, th: 172, ua: 120, fa: -70 }, ['hams', 'glutes']),
  'hip-ext-45': F({ seat: 0.95, bench: { seat: true }, roller: 'shin', rollerSide: 'back', dur: 1.6 }, { t: 222, face: -1, ua: 150, fa: 40, th: 44, sh: 44, ft: 120, hl: ['glutes', 'hams'] }, { t: 130, face: -1, ua: 70, fa: -30, th: 44, sh: 44, ft: 120, hl: ['glutes', 'hams'] }),
  'pull-through': pose2({ eq: 'rope', cable: { y: 0.2, z: -0.8 }, dur: 1.6 }, { ...ST, t: -14, th: 100, sh: 88, ua: 122, fa: 122, uas: 2 }, { t: -90, th: 90, sh: 90, ua: 98, fa: 98 }, ['glutes', 'hams']),
  'ball-leg-curl': pose2({ dur: 1.6 }, { t: 170, ua: 3, fa: 3, th: 8, sh: 8, ft: -70 }, { t: 156, th: -20, sh: 82 }, ['hams', 'glutes']),
  'slider-leg-curl': pose2({ dur: 1.6 }, { t: 172, ua: 3, fa: 3, th: 6, sh: 6, ft: -70 }, { t: 162, th: -30, sh: 78, ft: -4 }, ['hams', 'glutes']),
  'hip-thrust-machine': F({ pin: { bone: 'spine_03', y: 0.58 }, box: { z: -0.62, h: 0.42, d: 0.35, w: 1.1 }, dur: 1.6 }, { t: 214, ua: 8, fa: 34, th: -34, sh: 96, ft: 0, hl: ['glutes'] }, { t: 198, ua: 0, fa: 20, th: -20, sh: 96, ft: 0, hl: ['glutes'] }, { t: 182, ua: -4, fa: 36, th: -6, sh: 96, ft: 0, hl: ['glutes'] }),
  'smith-hip-thrust': F({ eq: 'smith', pin: { bone: 'spine_03', y: 0.58 }, box: { z: -0.62, h: 0.42, d: 0.35, w: 1.1 }, dur: 1.6 }, { t: 214, ua: 8, fa: 34, th: -34, sh: 96, ft: 0, hl: ['glutes'] }, { t: 198, ua: 0, fa: 20, th: -20, sh: 96, ft: 0, hl: ['glutes'] }, { t: 182, ua: -4, fa: 36, th: -6, sh: 96, ft: 0, hl: ['glutes'] }),
  'single-leg-hip-thrust': F({ pin: { bone: 'spine_03', y: 0.58 }, box: { z: -0.62, h: 0.42, d: 0.35, w: 1.1 }, dur: 1.6 }, { t: 214, ua: 200, fa: 200, th: -34, sh: 96, ft: 0, th2: -70, sh2: 20, hl: ['glutes'] }, { t: 182, ua: 200, fa: 200, th: -6, sh: 96, ft: 0, th2: -50, sh2: 30, hl: ['glutes'] }),
  'cable-glute-kickback': F({ dur: 1.4 }, { ...ST, t: -70, ua: 30, fa: 30, th: 96, sh: 100, th2: 90, sh2: 90, hl: ['glutes'] }, { ...ST, t: -64, ua: 30, fa: 30, th: 150, sh: 152, ft: 100, th2: 90, sh2: 90, hl: ['glutes'] }),
  'machine-glute-kickback': F({ dur: 1.4 }, { ...ST, t: -40, ua: 30, fa: 30, th: 40, sh: 130, th2: 92, sh2: 92, hl: ['glutes'] }, { ...ST, t: -40, ua: 30, fa: 30, th: 140, sh: 150, ft: 100, th2: 92, sh2: 92, hl: ['glutes'] }),
  'curtsy-lunge': F({ eq: 'dumbbell' }, { ...ST, th2: 90, sh2: 90, ft2: 0, ths2: 0, hl: ['glutes', 'quads'] }, { ...ST, t: -86, th: 8, sh: 94, th2: 118, sh2: 174, ft2: 112, ths2: -26, hl: ['glutes', 'quads'] }),
  'cable-hip-abduction': F({ dur: 1.4, cable: { y: 0.12, x: -0.75, z: 0.001, to: 'foot' } }, { ...ST, ua: 92, uas: 4, ths: -6, ths2: 0, hl: ['glutes'] }, { ...ST, ua: 92, uas: 4, ths: 36, ths2: 0, hl: ['glutes'] }),
  'cable-hip-adduction': F({ dur: 1.4, cable: { y: 0.12, x: 0.9, z: 0.001, to: 'foot' } }, { ...ST, ua: 92, uas: 4, ths: 32, ths2: 0, hl: ['quads'] }, { ...ST, ua: 92, uas: 4, ths: -10, ths2: 0, hl: ['quads'] }),
  'band-lateral-walk': F({ dur: 0.9 }, { ...ST, t: -78, th: 68, sh: 102, ths: 6, ths2: 6, ua: 60, fa: -40, hl: ['glutes'] }, { ...ST, t: -78, th: 68, sh: 102, ths: 24, ths2: 4, ua: 60, fa: -40, hl: ['glutes'] }),
  'fire-hydrant': F({ dur: 1.3 }, { kneel: true, t: 195, face: -1, ua: 90, fa: 90, th: 90, sh: 0, ft: 10, ths2: 0, hl: ['glutes'] }, { kneel: true, t: 195, face: -1, ua: 90, fa: 90, th: 90, sh: 0, ft: 10, th2: 90, sh2: 0, ths2: 62, hl: ['glutes'] }),
  'side-lunge': F({ eq: 'dumbbell' }, { ...ST, ths: 4, ths2: 4, hl: ['quads', 'glutes'] }, { ...ST, t: -66, th: 16, sh: 110, ths: 30, th2: 90, sh2: 90, ths2: 44, hl: ['quads', 'glutes'] }),
  'cossack-squat': F({ dur: 2 }, { ...ST, ths: 26, ths2: 26, ua: 0, fa: 0, hl: ['quads', 'glutes'] }, { ...ST, t: -62, th: -8, sh: 124, ths: 30, th2: 90, sh2: 90, ths2: 58, ua: 0, fa: 0, hl: ['quads', 'glutes'] }),
  'step-calf-raise': F({ box: { z: 0.04, h: 0.15, d: 0.3 }, dur: 1.2 }, { ...ST, ft: -12, lift: 0.15, ua: 60, fa: 60, hl: ['calves'] }, { ...ST, ft: 42, lift: 0.15, ua: 60, fa: 60, hl: ['calves'] }),
  'single-leg-calf': F({ dur: 1.2 }, { ...ST, ft: 0, th2: 92, sh2: 160, ua: 60, fa: 60, hl: ['calves'] }, { ...ST, ft: 42, th2: 92, sh2: 160, ua: 60, fa: 60, hl: ['calves'] }),
  'tibialis-raise': pose2({ bench: { back: true, off: 0.15 }, dur: 1.1 }, { ...ST, t: -102, th: 78, sh: 78, ft: -6 }, { ft: -40 }, ['shins']),
  'donkey-calf': F({ box: { z: 0.8, h: 0.9, d: 0.3 }, dur: 1.2 }, { ...ST, t: -4, ua: 64, fa: 64, ft: 0, hl: ['calves'] }, { ...ST, t: -4, ua: 64, fa: 64, ft: 42, hl: ['calves'] }),
  'seated-db-calf': F({ ...seatOnly, eq: 'dumbbell', dur: 1.2 }, { ...SE, ua: 60, fa: 60, ft: -20, hl: ['calves'] }, { ...SE, ua: 60, fa: 60, ft: 34, lift: 0.04, hl: ['calves'] }),

  // ── Karın
  'hollow-hold': pose2({ dur: 2.4 }, { t: 180, ut: 200, h: 10, ua: 200, fa: 200, th: -14, sh: -14, ft: -90 }, { ut: 203, th: -16, sh: -16 }, ['core']),
  'v-up': pose2({ dur: 1.4 }, { t: 180, ua: 184, fa: 184, th: -4, sh: -4, ft: -80 }, { t: 234, ua: -36, fa: -36, th: -52, sh: -52 }, ['core']),
  'ball-crunch': F({ dur: 1.3 }, { ...SUP, ua: 4, fa: 4, ut: 172, h: 0, hl: ['core'] }, { ...SUP, ua: -16, fa: -16, ut: 216, h: 12, hl: ['core'] }),
  'hanging-knee-raise': pose2({ hang: true, bars: 'pullup', lift: 0.32, dur: 1.5 }, { ...HANG, th: 94, sh: 94 }, { t: -94, th: -4, sh: 88 }, ['core']),
  'toes-to-bar': pose2({ hang: true, bars: 'pullup', lift: 0.32, dur: 1.6 }, { ...HANG, th: 94, sh: 94 }, { t: -116, th: -82, sh: -82 }, ['core']),
  'hanging-oblique-raise': F({ hang: true, bars: 'pullup', lift: 0.32, dur: 1.5 }, { ...HANG, th: 94, sh: 94, ths: 0, ths2: 0, hl: ['core'] }, { ...HANG, t: -94, th: -4, sh: 88, ths: -26, ths2: 26, hl: ['core'] }),
  'captain-leg-raise': pose2({ hang: true, bars: 'dip', lift: 0.3, dur: 1.5 }, { ...ST, ua: 92, fa: 92, uas: 9, th: 92, sh: 92 }, { t: -94, th: 2, sh: 2 }, ['core']),
  'flutter-kicks': F({ dur: 0.5 }, { t: 180, ua: 2, fa: 2, th: -22, sh: -22, th2: -8, sh2: -8, ft: -80, hl: ['core'] }, { t: 180, ua: 2, fa: 2, th: -8, sh: -8, th2: -22, sh2: -22, ft: -80, hl: ['core'] }),
  'seated-knee-tuck': pose2({ ...seatOnly, dur: 1.4 }, { t: -122, ua: 140, fa: 100, th: -10, sh: -4, ft: -70 }, { t: -100, th: -62, sh: 30 }, ['core']),
  'wood-chop-high': F({ eq: 'handle', cable: { y: 1.9, z: 0, x: -0.85 }, dur: 1.5 }, { ...ST, ths: 10, ua: -50, fa: -50, uas: -40, uas2: 40, hl: ['core'] }, { ...ST, t: -80, ths: 10, ua: 62, fa: 62, uas: 40, uas2: -40, hl: ['core'] }),
  'wood-chop-low': F({ eq: 'handle', cable: { y: 0.15, z: 0, x: -0.85 }, dur: 1.5 }, { ...ST, t: -76, ths: 10, ua: 66, fa: 66, uas: -40, uas2: 40, hl: ['core'] }, { ...ST, ths: 10, ua: -50, fa: -50, uas: 40, uas2: -40, hl: ['core'] }),
  'cable-twist': F({ eq: 'handle', cable: { y: 1.25, z: 0, x: -0.85 }, dur: 1.3 }, { ...ST, ths: 10, ua: 4, fa: 4, uas: -44, uas2: 44, hl: ['core'] }, { ...ST, ths: 10, ua: 4, fa: 4, uas: 44, uas2: -44, hl: ['core'] }),
  'torso-rotation-machine': F({ ...seatOnly, dur: 1.3 }, { ...SE, ua: 30, fa: -50, uas: 34, uas2: -34, hl: ['core'] }, { ...SE, ua: 30, fa: -50, uas: -34, uas2: 34, hl: ['core'] }),
  'landmine-rotation': F({ eq: 'landmine', lm: 'both', dur: 1.4 }, { ...ST, ths: 12, ua: -20, fa: -20, uas: 54, uas2: -54, hl: ['core'] }, { ...ST, ths: 12, ua: -20, fa: -20, uas: -54, uas2: 54, hl: ['core'] }),
  'windshield-wiper': F({ dur: 1.6 }, { t: 180, ua: -90, uas: 86, fa: -90, th: -88, sh: -88, ft: -170, ths: -38, ths2: 38, hl: ['core'] }, { t: 180, ua: -90, uas: 86, fa: -90, th: -88, sh: -88, ft: -170, ths: 38, ths2: -38, hl: ['core'] }),
  'heel-touches': F({ dur: 1 }, { ...SUP, ut: 200, h: 10, ua: 4, fa: 4, ts: -12, hl: ['core'] }, { ...SUP, ut: 200, h: 10, ua: 4, fa: 4, ts: 12, hl: ['core'] }),
  'bird-dog': F({ dur: 1.3 }, { kneel: true, t: 195, face: -1, ua: 90, fa: 90, th: 90, sh: 0, ft: 10, th2: 90, sh2: 0, ft2: 10, hl: ['core', 'back'] }, { kneel: true, t: 195, face: -1, ua: 90, fa: 90, ua2: 183, fa2: 183, th: 90, sh: 0, ft: 10, th2: -3, sh2: -3, ft2: 0, hl: ['core', 'back'] }),
  'plank-shoulder-tap': F({ dur: 0.9 }, { ...PR, ua2: 150, fa2: 210, hl: ['core'] }, { ...PR, ua2: 90, fa2: 90, hl: ['core'] }),
  'knee-plank': pose2({ dur: 2.4 }, { t: 200, face: -1, ua: 92, fa: 178, th: 26, sh: -60, ft: -150 }, { t: 201 }, ['core']),
  'dragon-flag': F({ ...flat, pin: { bone: 'spine_03', y: 0.58 }, seat: undefined, dur: 2.2 }, { t: 180, ua: 200, fa: 150, th: 0, sh: 0, ft: -80, hl: ['core'] }, { t: 140, ua: 200, fa: 150, th: -40, sh: -40, ft: -120, hl: ['core'] }),
  'l-sit': pose2({ hang: true, bars: 'dip', lift: 0.3, dur: 2.4 }, { ...ST, ua: 92, fa: 92, uas: 9, th: 2, sh: 2 }, { th: 0, sh: 0 }, ['core']),

  // ── Tüm vücut: olimpik
  'power-clean': F({ eq: 'barbell', dur: 1.1 }, { ...DLS, hl: ['glutes', 'quads', 'traps'] }, { ...RACK, th: 70, sh: 106, hl: ['glutes', 'quads', 'traps'] }, { ...RACK, hl: ['glutes', 'quads', 'traps'] }),
  'hang-power-clean': F({ eq: 'barbell', dur: 1.1 }, { ...ST, t: -42, th: 72, sh: 100, ua: 90, fa: 90, uas: 8, hl: ['glutes', 'traps'] }, { ...RACK, th: 70, sh: 106, hl: ['glutes', 'traps'] }, { ...RACK, hl: ['glutes', 'traps'] }),
  'clean': F({ eq: 'barbell', dur: 1.2 }, { ...DLS, hl: ['quads', 'glutes', 'traps'] }, { ...RACK, ...SQ, t: -72, hl: ['quads', 'glutes', 'traps'] }, { ...RACK, hl: ['quads', 'glutes', 'traps'] }),
  'clean-jerk': F({ eq: 'barbell', dur: 1.2 }, { ...DLS, hl: ['quads', 'glutes', 'delts'] }, { ...RACK, hl: ['quads', 'glutes', 'delts'] }, { ...OH, th: 60, sh: 100, th2: 122, sh2: 150, ft2: 110, hl: ['quads', 'glutes', 'delts'] }),
  'clean-press': F({ eq: 'barbell', dur: 1.3 }, { ...DLS, hl: ['glutes', 'delts'] }, { ...RACK, hl: ['glutes', 'delts'] }, { ...OH, hl: ['glutes', 'delts'] }),
  'snatch': F({ eq: 'barbell', dur: 1.2 }, { ...DLS, uas: 24, hl: ['quads', 'glutes', 'delts'] }, { ...OH, uas: 32, ...SQ, t: -70, hl: ['quads', 'glutes', 'delts'] }, { ...OH, uas: 32, hl: ['quads', 'glutes', 'delts'] }),
  'power-snatch': F({ eq: 'barbell', dur: 1.1 }, { ...DLS, uas: 24, hl: ['glutes', 'traps', 'delts'] }, { ...OH, uas: 32, th: 70, sh: 106, hl: ['glutes', 'traps', 'delts'] }, { ...OH, uas: 32, hl: ['glutes', 'traps', 'delts'] }),
  'overhead-squat': F({ eq: 'barbell', dur: 1.9 }, { ...OH, uas: 32, hl: ['quads', 'delts'] }, { ...OH, uas: 32, ...SQ, t: -70, hl: ['quads', 'delts'] }),
  'db-snatch': F({ eq: 'dumbbell1', dur: 1.1 }, { ...ST, t: -40, th: 40, sh: 110, ua: 92, fa: 92, ua2: 60, fa2: 40, hl: ['glutes', 'delts'] }, { ...ST, ua: -90, fa: -90, uas: 10, ua2: 92, fa2: 92, hl: ['glutes', 'delts'] }),
  // ── Kettlebell, taşıma, fonksiyonel
  'turkish-getup': F({ eq: 'kettlebell1', dur: 1.8 }, { t: 180, ua: -90, fa: -90, ua2: 30, fa2: 30, th: -55, sh: 65, ft: -10, th2: 4, sh2: 4, hl: ['core', 'delts'] }, { t: -118, ua: -90, fa: -90, ua2: 132, fa2: 100, th: -40, sh: 70, ft: -10, th2: 4, sh2: 4, hl: ['core', 'delts'] }, { ...ST, ua: -90, fa: -90, ua2: 92, fa2: 92, hl: ['core', 'delts'] }),
  'kb-deadlift': F({ eq: 'kettlebell', dur: 1.7 }, { ...DLS, t: -36, uas: 2, hl: ['glutes', 'hams'] }, { ...ST, uas: 2, hl: ['glutes', 'hams'] }),
  'kb-clean': F({ eq: 'kettlebell1', dur: 1.2 }, { ...ST, t: -26, th: 96, sh: 100, ua: 116, fa: 116, ua2: 150, fa2: 150, hl: ['glutes', 'forearms'] }, { ...ST, ua: 84, fa: -86, uas: 4, ua2: 92, fa2: 92, hl: ['glutes', 'forearms'] }),
  'kb-snatch': F({ eq: 'kettlebell1', dur: 1.2 }, { ...ST, t: -26, th: 96, sh: 100, ua: 116, fa: 116, ua2: 150, fa2: 150, hl: ['glutes', 'delts'] }, { ...ST, ua: -90, fa: -90, uas: 8, ua2: 92, fa2: 92, hl: ['glutes', 'delts'] }),
  'kb-clean-press': F({ eq: 'kettlebell1', dur: 1.3 }, { ...ST, t: -26, th: 96, sh: 100, ua: 116, fa: 116, ua2: 150, fa2: 150, hl: ['delts', 'glutes'] }, { ...ST, ua: 84, fa: -86, uas: 4, ua2: 92, fa2: 92, hl: ['delts', 'glutes'] }, { ...ST, ua: -90, fa: -90, uas: 8, ua2: 92, fa2: 92, hl: ['delts', 'glutes'] }),
  'one-arm-kb-swing': F({ eq: 'kettlebell1', dur: 1.1 }, { ...ST, t: -24, th: 96, sh: 100, ua: 118, fa: 118, uas: 2, ua2: 150, fa2: 150, hl: ['glutes', 'hams'] }, { ...ST, ua: 2, fa: 2, uas: 2, ua2: 92, fa2: 92, hl: ['glutes', 'hams'] }),
  'kb-front-squat': squat('kettlebell', { ua: 70, uas: 10, fa: -78 }, { t: -70 }),
  'suitcase-carry': F({ eq: 'dumbbell1', dur: 0.7 }, { ...ST, th: 76, sh: 96, th2: 104, sh2: 112, uas: 6, hl: ['core', 'forearms'] }, { ...ST, th: 104, sh: 112, th2: 76, sh2: 96, uas: 6, hl: ['core', 'forearms'] }),
  'sled-push': F({ box: { z: 0.95, h: 0.85, d: 0.5 }, dur: 0.7 }, { ...ST, t: -32, ua: 6, fa: 6, th: 40, sh: 130, th2: 122, sh2: 142, hl: ['quads', 'glutes'] }, { ...ST, t: -32, ua: 6, fa: 6, th: 122, sh: 142, th2: 40, sh2: 130, hl: ['quads', 'glutes'] }),
  'sled-pull': F({ eq: 'handle', dur: 0.8 }, { ...ST, t: -112, ua: 20, fa: 20, th: 68, sh: 104, th2: 100, sh2: 112, hl: ['quads'] }, { ...ST, t: -112, ua: 20, fa: 20, th: 100, sh: 112, th2: 68, sh2: 104, hl: ['quads'] }),
  'bear-crawl': F({ dur: 0.7 }, { ...PR, th: 104, sh: 12, th2: 74, sh2: 12, ua2: 70, fa2: 70, hl: ['core', 'delts'] }, { ...PR, th: 74, sh: 12, th2: 104, sh2: 12, ua: 70, fa: 70, hl: ['core', 'delts'] }),
  // ── Pliometri
  'jump-squat': F({ dur: 0.9 }, { ...ST, ...SQ, ua: 150, fa: 150, lift: 0, hl: ['quads', 'glutes'] }, { ...ST, ua: -70, fa: -70, ft: 50, lift: 0.3, hl: ['quads', 'glutes'] }),
  'vertical-jump': F({ dur: 0.9 }, { ...CR, lift: 0, hl: ['quads', 'glutes'] }, { ...ST, ua: -90, fa: -90, ft: 50, lift: 0.42, hl: ['quads', 'glutes'] }),
  'tuck-jump': F({ dur: 0.9 }, { ...CR, lift: 0, hl: ['quads', 'glutes'] }, { ...ST, th: -10, sh: 100, ua: 40, fa: 40, lift: 0.42, hl: ['quads', 'glutes'] }),
  'broad-jump': F({ dur: 0.9 }, { ...CR, lift: 0, dz: 0, hl: ['glutes', 'quads'] }, { ...ST, t: -70, th: 50, sh: 100, ua: -30, fa: -30, lift: 0.38, dz: 0.7, hl: ['glutes', 'quads'] }, { ...ST, ...SQ, ua: 20, fa: 20, lift: 0, dz: 1.4, hl: ['glutes', 'quads'] }),
  'depth-jump': F({ box: { z: 0, h: 0.45 }, dur: 0.9 }, { ...ST, lift: 0.45, dz: 0, hl: ['quads', 'calves'] }, { ...CR, lift: 0, dz: 0.5, hl: ['quads', 'calves'] }, { ...ST, ua: -90, fa: -90, ft: 50, lift: 0.4, dz: 0.6, hl: ['quads', 'calves'] }),
  'mb-side-throw': F({ eq: 'ball', dur: 0.8 }, { ...ST, t: -80, th: 76, sh: 104, ua: 60, fa: 60, uas: 44, uas2: -44, hl: ['core'] }, { ...ST, ua: 20, fa: 20, uas: -44, uas2: 44, hl: ['core'] }),
  // ── Kondisyon
  'burpee': F({ dur: 0.8 }, { ...ST, lift: 0, hl: ['quads', 'chest'] }, { ...ST, t: -14, th: 6, sh: 126, ua: 84, fa: 84, lift: 0, hl: ['quads', 'chest'] }, { ...PR, lift: 0, hl: ['quads', 'chest'] }, { ...ST, t: -14, th: 6, sh: 126, ua: 84, fa: 84, lift: 0, hl: ['quads', 'chest'] }, { ...ST, ua: -90, fa: -90, ft: 50, lift: 0.28, hl: ['quads', 'chest'] }),
  'thruster': F({ eq: 'barbell', dur: 1.2 }, { ...RACK, ...SQ, t: -72, hl: ['quads', 'delts'] }, { ...OH, hl: ['quads', 'delts'] }),
  'wall-ball': F({ eq: 'ball', dur: 1.1 }, { ...ST, ...SQ, t: -70, ua: 70, fa: -78, uas: 8, hl: ['quads', 'delts'] }, { ...ST, ua: -70, fa: -70, uas: 8, ft: 30, hl: ['quads', 'delts'] }),
  'battle-ropes': F({ dur: 0.4 }, { ...ST, t: -72, th: 64, sh: 104, ua: 50, fa: 10, ua2: 86, fa2: 50, hl: ['delts', 'core'] }, { ...ST, t: -72, th: 64, sh: 104, ua: 86, fa: 50, ua2: 50, fa2: 10, hl: ['delts', 'core'] }),
  'jumping-jack': F({ dur: 0.5 }, { ...ST, uas: 6, ths: 2, lift: 0, hl: ['calves', 'delts'] }, { ...ST, ua: -80, fa: -80, uas: 40, fas: 30, ths: 22, lift: 0.07, hl: ['calves', 'delts'] }),
  'high-knees': F({ dur: 0.35 }, { ...ST, th: 2, sh: 92, ua: 60, fa: -40, ua2: 120, fa2: 60, hl: ['quads', 'core'] }, { ...ST, th2: 2, sh2: 92, ua2: 60, fa2: -40, ua: 120, fa: 60, lift: 0.04, hl: ['quads', 'core'] }),
});

// Ayakta halter eldeyken kollar dümdüz aşağı sarkarsa bar gövdenin içinden geçer: bar uylukların önünde dursun
for (const f of Object.values(GYM_FIGS)) {
  if (!['barbell', 'ez', 'smith', 'handle', 'rope', 'plate', 'kettlebell', 'dbmid', 'latbar'].includes(f.eq)) continue;
  for (const p of f.poses) if (p.t <= -80 && p.t >= -100 && p.ua >= 86 && p.ua <= 98 && p.fa >= 86 && p.fa <= 98 && !p.uas2 && p.ua2 == null) { p.ua = 79; p.fa = 80; }
}
// Bir pozda olup diğerinde olmayan sayısal alanlar varsayılanla tamamlanır (yoksa geçişte animasyon olmaz)
const DEF = { uas: 0, fas: 0, ths: 0, shs: 0, uas2: 0, fas2: 0, ths2: 0, ts: 0, shrug: 0, lift: 0, dz: 0, h: 0 };
for (const f of Object.values(GYM_FIGS)) {
  const keys = new Set(f.poses.flatMap(p => Object.keys(p)));
  for (const p of f.poses) for (const k of keys) if (p[k] == null && k in DEF) p[k] = k.endsWith('2') ? p[k.slice(0, -1)] ?? DEF[k] : k === 'fas' ? p.uas ?? 0 : DEF[k];
}
