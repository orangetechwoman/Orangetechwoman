# Light copies of every picture in images/ plus tiny blurred previews. Run after adding or replacing pictures: python3 _build/images.py && node _build/build.mjs
import base64, glob, io, json, os, re
from multiprocessing import Pool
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

# AVIF copies: about a third lighter than WebP and a little sharper. build.mjs offers them first wherever one exists (browsers that can't read AVIF get the WebP or JPG)
def avif(job):
    src, out, w = job
    if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(src): return
    im = Image.open(src); alpha = im.mode in ('RGBA', 'LA') or 'transparency' in im.info; im = im.convert('RGBA' if alpha else 'RGB')
    if w and w != im.width: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(out, 'AVIF', quality=60 if alpha else 56, speed=6, subsampling='4:4:4')
    if not w and os.path.getsize(out) > .92 * os.path.getsize(src): os.remove(out)
if __name__ == '__main__':
    jobs = []
    for k, (w, h) in dims.items():
        f = next('images/' + k + e for e in ('.jpg', '.webp', '.png', '.jpeg') if os.path.exists('images/' + k + e))
        jobs += [(f, f'images/{k}-{s}.avif', min(s, w)) for s in (480, 800) + ((1200,) if w > 1200 else ())] + ([(f, f'images/{k}.avif', w)] if w > 800 else [])
    art = ['assets/' + n for n in ('tv-set.webp', 'billboard.webp', 'drum.png', 'nostalgia-disc.jpg', 'pako-wood.webp', 'fcl-logo.webp')] + sum((glob.glob(f'assets/{d}/*.*') for d in ('gen', 'lamy', 'fcl', 'fcl-heads', 'stemma', 'days/w', 'stills')), []) + glob.glob('assets/days/scene-*.webp')
    jobs += [(f, os.path.splitext(f)[0] + '.avif', 0) for f in art if f.endswith(('.webp', '.png', '.jpg'))]
    with Pool(2) as p: p.map(avif, jobs, chunksize=1)
