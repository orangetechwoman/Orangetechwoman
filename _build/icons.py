# Browser tab, bookmark and home-screen icons, all drawn from the logo mark in logo.json. Run only if the logo changes: python3 _build/icons.py
import io, json, os
from PIL import Image
from playwright.sync_api import sync_playwright
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); mark = json.load(open('_build/logo.json'))['mark']
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><path fill="#DF4E17" transform="translate(.2 .2)" d="{mark}"/></svg>'; open('favicon.svg', 'w').write(svg)
with sync_playwright() as p:
    g = p.chromium.launch().new_page()
    def shot(px, bg=None, pad=0):
        g.set_viewport_size({'width': px, 'height': px}); g.set_content(f'<style>*{{margin:0}}body{{background:{bg or "transparent"};padding:{px * pad}px}}svg{{display:block;width:{px * (1 - 2 * pad)}px;height:{px * (1 - 2 * pad)}px}}</style>{svg}')
        return Image.open(io.BytesIO(g.screenshot(omit_background=not bg)))
    shot(48).save('favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)], append_images=[shot(16), shot(32)])
    shot(96).save('favicon-96.png', optimize=True)
    for px, n in ((180, 'apple-touch-icon'), (192, 'icon-192'), (512, 'icon-512')): shot(px, '#0C0A09', .17).convert('RGB').save(f'{n}.png', optimize=True)
json.dump({'name': 'orangetechwoman', 'short_name': 'orangetechwoman', 'icons': [{'src': f'/icon-{s}.png', 'sizes': f'{s}x{s}', 'type': 'image/png'} for s in (192, 512)], 'theme_color': '#0C0A09', 'background_color': '#0C0A09', 'display': 'browser', 'start_url': '/'}, open('site.webmanifest', 'w'), indent=1)
