# Light copies of every picture in images/ plus tiny blurred previews. Run after adding or replacing pictures: python3 _build/images.py && node _build/build.mjs
import base64, glob, io, json, os, re
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); os.chdir(root); blur = {}; dims = {}
for f in sorted(sum((glob.glob('images/*/*.' + e) for e in ('jpg', 'png', 'webp', 'jpeg')), [])):
    base, _ = os.path.splitext(f)
    if re.search(r'-(480|800|1200)$', base): continue
    im = Image.open(f).convert('RGB'); dims[base[7:]] = im.size; size = lambda w: im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    size(480).save(base + '-480.webp', quality=74, method=6); size(min(800, im.width)).save(base + '-800.webp', quality=76, method=6)
    if im.width > 1200: size(1200).save(base + '-1200.webp', quality=74 if im.height < 1900 else 66, method=6)
    b = io.BytesIO(); size(20).save(b, 'WEBP', quality=45); blur[base[7:]] = base64.b64encode(b.getvalue()).decode()
json.dump(blur, open('_build/blur.json', 'w'), indent=0)
json.dump(dims, open('_build/dims.json', 'w'), indent=0)
