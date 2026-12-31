// Orange Wrapped 2026: the header's sweet, big. Tap to unwrap it, then every tap rolls the sweet over to the next flavour.
// Numbers: X, TikTok and Instagram read from the public profiles on 31 December 2026; "20+ clients" and "can't even say" are Orange's own answers.
// Styles: assets/wrapped.css. Moves: assets/wrapped.js.
const Y = [4, 9, 14, 19, 25, 30, 35, 40], X = [6, 1, 6, 1, 1, 6, 1, 6];
const facets = (swap) => { // the twisted end, pointing left (or up, when swapped)
  const q = (x, y) => (swap ? `${y} ${x}` : `${x} ${y}`);
  return `<path class="w1" d="M${q(31, 15)}L${Y.map((y, i) => q(X[i], y)).join('L')}L${q(31, 29)}Z"/>` + [0, 2, 4, 6].map((i) => `<path class="${i % 4 ? 'w3' : 'w2'}" d="M${q(31, 15 + i * 1.9)}L${q(X[i], Y[i])}L${q(X[i + 1], Y[i + 1])}L${q(31, 17 + i * 1.9)}Z"/>`).join('');
};
const END = `<svg class="we-h" viewBox="0 0 31 44" preserveAspectRatio="none">${facets(0)}</svg><svg class="we-v" viewBox="0 0 44 31" preserveAspectRatio="none">${facets(1)}</svg>`;
const LINKS = { x: 'https://x.com/orangetechwoman', post: 'https://x.com/orangetechwoman/status/2128398366560440796' };

// [name, sweet, light facet, dark facet, page]
export const FLAVOURS = {
  orange: ['#D9480F', '#FF9A4D', '#A93208', '#3C0016'], pink: ['#C81E6E', '#FF8DBD', '#940F4C', '#4A0A2C'], purple: ['#4312B0', '#9470F2', '#2A0A78', '#170540'],
  blue: ['#1B4FD6', '#86A8FF', '#0F3399', '#071B52'], green: ['#0E7A46', '#63D39A', '#07542E', '#04291A'], teal: ['#0B7285', '#66CFE0', '#064B59', '#04272F'],
  red: ['#B91528', '#FF7C82', '#7E0817', '#36040B'], plum: ['#7A1F8F', '#D88BEA', '#521062', '#2A0533'], liquorice: ['#1B1410', '#FF8A1F', '#C9440A', '#B93A0B'],
};

export function wrapped({ days, others, foot }) {
  const pool = (k, cls = '', st = '') => `<img src="assets/pool/${k}-s.avif" data-alt="assets/pool/${k}.webp" alt="" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}${st ? ` style="${st}"` : ''}>`;
  const big = (p, alt, w, h, cls = '') => `<img src="images/${p}-800.webp" srcset="images/${p}-480.webp 480w, images/${p}-800.webp 800w" sizes="(max-width: 760px) 60vw, 380px" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}>`;
  const FACES = [
    ['orange', 'january', `<div class="wx"><p class="wk">13 January</p><h2 class="wq">“I want to do more good work.”</h2><p class="ws">Me, on X.</p></div>`],
    ['pink', 'clients', `<div class="wx"><p class="wn"><b data-to="20">20</b>+</p><h2 class="wt">clients this year.</h2></div>
<ul class="wfan">${[['fresh-cookie-lab-ads', '07', 'Fresh Cookie Lab', 1440, 1800], ['platter-bistro', '18', 'Platter Bistro', 1440, 1920], ['shoplamy', '03', 'Shoplamy', 1400, 1867], ['stemma-events', '03', 'Stemma Events', 1500, 1975]].map(([s, k, n, w, h], i) => `<li style="--i:${i}"><a href="work/${s}.html" aria-label="${n}, see the project">${big(`${s}/${k}`, '', w, h)}</a></li>`).join('')}</ul>`],
    ['purple', 'projects', `<div class="wpile" aria-hidden="true">${others.map((k, i) => pool(k, '', `--i:${i}`)).join('')}</div><div class="wx mid"><p class="wk">Projects?</p><h2 class="wt xl"><span class="wroll" aria-hidden="true"></span><span class="wsay">can’t even say.</span></h2><p class="ws">But <a href="work.html">12 of them live here</a>.</p></div>`],
    ['blue', 'days', `<div class="wx"><p class="wn"><b data-to="100">100</b></p><h2 class="wt">days of learning to draw with vectors.</h2></div><div class="wgrid" aria-hidden="true">${days.map((k, i) => pool(k, '', `--i:${i}`)).join('')}</div>`],
    ['green', 'growth', `<div class="wx"><h2 class="wt xl">From this<br>to this.</h2></div><div class="wtwo"><figure>${big('100-days-of-illustration/21', 'An early portrait with flat shapes and no face', 754, 1046)}<figcaption>Early days</figcaption></figure><figure>${big('100-days-of-illustration/cover', 'A soldier with a glowing sword in front of a giant 100', 1400, 1400)}<figcaption>Day 100</figcaption></figure></div>`],
    ['teal', 'sold', `<div class="wx"><h2 class="wt xl">I sold a copy of my art.</h2></div><div class="wvan">${big('100-days-of-illustration/52', 'A yellow van with bags on its roof', 1500, 1875)}<b class="wsold">Sold</b></div>`],
    ['plum', 'views', `<div class="wx"><p class="wn"><b data-to="197">197</b>K</p><h2 class="wt">views on one post.</h2><p class="ws">6.1K likes. The caption was <a href="${LINKS.post}" target="_blank" rel="noopener">“too cool, huss huss.”</a></p></div><div class="wpost">${big('naija-nostalgia/cover', 'The generator poster from the post: i better pass my nebo', 1440, 1920)}</div>`],
    ['red', 'followers', `<div class="wx"><p class="wn"><b data-to="4676">4,676</b></p><h2 class="wt">followers.</h2></div><ul class="wbars">${[['X', 3355], ['TikTok', 1155], ['Instagram', 166]].map(([n, v], i) => `<li style="--v:${(v / 3355).toFixed(3)};--i:${i}"><i></i><span>${n}</span><b>${v.toLocaleString('en')}</b></li>`).join('')}</ul>`],
    ['liquorice', 'home', `<div class="wx"><h2 class="wt xl">Then I gave it all a home.</h2><p class="ws"><a href="index.html">orangetechwoman.com</a></p></div><a class="wsite" href="index.html" aria-label="Go to the Home page"><img src="assets/wrapped/home.webp" width="1100" height="688" alt="The Home page, with a ball made of designs" loading="lazy" decoding="async"></a>`],
    ['orange', 'december', `<div class="wx"><p class="wk">31 December</p><h2 class="wq xl">“omo i did.”</h2><div class="wbtns"><button type="button" class="wb solid" data-share>Share</button><a class="wb" href="contact.html">Work with me in 2027</a></div></div>
<dl class="wsum">${[['20+', 'clients'], ['Can’t say', 'projects'], ['100', 'days of vectors'], ['197K', 'views on one post'], ['4,676', 'followers'], ['1', 'copy sold']].map(([a, b], i) => `<div style="--i:${i}"><dt>${b}</dt><dd>${a}</dd></div>`).join('')}</dl>`],
  ];
  const st = (f) => { const [a, b, c, p] = FLAVOURS[f]; return `--a:${a};--l:${b};--d:${c};--p:${p}`; };
  const n = FACES.length;
  return `<main id="main" class="wz" data-shut style="${st('orange')}">
<h1 class="sr-only">Orange Wrapped 2026</h1>
<button type="button" class="wz-shut" aria-label="Unwrap Orange Wrapped 2026"><span class="wz-tag"><i class="wte l">${END}</i><i class="wte r">${END}</i><b><em>Orange Wrapped</em>2026</b></span><span class="wz-tip">Unwrap me</span></button>
<div class="wz-stage"><div class="wz-dots" role="group" aria-label="Sweets">${FACES.map(([f, k], i) => `<button type="button" data-go="${i}" aria-label="Sweet ${i + 1} of ${n}" style="--a:${FLAVOURS[f][0]};--l:${FLAVOURS[f][1]}"><svg viewBox="0 0 40 16" aria-hidden="true"><path d="M11 6 1 1v14l10-5zM29 6l10-5v14l-10-5z" fill="var(--l)"/><rect x="9" y="1" width="22" height="14" rx="6" fill="var(--a)"/></svg></button>`).join('')}</div>
<div class="wz-sweet"><i class="we l" aria-hidden="true">${END}</i><i class="we r" aria-hidden="true">${END}</i>
<div class="wz-body">${FACES.map(([f, k, html], i) => `<section class="wf wf-${k}${i ? '' : ' on'}" data-i="${i}" style="${st(f)}" aria-roledescription="sweet" aria-label="${i + 1} of ${n}">${html}</section>`).join('\n')}</div></div>
<div class="wz-nav"><button type="button" data-step="-1" aria-label="Previous sweet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><button type="button" data-step="1" aria-label="Next sweet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>
<p class="sr-only" aria-live="polite" data-say></p></div>
</main>`;
}
