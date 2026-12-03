import json, os, shutil, sys
S = sys.argv[1]; ROOT = 'D:/gym'
auto = {o[0]: o[4] for o in json.load(open(S + '/match.json', encoding='utf-8')) if float(o[3]) >= 0.95}
N = None
manual = {
 'incline-bench': 'incline-bench-press', 'wide-pushup': 'wide-grip-push-ups', 'decline-db-press': N, 'one-arm-cable-row': 'one-arm-seated-cable-row', 'bb-row': 'barbell-row',
 'db-row': 'single-arm-db-row', 'vbar-pulldown': 'v-bar-lat-pulldown', 'hip-thrust': 'hip-thrust', 'standing-leg-curl': N, 'squat': 'squat', 'sldl-db': 'dumbbell-romanian-deadlift',
 'leg-press-calf': N, 'mb-scoop-throw': N, 'lateral-raise': 'lateral-raise', 'face-pull': 'face-pull', 'ohp': 'ohp', 'front-raise': 'dumbbell-front-raise', 'upright-row': 'upright-row',
 'seated-bb-press': 'seated-barbell-overhead-press', 'rear-delt-machine': 'machine-reverse-fly', 'cable-rear-delt': 'cable-reverse-fly', 'ext-rot-band': 'band-shoulder-external-rotation',
 'hammer-curl': 'hammer-curl', 'triceps-pushdown': 'tricep-pushdown', 'kickback': 'tricep-kickback', 'cable-curl': 'cable-curl', 'lying-db-ext': 'db-skull-crusher', 'reverse-curl': 'reverse-curl',
 'cable-oh-ext': 'cable-overhead-tricep-extension', 'wrist-curl': 'wrist-curl', 'reverse-wrist-curl': 'db-reverse-wrist-curl', 'ab-roller': 'ab-wheel-rollout', 'pallof-press': 'cable-pallof-press',
 'incline-machine-press': N, 'seated-cable-fly': N, 'one-arm-pulldown': 'one-arm-lat-pulldown', 'underhand-pulldown': 'reverse-grip-lat-pulldown', 'machine-row': 'chest-supported-machine-row',
 'chest-supported-tbar': N, 'machine-lateral-raise': 'plate-loaded-lateral-raise', 'leaning-lateral-raise': N, 'rear-delt-row': N, 'side-lying-ext-rot': N, 'bayesian-curl': N, 'one-arm-cable-curl': N,
 'high-cable-curl': N, 'one-arm-pushdown': 'single-arm-tricep-pushdown', 'landmine-squat': N, 'hip-thrust-machine': 'plate-loaded-glute-drive', 'cable-hip-abduction': N, 'cable-hip-adduction': N,
 'tibialis-raise': N, 'seated-knee-tuck': 'bench-leg-pull-in', 'cable-twist': N, 'landmine-rotation': N, 'hanging-oblique-raise': N, 'knee-plank': N, 'power-clean': 'clean', 'clean-press': N,
 'kb-clean': N, 'kb-clean-press': N, 'mb-side-throw': 'medicine-ball-side-throw',
 'cable-crossover': 'cable-fly', 'deadlift': 'deadlift', 'machine-shrug': 'plate-loaded-shrug', 'bodyweight-squat': 'bodyweight-squat', 'step-up': 'step-ups', 'split-jump': 'plyo-lunge',
 'cable-hammer': 'cable-hammer-curl', 'alt-curl': 'bicep-curl', 'dips-triceps': 'dips', 'farmers-walk': 'dumbbell-farmers-walk', 'mountain-climber': 'mountain-climbers', 'oblique-crunch': 'cross-body-crunch',
 'ab-machine': 'machine-seated-crunch', 'seal-row': 'bench-pull', 'band-curl': 'banded-standing-curl', 'one-arm-oh-ext': 'single-arm-dumbbell-overhead-tricep-extension', 'clamshell': 'clamshells',
 'v-up': 'v-ups', 'reverse-fly': 'dumbbell-reverse-fly', 'machine-glute-kickback': N, 'step-calf-raise': 'bodyweight-calf-raise', 'windshield-wiper': 'supine-windshield-wipers', 'power-snatch': 'snatch', 'turkish-getup': 'kettlebell-turkish-get-ups',
}
m = {**auto}
for k, v in manual.items():
    if v is None: m.pop(k, None)
    else: m[k] = v
rex = {e['id']: e for e in json.load(open(S + '/x/free.en.json', encoding='utf-8'))['exercises']}
names = {}
import re
src = open(ROOT + '/exercises.js', encoding='utf-8').read()
os.makedirs(ROOT + '/art', exist_ok=True)
art, size, review = {}, 0, []
for ours, rid in sorted(m.items()):
    if rid not in rex: print('RepDB kimliği yok:', ours, rid); continue
    files = [f'{S}/x/images/flat/{rid}-{p}.webp' for p in ('start', 'peak')]
    if not all(os.path.exists(f) for f in files): files = [f'{S}/x/images/flat/{rid}-main.webp']
    if not all(os.path.exists(f) for f in files): print('görsel yok:', ours, rid); continue
    for i, f in enumerate(files):
        shutil.copyfile(f, f'{ROOT}/art/{ours}-{i}.webp'); size += os.path.getsize(f)
    art[ours] = len(files); review.append([ours, rex[rid]['name'], len(files)])
open(ROOT + '/art.js', 'w', encoding='utf-8', newline='\n').write(
    "// Hareket çizimleri: RepDB ücretsiz sürümü (repdb.co). Uygulama içi kullanım, kaynak gösterilerek. Bkz. Hakkında ekranı.\n"
    "// Değer = kare sayısı (2: başlangıç + tepe, 1: tek poz). Dosyalar: art/<kimlik>-<kare>.webp. tools/repdb.py ile üretilir.\n"
    "export const ART = " + json.dumps(art, separators=(',', ':')) + ";\n")
json.dump(review, open(S + '/review.json', 'w', encoding='utf-8'), ensure_ascii=False)
json.dump(m, open(ROOT + '/tools/repdb_map.json', 'w', encoding='utf-8'), indent=0, sort_keys=True)
print(len(art), 'hareket,', round(size / 1e6, 1), 'MB')
