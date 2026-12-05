"""Genera la sala 3D en dist/index.html (y una copia en dist/salon-3d.html, para los enlaces antiguos) a partir de src/.
Uso: python build.py   (Python 3, sin dependencias)"""
import re, base64, pathlib, shutil
R = pathlib.Path(__file__).parent
rd = lambda p: (R / p).read_text(encoding='utf-8')

# voz: si hay mp3 en audio/, se regenera src/voice.js
mp3 = sorted((R / 'audio').glob('linea-*.mp3'), key=lambda p: int(p.stem.split('-')[1]))
if mp3:
    (R / 'src/voice.js').write_text('const VOICE=[' + ','.join(
        "'data:audio/mpeg;base64," + base64.b64encode(p.read_bytes()).decode() + "'" for p in mp3) + '];\n', encoding='utf-8')

def strip_css(h):
    return re.sub(r'<style>.*?</style>', lambda s: re.sub(r'/\*.*?\*/', '', s.group(0), flags=re.S), h, flags=re.S)

model = '\n'.join([rd('src/head.html') + rd('src/data.js'), rd('src/heraldry.js'), rd('src/engine.js'),
                   rd('src/paint.js'), rd('src/holo.js'), rd('src/epochs.js'), rd('src/mapdata.js'), rd('src/map.js'), rd('src/voice.js'), rd('src/ui.js')])
(R / 'dist').mkdir(exist_ok=True)
(R / 'dist/salon-3d.html').write_text(strip_css(model), encoding='utf-8')
(R / 'dist/index.html').write_text(strip_css(model), encoding='utf-8')  # la portada es la propia sala
# imágenes reales: img/<id>.jpg -> dist/img/<id>.jpg (el modelo las carga solo si existen)
if (R / 'img').is_dir():
    shutil.copytree(R / 'img', R / 'dist/img', dirs_exist_ok=True)
print('OK -> dist/index.html (= dist/salon-3d.html)')
