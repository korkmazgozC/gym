"""sw.js içindeki IMAGES listesini img/ klasöründeki fotoğraflardan ve video kapaklarından yeniden üretir.

Kullanım (repo kökünden):  python tools/update_sw.py
Ardından sw.js içindeki VERSION değerini artırmayı unutma.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# img/ klasöründeki tüm fotoğraflar + video kapakları (vid/*.jpg)
paths = {f'img/{f}' for f in os.listdir(os.path.join(ROOT, 'img')) if f.endswith('.jpg')}
paths |= {f'vid/{f}' for f in os.listdir(os.path.join(ROOT, 'vid')) if f.endswith('.jpg')}
# Hareket çizimleri: yalnızca art.js'te adı geçenler
art = json.loads(re.search(r'ART = (\{.*?\});', open(os.path.join(ROOT, 'art.js'), encoding='utf-8').read(), re.S).group(1))
art_paths = {f'art/{k}-{i}.webp' for k, n in art.items() for i in range(n)}
lost = sorted(p for p in art_paths if not os.path.exists(os.path.join(ROOT, p)))
if lost:
    raise SystemExit(f'Eksik çizimler: {lost}')
paths |= art_paths
# Kodda adı geçen ama diskte olmayan görsel var mı?
refs = set()
for name in ('exercises.js', 'app.js', 'sports.js'):
    refs |= set(re.findall(r"""["'`]((?:img|vid)/[^"'`$]+\.jpg)""", open(os.path.join(ROOT, name), encoding='utf-8').read()))
missing = sorted(r for r in refs if r not in paths)
if missing:
    raise SystemExit(f'Eksik dosyalar: {missing}')
images = sorted(f'./{p}' for p in paths)

sw_path = os.path.join(ROOT, 'sw.js')
sw = open(sw_path, encoding='utf-8').read()
sw, n = re.subn(r'const IMAGES = \[.*?\];', 'const IMAGES = ' + json.dumps(images) + ';', sw, count=1, flags=re.S)
assert n == 1, 'IMAGES satırı bulunamadı'
open(sw_path, 'w', encoding='utf-8').write(sw)
print(f'{len(images)} görsel listelendi')
