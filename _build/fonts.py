# Makes the site's own small font files (assets/fonts) from the open fonts it uses, all under the SIL Open Font License.
# Needs: npm i of the @fontsource packages below in FONTS (default /home/claude/fonts), pip install fonttools brotli. Run only when a font changes.
import os, sys
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib import instancer
S = os.environ.get('FONTS', '/home/claude/fonts') + '/node_modules/'; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../assets/fonts/'); os.makedirs(O, exist_ok=True)
LATIN = list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) + [0x131, 0x152, 0x153, 0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E, 0x2020, 0x2022, 0x2026, 0x2039, 0x203A, 0x20AC, 0x2122, 0x2190, 0x2191, 0x2192, 0x2193, 0x2212, 0x2215]
def make(src, out, axes=None, chars=LATIN):
    f = TTFont(S + src)
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['*'] if 'fraunces' in out or 'cormorant' in out else ['kern', 'liga', 'calt', 'ccmp', 'locl', 'mark', 'mkmk', 'zero']; o.notdef_outline = True
    s = subset.Subsetter(o); s.populate(unicodes=chars); s.subset(f)
    if axes: f = instancer.instantiateVariableFont(f, axes)
    f.flavor = 'woff2'; f.save(O + out + '.woff2'); print(out, os.path.getsize(O + out + '.woff2') // 1024, 'KB', len(f.getBestCmap()))
V, F = '@fontsource-variable/', '@fontsource/'; w = lambda n: f'{V}{n}/files/{n}-latin-wght-normal.woff2'; x = lambda n: w(n).replace('-latin-', '-latin-ext-'); s4 = lambda n, k='400-normal': f'{F}{n}/files/{n}-latin-{k}.woff2'
make(w('onest'), 'onest', {'wght': (300, 800)});  # Onest has no naira sign: that one comes from the phone or computer, as before
make(s4('dm-mono'), 'dm-mono'); make(s4('anton'), 'anton'); make(s4('gochi-hand'), 'gochi-hand'); make(w('montserrat'), 'montserrat', {'wght': (400, 700)}); make(w('ojuju'), 'ojuju'); make(x('ojuju'), 'ojuju-naira', None, [0x20A6])
for k in ('normal', 'italic'): make(f'{V}fraunces/files/fraunces-latin-opsz-{k}.woff2', 'fraunces' + ('-italic' if k == 'italic' else ''), {'wght': (300, 600)})
make(s4('space-mono'), 'space-mono'); make(w('manrope'), 'manrope', {'wght': (300, 700)}); make(s4('carattere'), 'carattere')
for k in ('400-normal', '500-normal', '400-italic'): make(s4('cormorant-infant', k), 'cormorant-infant-' + k)
for n in ('space-mono',):
    p = f'{V}{n}/files/{n}-latin-ext-wght-normal.woff2' if n == 'montserrat' else f'{F}{n}/files/{n}-latin-ext-400-normal.woff2'
    if 0x20A6 in TTFont(S + p).getBestCmap(): make(p, n + '-naira', {'wght': (400, 700)} if n == 'montserrat' else None, [0x20A6])
