"""Yeni hareketleri exercises.js'e ekler (ikinci dalga).

Girdi: tools/new_exercises.tsv (kimlik, adlar, bölge, alt grup, ekipman, seviye, tür)
       tools/newex_out{1,2,3}.json (Türkçe adımlar, ipuçları, kaslar, MET, takma adlar, free-exercise-db kimliği)
Fotoğraflar free-exercise-db'den (Unlicense) indirilir, 720 px genişliğe küçültülüp img/<id>-0.jpg ve -1.jpg olarak kaydedilir.
Kullanım (repo kökünden): python tools/add_exercises.py   — tekrar çalıştırılabilir; var olan kayıtları atlar.
"""
import io
import json
import os
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/{}/{}.jpg'
# Fotoğrafı hareketi doğru göstermeyen eşleşmeler (gözle kontrol edilip çıkarıldı)
SKIP_PHOTO = set(open(os.path.join(ROOT, 'tools', 'newex_skip_photo.txt'), encoding='utf-8').read().split()) if os.path.exists(os.path.join(ROOT, 'tools', 'newex_skip_photo.txt')) else set()


def fetch(fid, i, dest):
    if os.path.exists(dest):
        return True
    try:
        data = urllib.request.urlopen(RAW.format(fid, i), timeout=30).read()
        im = Image.open(io.BytesIO(data)).convert('RGB')
        if im.width > 720:
            im = im.resize((720, round(im.height * 720 / im.width)), Image.LANCZOS)
        im.save(dest, quality=74, optimize=True)
        return True
    except Exception as e:  # noqa: BLE001
        print('  görsel alınamadı', fid, i, e)
        return False


def main():
    rows = [l.rstrip('\n').split('|') for l in open(os.path.join(ROOT, 'tools', 'new_exercises.tsv'), encoding='utf-8')][1:]
    content = {}
    for n in (1, 2, 3):
        for o in json.load(open(os.path.join(ROOT, 'tools', f'newex_out{n}.json'), encoding='utf-8')):
            content[o['id']] = o
    path = os.path.join(ROOT, 'exercises.js')
    src = open(path, encoding='utf-8').read()
    out, photos = [], 0
    for id_, en, tr, region, sub, equip, level, typ in rows:
        if f'"id": "{id_}"' in src:
            continue
        c = content[id_]
        ex = {'id': id_, 'region': region, 'name': tr, 'type': typ}
        fid = c.get('fedb')
        if fid and id_ not in SKIP_PHOTO:
            a, b = (os.path.join(ROOT, 'img', f'{id_}-{i}.jpg') for i in (0, 1))
            if fetch(fid, 0, a) and fetch(fid, 1, b):
                ex['img'] = [f'img/{id_}-0.jpg', f'img/{id_}-1.jpg']
                photos += 1
        ex.update({'primary': c['primary'], 'secondary': c.get('secondary', []), 'level': level, 'steps': c['steps'], 'tips': c['tips'],
                   'met': c['met'], 'sub': sub, 'equip': equip, 'alt': en, 'en': en, 'aka': sorted({*c.get('aka', []), en.lower()})})
        out.append(ex)
    if not out:
        print('eklenecek yeni hareket yok')
        return
    marker = '\n];\n\n// Türkçe görünen adlar'
    assert src.count(marker) == 1
    body = ',\n'.join(' ' + json.dumps(e, ensure_ascii=False, indent=1).replace('\n', '\n ') for e in out)
    src = src.replace(marker, ',\n' + body + marker)
    open(path, 'w', encoding='utf-8').write(src)
    print(f'{len(out)} hareket eklendi, {photos} tanesi fotoğraflı')


if __name__ == '__main__':
    main()
