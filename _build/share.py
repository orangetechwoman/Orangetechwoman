# Link preview pictures (1200 x 630), one per case study -> assets/share/<slug>.jpg. Run after changing a design: python3 _build/share.py && node _build/build.mjs   (needs: pip install playwright pillow)
import json, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); B = json.load(open(R + '/_build/brands.json')); OUT = R + '/assets/share/'; os.makedirs(OUT, exist_ok=True)
I = lambda s, n: f'file://{R}/images/{s}/{n}.jpg'
A = lambda p: f'file://{R}/assets/{p}'
pic = lambda u, w, x, y, r=0, extra='': f'<img src="{u}" style="position:absolute;width:{w}px;left:{x}px;top:{y}px;rotate:{r}deg;{extra}">'
card = lambda u, w, x, y, r=0, rad=18: pic(u, w, x, y, r, f'border-radius:{rad}px;box-shadow:0 18px 44px rgba(0,0,0,.38);')
fill = lambda u, pos='50% 50%': f'<img src="{u}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:{pos}">'
crop = lambda u, sw, x, y, w, h, scale, l, t, extra='': f'<div style="position:absolute;left:{l}px;top:{t}px;width:{w*scale}px;height:{h*scale}px;overflow:hidden;{extra}"><img src="{u}" style="position:absolute;width:{sw*scale}px;left:{-x*scale}px;top:{-y*scale}px"></div>'
SOFT = '-webkit-mask:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent),linear-gradient(transparent,#000 9%,#000 91%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect;'
E = lambda d: f'<path fill-rule="evenodd" d="{d}"/>'
st = B['stemma']; stem = f'<svg viewBox="8 8 790 648" width="430" fill="#FFFCE5" style="position:absolute;left:385px;top:126px;filter:drop-shadow(0 6px 24px rgba(40,0,8,.6))">{"".join(E(st[k]) for k in ("outer","inner","bloom","s","word","events"))}</svg>'
kom = f'<svg viewBox="0 0 1300 352" width="500" fill="#0C0C0C" style="position:absolute;left:58px;top:226px">{"".join(E(d) for d in B["koma"].values())}</svg>'
pak = f'<svg viewBox="0 0 1300 362" width="250" fill="#fff" color="#fff" style="position:absolute;left:52px;top:46px">{B["pako"]}</svg>'
AD = 'fresh-cookie-lab-ads'; PL = 'platter-bistro'; KO = 'koma-wa-ooo'; NN = 'naija-nostalgia'
D = {
  '100-days-of-illustration': ('#F7F4EB', f'<img src="{A("days/scene-2000.webp")}" style="position:absolute;width:1200px;left:0;bottom:-26px">'),
  PL: ('radial-gradient(circle at 74% 50%, #C4142B, #8A130C 70%)', card(I(PL, '10'), 330, 838, 150, 9) + card(I(PL, '14'), 330, 540, 158, -9) + card(I(PL, 'cover'), 372, 672, 64, 0)
    + '<div style="position:absolute;left:56px;top:176px;background:#EEBD0B;border:9px solid #17100D;border-radius:22px;padding:22px 34px 30px;font:800 104px/.88 Onest;letter-spacing:-.055em;color:#17100D;rotate:-3deg">Platter<br>Bistro</div><i style="position:absolute;left:40px;top:168px;width:36px;height:36px;border-radius:50%;background:#0F5257;border:7px solid #17100D"></i>'),
  'shoplamy': ('#F3F26B', f'<div style="position:absolute;inset:0;overflow:hidden"><img src="{A("lamy/base.webp")}" style="position:absolute;width:1420px;left:-110px;top:-20px"><img src="{A("lamy/base.webp")}" style="position:absolute;width:1420px;left:-110px;top:400px;transform:scaleY(-1);transform-origin:50% 0;clip-path:inset(0 0 76% 0);margin-top:420px"></div>'
    + '<div style="position:absolute;left:700px;top:58px;width:430px;border:4px solid #111;background:#D9DCE6;padding:6px;box-shadow:14px 14px 0 #FD5DD5;rotate:2deg"><div style="background:linear-gradient(90deg,#FD5DD5,#8B5CF6 55%,#49C6F1);color:#fff;font:700 22px/1 Verdana,DejaVu Sans,sans-serif;padding:11px 13px;margin-bottom:6px;text-shadow:1px 1px 0 #333">the_big_sale.exe</div><div style="height:428px;overflow:hidden;position:relative">' + pic(A('lamy/base.webp'), 690, -132, -286) + '</div></div>'
    + pic(A('lamy/the.webp'), 330, 40, 22, -4) + pic(A('lamy/big.webp'), 330, 330, 92, 3) + pic(A('lamy/sale.webp'), 450, 62, 286, -3) + pic(A('lamy/off.webp'), 330, 470, 470, -5) + pic(A('lamy/disco.webp'), 124, 1056, 474, 8) + pic(A('lamy/star.webp'), 130, 590, 18, 8) + pic(A('lamy/b1.webp'), 92, 40, 500, 10)),
  'fresh-cookie-lab-packaging': ('#FD5470', f'<img src="{I("fresh-cookie-lab-packaging","05")}" style="position:absolute;width:1200px;left:0;top:-90px"><img src="{A("fcl-logo.webp")}" style="position:absolute;left:58px;bottom:34px;width:124px">'),
  NN: ('#3A0A9C', crop(I(NN, 'cover'), 1440, 60, 190, 700, 420, 1.75, -6, -40) + crop(I(NN, 'cover'), 1440, 390, 172, 1000, 1290, .62, 604, 4, SOFT) + crop(I(NN, 'cover'), 1440, 64, 1480, 870, 360, .7, 34, 330, SOFT)),
  'stemma-events': ('#550519', fill(A('stemma/curtain.webp'), '50% 42%') + '<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 48%,rgba(60,0,14,.42),rgba(20,0,5,.72))"></div>' + stem),
  'afrika': ('#202318', f'<img src="{I("afrika","cover")}" style="position:absolute;width:880px;left:330px;top:-196px;-webkit-mask:linear-gradient(90deg,transparent,#000 4%)">' + '<div style="position:absolute;right:0;bottom:0;width:100%;height:70px;background:linear-gradient(transparent,#202318 80%)"></div><div style="position:absolute;left:52px;top:58px;font:800 150px/.8 Onest;letter-spacing:-.05em;color:#fff;transform:scale(.82,1.42);transform-origin:0 0;text-shadow:-2.5px 0 0 rgba(255,130,0,.9),2.5px 0 0 rgba(120,200,190,.8)">AF<br>RI<br>KA</div>'),
  KO: ('#FFE732', kom + card(I(KO, '04'), 290, 650, 270, -7, 10) + card(I(KO, '05'), 290, 936, 236, 6, 10) + card(I(KO, '07'), 310, 782, 66, 0, 10)),
  AD: ('linear-gradient(120deg,#F382AD,#E4548C)', ''.join(card(I(AD, n), 262, 560 + 284 * (i % 3), -96 + 344 * (i // 3) + [0, -90, 40][i % 3], -8, 22) for i, n in enumerate(['01', '03', '09', 'cover', '06', '11', '10', '05', '13'])) + f'<img src="{A("fcl-logo.webp")}" style="position:absolute;left:92px;top:126px;width:350px">'),
  'zaza-and-mofe': ('#FF6DE5', fill(I('zaza-and-mofe', 'cover'), '50% 74%')),
  'fifa-2026': ('#F46A08', f'<img src="{A("ghana/poster.webp")}" style="position:absolute;width:1200px;left:0;top:-722px"><i style="position:absolute;left:0;bottom:0;width:100%;height:291px;background:url({A("ghana/ground.webp")}) 0 0/auto 291px"></i><i style="position:absolute;left:420px;top:560px;width:390px;height:26px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,12,6,.6),transparent)"></i><div style="position:absolute;width:760px;height:1003px;left:200px;top:-333px">' + ''.join(f'<img src="{A(f"ghana/{n}.webp")}" style="position:absolute;left:{x}%;top:{y}%;width:{w}%">' for n, x, y, w in (('flag', 54.32, 53.455, 34.88), ('legB', 29.92, 66.848, 22.88), ('legA', 50.88, 66.848, 19.52), ('body', 33.92, 33.333, 32.24), ('bag', 19.68, 55.818, 30.96), ('hand', 33.92, 59.697, 4.56))) + '</div>'),
  'verse': ('#FF7F3F', '<i style="position:absolute;inset:0;background:repeating-linear-gradient(96deg,transparent 0 108px,rgba(255,176,31,.55) 108px 110px),repeating-linear-gradient(4deg,transparent 0 92px,rgba(255,176,31,.55) 92px 94px)"></i><div style="position:absolute;width:1202px;height:1502px;left:0;top:-215px">' + ''.join(f'<img src="{A(f"verse/{n}.webp")}" style="position:absolute;left:{x}%;top:{y}%;width:{w}%">' for n, x, y, w in (('strip', 0, 2.19, 46.2), ('cash', 65.27, 59.25, 30.67), ('hand', 28.2, 21.55, 71.8))) + '</div>' + pic(A('verse/coin.webp'), 124, 232, 262, -8) + pic(A('verse/plane.webp'), 200, 930, 60, 6) + pic(A('verse/amazon.webp'), 112, 76, 214, -6) + '<div style="position:absolute;left:64px;bottom:56px;font:800 74px/.95 Onest;letter-spacing:-.05em;color:#fff">Cards in,<br>cash out.</div>'),
  'pako': ('#B08F74', ''),
}
def play():  # the game: an orange with one slice flying off, and the knife
    import math, re
    src = open(R + '/_build/build.mjs').read(); a = lambda d, r: (200 + math.sin(math.radians(d)) * r, 200 - math.cos(math.radians(d)) * r); P = lambda d, r: '%.1f %.1f' % a(d, r)
    flesh = ''.join(f'<path d="M{P(i*36+18,14)}L{P(i*36+5,98)}Q{P(i*36+18,110)} {P(i*36+31,98)}Z"/>' for i in range(10))
    fr = f'<circle cx="200" cy="200" r="122" fill="#FF6500"/><circle cx="200" cy="200" r="111" fill="#FFE3BD"/><g fill="#FF8200" stroke="#FF8200" stroke-width="6" stroke-linejoin="round">{flesh}</g>'
    cut = f'M200 200L{P(72,130)}A130 130 0 0 1 {P(108,130)}Z'; rest = f'M200 200L{P(108,130)}A130 130 0 1 1 {P(72,130)}Z'
    kn = '<path d="M193 74V40Q193 34 200 34Q207 36 207 44V66Q206 82 199 92Q194 84 193 74Z" fill="#fff"/><path d="M193 74V40Q193 34 200 34V91Q194 84 193 74Z" fill="#DDE1E4"/><rect x="192" y="3" width="16" height="34" rx="6" fill="#5B1226"/><circle cx="200" cy="13" r="2" fill="#FF6500"/><circle cx="200" cy="25" r="2" fill="#FF6500"/>'
    return f'<svg viewBox="0 0 400 210" width="1200" height="630" style="position:absolute;inset:0"><defs><clipPath id="c"><path d="{cut}"/></clipPath><clipPath id="r"><path d="{rest}"/></clipPath></defs><g transform="translate(168 112) scale(.62) translate(-200 -200)"><g clip-path="url(#r)">{fr}</g><g transform="translate(54 6) rotate(7 200 200)"><g clip-path="url(#c)">{fr}</g></g></g><g transform="translate(212 88) rotate(60) scale(1.25) translate(-200 -92)">{kn}</g></svg>'
D['play'] = ('#0C0A09', play())
def wrapped():  # the header's sweet, big (same drawing as WRAPPED in build.mjs)
    Y = [4, 9, 14, 19, 25, 30, 35, 40]; X = [6, 1, 6, 1, 1, 6, 1, 6]
    end = '<path d="M31 15L' + 'L'.join(f'{x} {y}' for x, y in zip(X, Y)) + 'L31 29Z" fill="#FF8A1F"/>' + ''.join(f'<path d="M31 {15+i*1.9}L{X[i]} {Y[i]}L{X[i+1]} {Y[i+1]}L31 {17+i*1.9}Z" fill="{"#E8560C" if i % 4 else "#FFB366"}"/>' for i in (0, 2, 4, 6))
    return f'<svg viewBox="0 0 110 44" width="1060" style="position:absolute;left:70px;top:103px"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB45E"/><stop offset=".45" stop-color="#FF8A1F"/><stop offset="1" stop-color="#F2620F"/></linearGradient></defs>{end}<g transform="translate(110 0) scale(-1 1)">{end}</g><rect x="25" y="2" width="60" height="40" rx="13" fill="url(#g)"/><path d="M30.5 5q4.500 17 0 34M79.500 5q-4.500 17 0 34" stroke="#C9440A" stroke-width="1.3" fill="none"/></svg><div style="position:absolute;left:0;width:1200px;top:158px;text-align:center;font:800 40px/1 Onest;letter-spacing:-.03em;color:#0C0A09">Orange Wrapped</div><div style="position:absolute;left:0;width:1200px;top:206px;text-align:center;font:400 212px/1.05 WAnton;color:#0C0A09">2026</div><style>@font-face{{font-family:WAnton;src:url({A("fonts/anton.woff2")})}}</style>'
D['wrapped'] = ('#3C0016', wrapped())
def pako():  # the split chair, with its two backgrounds stretched out to the sides
    m = Image.open(R + '/images/pako/08.jpg').convert('RGB'); m = m.resize((820, round(m.height * 820 / m.width)), Image.LANCZOS); y = 196; m = m.crop((0, y, 820, y + 630)); W = Image.new('RGB', (1200, 630))
    W.paste(m.crop((0, 0, 24, 630)).resize((190, 630), Image.BICUBIC), (0, 0)); W.paste(m.crop((796, 0, 820, 630)).resize((190, 630), Image.BICUBIC), (1010, 0)); W.paste(m, (190, 0)); W.save('/tmp/pako_bg.png'); return 'file:///tmp/pako_bg.png'
D['pako'] = ('#B08F74', f'<img src="{pako()}" style="position:absolute;inset:0">' + pak)
FONT = open('/tmp/f.css').read() if os.path.exists('/tmp/f.css') else "@import url('https://fonts.googleapis.com/css2?family=Onest:wght@800&display=swap');"
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=2)
    for s, (bg, html) in D.items():
        if len(sys.argv) > 1 and s not in sys.argv[1:]: continue
        f = '/tmp/share.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{FONT}*{{box-sizing:border-box}}.ln{{fill:none;stroke:currentColor}}body{{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;background:{bg}}}</style>{html}')
        g.goto('file://' + f); g.wait_for_timeout(350); g.screenshot(path='/tmp/share.png'); im = Image.open('/tmp/share.png').convert('RGB').resize((1200, 630), Image.LANCZOS)
        q = 90
        while True:
            im.save(OUT + s + '.jpg', quality=q, optimize=True, progressive=True)
            if os.path.getsize(OUT + s + '.jpg') < 280_000 or q < 60: break
            q -= 5
        print(s, q, os.path.getsize(OUT + s + '.jpg') // 1024, 'KB')
