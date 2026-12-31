// Brand identity case studies are laid out as real brand books, each in its own colours, type and logo (styles: assets/brand.css).
// Logos are vectors in brands.json, so they can take any colour.
import { readFileSync } from 'node:fs';
const B = JSON.parse(readFileSync(new URL('./brands.json', import.meta.url)));

const symbols = {
  koma: `<symbol id="km" viewBox="0 0 1300 352">${Object.values(B.koma).map((d) => `<path d="${d}"/>`).join('')}</symbol><symbol id="kst" viewBox="44 -4 158 82">${['s1', 's2', 's3'].map((k) => `<path d="${B.koma[k]}"/>`).join('')}</symbol>`,
  pako: `<symbol id="pk" viewBox="0 0 1300 362">${B.pako}</symbol><symbol id="pki" viewBox="0 0 508 362">${B.pako}</symbol>`,
};
const defs = (k) => `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${symbols[k]}</svg>`;
const mark = (id, box, name, cls = '') => `<svg class="mk ${cls}" viewBox="${box}" role="img" aria-label="${name}"><use href="#${id}"/></svg>`;
const koma = (cls) => mark('km', '0 0 1300 352', 'Koma logo', cls), strokes = (cls) => mark('kst', '0 0 158 82', 'three strokes', cls);
const pako = (cls) => mark('pk', '0 0 1300 362', 'Pako logo', cls), icon = (cls) => mark('pki', '0 0 508 362', 'Pako icon', cls);

const tag = (...l) => `<p class="bk-tag">${l.join('<br>')}</p>`;
const chip = (hex, name, ink, job = '', cls = '') => `<button type="button" class="hex ${cls}" data-hex="${hex}" style="--c:${hex};color:${ink}" aria-label="Copy ${name}, ${hex}"><span>${name}</span><b>${hex}</b>${job ? `<i>${job}</i>` : ''}</button>`;
const facts = (p, esc) => `<dl class="bk-facts r">${p.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
const HALF = '(max-width: 800px) 100vw, 50vw', THIRD = '(max-width: 800px) 50vw, 33vw', FULL = '100vw';

const T = B.stemma, E = (d) => `<path fill-rule="evenodd" d="${d}"/>`;
symbols.stemma = `<symbol id="sw" viewBox="10 350 786 300">${E(T.word)}${E(T.events)}</symbol><symbol id="sc" viewBox="296 10 286 382">${E(T.outer)}${E(T.inner)}${E(T.bloom)}${E(T.s)}</symbol>`;
export const crest = { frame: E(T.outer) + E(T.inner), bloom: E(T.bloom), s: E(T.s), word: E(T.word) + E(T.events) }; // pieces used by the Work card too

export function komaBook({ p, pic, esc, ends, bus }) {
  const K = B.koma, W = '#FFFFF6', D = '#0C0C0C';
  const strip = `<span>${'KOMA WA OOO&nbsp;'.repeat(4)}</span>`;
  return `${defs('koma')}<main id="main" class="case book koma">
<section class="k-cover"><a class="back" href="../work.html">← Back to work</a>
<h1><span class="sr">Koma Wa Ooo, brand identity</span><svg class="k-hero" viewBox="0 0 1300 352" aria-hidden="true">${['k', 'o', 'm', 'a'].map((x) => `<path d="${K[x]}"/>`).join('')}<g class="k-st"><path d="${K.s1}"/><path d="${K.s2}"/><path d="${K.s3}"/></g></svg></h1>
<p class="k-say">koma wa o....</p><p class="k-foot"><span>Brand identity</span><span>Naija food, reintroduced</span></p></section>

<section class="k-over pn">${tag('Brand', 'overview')}
<div class="k-two"><h2 class="oj r">Not trying to “westernize” Nigerian food. Celebrating it <em>loudly.</em></h2>
<div class="r"><p>Koma is a modern Nigerian food brand for everyday meals: smoky ofada sauce, messy ewa agoyin, sweet plantain. The food was never the problem. It just kept getting dressed like an afterthought.</p><p>So the identity gives it wide, cheeky letters, buka colours turned all the way up, and a logo that ends up on the plastic chairs. Local and modern, without doing too much.</p></div></div>
${facts(p, esc)}
<div class="k-strip" aria-hidden="true"><div>${strip}${strip}</div></div></section>

<section class="k-logo pn">${tag('Logo formation', 'and variants')}
<div class="k-sum r"><span class="oj k-word">koma</span><i>+</i>${strokes('k-three')}<i>=</i>${koma('k-out')}</div>
<p class="k-note r">One word, three strokes, one logo. The strokes sit on the K and nowhere else.</p></section>
<p class="k-bar">Accepted variants</p>
<section class="k-vars"><div style="color:#FFE732">${koma()}</div><div style="color:#fff">${koma()}</div><div class="box"><span>${koma()}</span></div></section>
<p class="k-bar">Don’t use these</p>
<section class="k-donts">
<figure><div>${koma('sq')}${koma('st')}</div><figcaption>Compressed</figcaption></figure>
<figure><div style="color:#2FB56B">${koma()}</div><figcaption>Other colours</figcaption></figure>
<figure><div><svg class="mk" viewBox="0 0 1480 352" role="img" aria-label="Koma logo with broken spacing">${['k', 's1', 's2', 's3', 'o'].map((x) => `<path d="${K[x]}"/>`).join('')}<g transform="translate(180 0)"><path d="${K.m}"/><path d="${K.a}"/></g></svg></div><figcaption>Irregular spacing</figcaption></figure></section>

<section class="k-plate">${pic('14', HALF)}<div class="k-use pn">${tag('Usage')}<div class="k-spec r"><span class="k-an a">Headline<br>(Ojuju)</span><h2 class="oj fat">A fresh take on familiar <em>flavor</em></h2><p>Tradition in a New Language</p><span class="k-an b">Body text<br>(Onest)</span></div></div></section>

<section class="k-col pn">${tag('Colours')}<div class="k-two"><h2 class="oj fat r">colors</h2><p class="r">Taken from the buka, not a trend board. If a colour isn’t on this page, it isn’t Koma. Tap one to copy it.</p></div>
<div class="k-tray five r">${chip('#FFE732', 'Koma Yellow', D)}${chip('#E83903', 'Koma Orange', '#fff')}${chip('#5EFFFF', 'Koma Blue', D)}${chip('#DA060A', 'Koma Red', '#fff')}${chip('#DA0642', 'Koma Pink', '#fff')}</div>
<div class="k-tray three r">${chip(W, 'Off white', D)}${chip(D, 'Black', '#fff')}${chip('#2D2D2D', 'Charcoal', '#fff')}</div></section>

<section class="k-type pn">${tag('Typography')}
<div class="k-face r"><p><span>Primary typeface</span><b class="oj fat">Ojuju</b></p><p><span>For</span>Headlines, logo, highlights</p></div>
<p class="k-big oj" aria-hidden="true">Ojuju</p>
<p class="k-abc oj r">ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 1234567890&amp;#₦%!?*</p>
<div class="k-face r"><p><span>Secondary typeface</span><b>Onest</b></p><p><span>For</span>Body text and everything else</p></div>
<p class="k-big on" aria-hidden="true">Onest</p>
<p class="k-abc r">ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 1234567890&amp;#₦%!?*</p></section>

<section class="k-title y"><h2 class="oj"><span>application</span><span>appli..mock..</span><span>moCKups</span></h2></section>
<section class="k-mock">${pic('09', HALF, 'w')}${pic('10', HALF, 'w')}${pic('12', HALF)}${pic('13', HALF)}${pic('11', FULL, 'full')}${pic('08', FULL, 'full')}</section>
<section class="k-bus" aria-label="The Koma danfo driving past"><div class="bus"><div class="bus-scene"><span class="bus-voom" aria-hidden="true">${[...'KOMA WA OOO'].map((c, i) => `<i style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join('')}</span><span class="bus-road"></span><span class="bus-run">${bus}<span class="bus-smoke"><i></i><i></i><i></i></span><span class="bus-lines"><i></i><i></i><i></i></span></span></div></div>
<button class="snd-btn" type="button" data-kit="bus" aria-pressed="false" aria-label="Sound for the danfo"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.500L12 18.500v-13L7.500 9.500Z"/><path class="on" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="offx" d="m16 9.500 5 5m0-5-5 5"/></svg></button></section>

<section class="k-title red"><h2 class="oj"><span>PoSTeRS</span><span>POsTErS</span><span>PoStERS</span></h2></section>
<section class="k-stamps">${['cover', '01', '02'].map((k) => pic(k, THIRD)).join('')}</section>
<section class="k-post">${['03', '04', '05', '06', '07'].map((k) => pic(k, THIRD)).join('')}</section>

<section class="k-app pn"><h2 class="oj r"><span>mobile</span> <span>Screennss</span> <span>deSignn</span></h2>${pic('15', '(max-width: 800px) 100vw, 60vw', 'r')}</section>

<section class="k-end pn"><p class="bk-tag">KOMA<br>KOMA<br>KOMA</p><h2 class="r">Koma is more than food. It is everyday Naija, reintroduced with intention.</h2>
${ends}<p class="k-crop oj fat" aria-hidden="true">KOMA WA OOO</p></section>`;
}

const CHAIR = `<svg class="chair" viewBox="596 249 264 370" role="img" aria-label="A chair made of the six Pako colours">
<path data-c="#2A211B" fill="#2A211B" d="M680 255H814Q836 255 836 277L834 293 652 324 658 275Q661 255 680 255Z"/><path data-c="#EB6228" fill="#EB6228" d="M652 324 834 293 832 342 648 367Z"/><path data-c="#7A3420" fill="#7A3420" d="M648 367 832 342 831 390 643 410Z"/>
<path data-c="#6E7A4E" fill="#6E7A4E" d="M619 479 645 485 625 612H602Z"/><path data-c="#DDA53B" fill="#DDA53B" d="M812 485 841 476 850 612H826Z"/><path data-c="#F2E9D8" fill="#F2E9D8" d="M643 410 831 390 827 405C846 420 853 432 853 446C853 460 848 470 841 477L813 485.500H643L620 481C614 470 612 460 612 450C613 432 624 418 643 410Z"/></svg>`;
const S = (vb, d) => `<svg viewBox="${vb}" aria-hidden="true">${d}</svg>`;
const SUM = {
  inf: S('62 622 484 186', '<path class="ln" stroke-width="26" d="M304 715C255 675 212 632.7 158 632.7C108 632.7 72 669 72 715C72 761 108 797.3 158 797.3C212 797.3 255 755 304 715C353 675 396 632.7 450 632.7C500 632.7 536 669 536 715C536 761 500 797.3 450 797.3C396 797.3 353 755 304 715Z"/>'),
  chairs: S('0 0 300 200', ['', 'translate(300 0) scale(-1 1)'].map((t) => `<g transform="${t}"><path d="M10 14Q10 2 22 2H94Q106 2 107 14L114 88Q134 94 134 108Q134 122 124 128H12Q0 122 0 108Q0 94 14 88Z"/><path d="M14 132H32L20 196Q19 199 15 199H7Q3 199 4 195Z"/><path d="M104 132H122L134 195Q135 199 131 199H123Q119 199 118 196Z"/></g>`).join('')),
  back: S('0 0 200 200', '<path class="ln" stroke-width="14" d="M14 106A86 86 0 0 1 172 53M186 94A86 86 0 0 1 28 147"/><path class="ln" stroke-width="14" d="M143 62 176 60 172 26"/>'),
};

export function pakoBook({ p, pic, esc, cmp, team, ends }) {
  const dot = '<i class="sq"></i>';
  return `${defs('pako')}<main id="main" class="case book pako">
<section class="p-cover grain"><a class="back" href="../work.html">← Back to work</a><h1><span class="sr">Pako, brand identity and app</span>${pako()}</h1><p class="p-say">Old wood, new life</p><p class="p-foot">Furniture repair<br>brand, in Nigeria</p></section>

<section class="p-name sand pn"><div class="p-dict"><h2 class="r">pako</h2><p class="sm r">noun</p><p class="p-def r">Rough, raw, unfinished wood. The exact opposite of what you get back.</p></div>
<div class="p-why r"><p>We named the brand after the thing we fix, not the thing we build. Nothing here pretends to be more polished than it is, except the furniture.</p>
<table><caption class="sm">Synonyms of Pako</caption><tbody><tr><td>Old</td><td aria-label="no">✕</td></tr><tr class="yes"><td>Renewed</td><td aria-label="yes">✓</td></tr><tr><td>Rough</td><td aria-label="no">✕</td></tr></tbody></table></div>
${facts(p, esc)}</section>

<section class="p-sum pn"><h2 class="p-h r">The mark${dot}</h2>
<ol class="r"><li><span class="sm">Infinity</span>${SUM.inf}</li><li class="op">+</li><li><span class="sm">Furniture</span>${SUM.chairs}</li><li class="op">+</li><li><span class="sm">Restoration</span>${SUM.back}</li><li class="op">→</li><li><span class="sm">Pako</span>${icon()}</li></ol>
<p class="p-lede r">Two chairs, back to back, sharing one infinity loop. Old becomes new becomes old becomes new. The wordmark is drawn with the same round, unbroken line, so the two never look like strangers.</p></section>

<section class="p-wall">${pic('15', FULL)}</section>

<section class="p-vars" aria-label="Logo variations">${[['#F2E9D8', '#2A211B', 1], ['#2A211B', '#F2E9D8', 0], ['#EB6228', '#F2E9D8', 0], ['#7A3420', '#F2E9D8', 1], ['#6E7A4E', '#F2E9D8', 1], ['#DDA53B', '#2A211B', 0]].map(([b, f, full]) => `<div style="background:${b};color:${f}">${full ? pako() : icon()}</div>`).join('')}</section>

<section class="p-col grain pn"><h2 class="p-h r">Colours${dot}</h2><div class="p-pal"><div class="r">${CHAIR}</div><div class="p-hexes r">${chip('#2A211B', 'Pako wood', '#F2E9D8', 'Top of the backrest')}${chip('#EB6228', 'Pako orange', '#2A211B', 'Middle of the backrest')}${chip('#7A3420', 'Rust deep', '#F2E9D8', 'Bottom of the backrest')}${chip('#F2E9D8', 'Pako sand', '#2A211B', 'The seat')}${chip('#6E7A4E', 'Pako olive', '#F2E9D8', 'Left leg')}${chip('#DDA53B', 'Ochre pop', '#2A211B', 'Right leg')}</div></div>
<p class="p-lede r">The palette is a chair because of course it is. Six colours, and you could almost sit on them.</p></section>

<section class="p-type sand pn"><h2 class="p-h r">Typography${dot}</h2><div class="p-spec">${pic('17', HALF, 'r')}
<div class="r"><div><p class="sm">Display, Neue Machina</p><p>Headlines and posters. Blunt, a little mechanical, like the tools on the bench.</p></div>
<div><p class="sm">Body, Fraunces</p><p class="fr">Two-seater revamp, <em>ready in 9 days</em></p></div>
<div><p class="sm">Utility, Space Mono</p><p class="mo">SKU 0219 – ₦185,000</p></div></div></div></section>

<section class="p-shop">${pic('16', FULL)}</section>

<section class="p-case pn"><h2 class="p-h r">The project: Mr Bolu’s wardrobe${dot}</h2>
<div class="p-bolu"><div class="r"><p class="sm">Problem</p><p class="p-lede">Dated finish. Mismatched, worn hardware. Scratches. Shelves that had given up.</p><p class="sm">The brief</p><p class="p-quote">“Just to give it a reason to stay.”</p><p>He wasn’t ready to replace it, so the old surface went back to bare wood, the lower half became open shelves and drawers, and every hinge, handle and lock was changed. Drag the picture to see it finish.</p></div>${cmp}</div>
<ul class="p-nums r"><li><b>07</b>days, turnaround</li><li><b>30%</b>cost compared to buying new</li><li><b>01</b>piece kept out of the landfill</li></ul></section>

<section class="p-pile">${pic('18', HALF)}<div class="grain"><p class="r">it’s <em>not</em> Vintage<br>it’s old<br>let’s <em>fix</em> it</p></div></section>

<section class="p-posts sand pn"><h2 class="p-h r">Campaign${dot}</h2><p class="p-lede r">Pako talks like the carpenter you trust: straight, funny, and slightly judging your sofa.</p>
<div class="p-grid">${[['cover', '04', '05', '06'], ['03', '07', '08']].map((r) => `<div>${r.map((k) => pic(k, THIRD)).join('')}</div>`).join('')}</div></section>

<section class="p-dig pn"><h2 class="p-h r">The Pako app${dot}</h2><p class="p-lede r">Getting a real estimate shouldn’t take a shop visit. Photograph the piece, get an honest answer, follow it from quote to delivery.</p>${pic('11', FULL, 'r')}<div class="p-duo">${pic('12', HALF, 'r')}${pic('19', HALF, 'r')}</div></section>

<section class="p-end grain pn">${team}<h2 class="r">Same wardrobe.<br><em>New everything.</em></h2>${ends}</section>`;
}

export function stemmaBook({ p, pic, esc, ends, root }) {
  const W = '#FFFCE5', V = '#550519', R = '#780808';
  const word = (c) => mark('sw', '0 0 786 300', 'Stemma Events wordmark', c), arms = (c) => mark('sc', '0 0 286 382', 'Stemma crest', c);
  const both = (c = '') => `<svg class="mk ${c}" viewBox="8 8 790 648" role="img" aria-label="Stemma Events logo">${E(T.outer)}${E(T.inner)}<g class="st-bl">${E(T.bloom)}</g>${E(T.s)}${E(T.word)}${E(T.events)}</svg>`;
  const h = (t) => `<p class="st-tag">${t}</p>`;
  const cur = `<img src="${root}assets/stemma/curtain.webp" alt="" width="1280" height="1504" decoding="async">`;
  const face = (cls, order, name, sample, use) => `<div class="${cls} pn"><div class="r"><p class="st-tag">${order} typeface</p><p class="nm">${name}</p></div><p class="big r">${sample}</p><p class="abc r" aria-hidden="true">Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789</p><p class="use r">${use}</p></div>`;
  return `${defs('stemma')}<main id="main" class="case book stm">
<section class="st-cover"><div class="st-stage"><h1><span class="sr">Stemma Events, brand identity</span>${both()}</h1><p>Transforming your vision into exceptional experiences</p></div>
<div class="st-cur l" aria-hidden="true">${cur}</div><div class="st-cur rr" aria-hidden="true">${cur}</div><div class="st-on" aria-hidden="true">${word()}</div>
<a class="back" href="../work.html">← Back to work</a><p class="st-foot"><span>Brand assets and usage</span><span>Lagos, Abuja, nationwide</span></p></section>

<section class="st-over pn"><h2 class="st-h r">Events,<br>beautifully<br>executed</h2>
<div class="r"><p>Stemma Events curates premium event experiences, from intimate celebrations to large-scale corporate ones.</p><p>The identity is made of things people dress up for: a velvet curtain, a family crest, a handwritten invitation, a room with the lights turned low.</p></div>
${facts(p, esc)}</section>

<section class="st-arms pn"><div class="st-big r"><svg class="mk" viewBox="290 4 298 394" role="img" aria-label="The Stemma crest"><g data-p="frame">${E(T.outer)}${E(T.inner)}</g><g data-p="bloom">${E(T.bloom)}</g><g data-p="s">${E(T.s)}</g></svg></div>
<div><h2 class="st-h r">Stemma is Italian for coat of arms. <em>So it got one.</em></h2>
<ul class="r"><li><button type="button" data-part="bloom" aria-pressed="false"><b>The bloom</b><span>A small flower opens at the top, right where the frame leaves a gap for it.</span></button></li><li><button type="button" data-part="frame" aria-pressed="false"><b>The frame</b><span>Fine double lines, like the edge of a good invitation. A third one folds in at the bottom to give the shield some weight.</span></button></li><li><button type="button" data-part="s" aria-pressed="false"><b>The S</b><span>One calm capital with plenty of room around it. Centre stage.</span></button></li></ul></div></section>

<section class="st-vars" aria-label="Logo variations"><figure style="background:${R};color:${W}">${both()}<figcaption>Combined logo</figcaption></figure><figure style="background:${V};color:${W}">${arms('ar')}<figcaption>Crest</figcaption></figure><figure style="background:${W};color:${V}">${word()}<figcaption>Wordmark</figcaption></figure></section>

<section class="st-ss pn"><div class="r">${h('One more version')}<h2 class="st-h">Small s or <em>big S?</em></h2><p>There was a lowercase wordmark too. Friendly, but it walked in quietly. The capital comes with a long, looping entrance, and that is the one that stayed.</p></div>
<div class="st-try r"><svg class="mk" viewBox="20 6 650 236" role="img" aria-label="Lowercase version of the wordmark">${E(T.low)}</svg><i aria-hidden="true"></i>${word()}</div></section>

<section class="st-venue">${pic('cover', HALF)}${pic('01', HALF)}</section>

<section class="st-col"><div class="pn">${h('Colour palette')}<h2 class="st-h r">Burgundy hosts. <em>The rest are guests.</em></h2><p class="r">Tap a colour to copy it.</p></div>
<div class="st-pal">${chip('#211F20', 'Noir black', W, '', 'a')}${chip(W, 'Warm cream', R, '', 'b')}${chip('#FFC7C7', 'Cute peach', V, '', 'c')}${chip(R, 'Heart red', W, '', 'd')}${chip(V, 'Burgundy', W, '', 'e')}</div></section>

<section class="st-type">${face('t1', 'Primary', 'Cormorant Infant', 'Events, beautifully executed', 'For headlines and invitations.')}${face('t2', 'Secondary', 'Manrope', 'Let’s plan your next celebration', 'For everything that has to be read quickly.')}${face('t3', 'Tertiary', 'Carattere', 'Our latest event', 'For one or two words at a time. It likes attention.')}</section>

<section class="st-card pn"><div class="r">${h('Business card')}<h2 class="st-h">Two sides to <em>every evening.</em></h2><p>Burgundy for the entrance, cream for the details. Tap the card to turn it over.</p></div>
<button type="button" class="st-flip r" aria-pressed="false" aria-label="Turn the business card over"><span>${['06', '07'].map((k) => `<img src="${root}images/${p.slug}/${k}-800.webp" srcset="${root}images/${p.slug}/${k}-800.webp 800w, ${root}images/${p.slug}/${k}-1200.webp 1200w" sizes="${HALF}" alt="${k === '06' ? 'Front: the logo and the line Transforming your vision into exceptional experiences' : 'Back: contact details and a QR code'}" width="1500" height="1000" loading="lazy" decoding="async">`).join('')}</span></button></section>
<section class="st-pair">${pic('02', HALF)}${pic('03', HALF)}</section>

<section class="st-paper"><div>${pic('04', HALF)}</div><div class="pn"><p class="st-h r">Curating moments. <em>Creating experiences.</em></p></div></section>

<section class="st-feed pn"><div>${pic('05', HALF, 'r')}</div><div class="r">${h('Social media')}<h2 class="st-h">The page dresses like <em>the party.</em></h2><p>Cream posts for announcements, burgundy and heart red for the highlights, and real rooms in between. The crest sits in the profile picture, where a long wordmark would disappear.</p></div></section>

<section class="st-end pn" style="--cur:url(${root}assets/stemma/curtain.webp)"><h2 class="r">Let’s create something worth remembering</h2>${ends}</section>`;
}
