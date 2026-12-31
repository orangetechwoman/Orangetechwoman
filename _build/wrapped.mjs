// Orange Wrapped 2026: the header's sweet, big. Tap to unwrap it, then every tap rolls the sweet over to the next flavour.
// Numbers: X, TikTok and Instagram read from the public profiles on 31 December 2026; "30+ clients" and "can't even say" are Orange's own answers.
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
  red: ['#B91528', '#FF7C82', '#7E0817', '#36040B'], plum: ['#7A1F8F', '#D88BEA', '#521062', '#2A0533'], sky: ['#0A76B2', '#8AD4FF', '#064D77', '#03263B'], lime: ['#4A7309', '#B7E05A', '#2F4D02', '#182702'], magenta: ['#B0148F', '#FF93EA', '#770660', '#38032D'], navy: ['#2B3A85', '#93A6FF', '#18225A', '#0A0F2B'],
  liquorice: ['#1B1410', '#FF8A1F', '#C9440A', '#B93A0B'],
};

// connections: sweets with faces, holding on to each other
const PALS = [[92, 86, '#FF6500', '#FFB366', -14, 'grin'], [262, 58, '#4A7309', '#C9EC74', 8, 'smile'], [424, 118, '#4312B0', '#A98BFA', 16, 'wink'], [150, 226, '#0E7A46', '#7BE0AE', 10, 'smile'], [330, 236, '#1B4FD6', '#9DB9FF', -10, 'grin'], [96, 350, '#B91528', '#FF9BA0', -8, 'wink'], [262, 372, '#0B7285', '#84DDEC', 12, 'smile'], [430, 340, '#1B1410', '#FF8A1F', -16, 'grin']];
const TIES = [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4], [3, 5], [4, 6], [5, 6], [4, 7], [6, 7], [2, 7]];
const MOUTH = { smile: '<path d="M-9 5Q0 14 9 5"/>', grin: '<path d="M-10 4H10Q8 16 0 16Q-8 16-10 4Z" fill="#fff" stroke="none"/>', wink: '<path d="M-7 7Q0 12 9 4"/>' };
const FRIENDS = `<svg class="wpals" viewBox="0 0 520 430" aria-hidden="true"><g class="ties">${TIES.map(([a, b], i) => { const [x, y] = PALS[a], [u, v] = PALS[b], mx = (x + u) / 2 + (v - y) * .09, my = (y + v) / 2 + (u - x) * .09; return `<path pathLength="1" style="--i:${i}" d="M${x} ${y}Q${mx.toFixed(1)} ${my.toFixed(1)} ${u} ${v}"/>`; }).join('')}</g>${PALS.map(([x, y, a, l, t, m], i) => `<g transform="translate(${x} ${y}) rotate(${t})"><g class="pal" style="--i:${i}"><path d="M-32 0-62-22-54-7-64 0-54 7-62 22ZM32 0 62-22 54-7 64 0 54 7 62 22Z" fill="${l}"/><rect x="-40" y="-28" width="80" height="56" rx="22" fill="${a}"/><path d="M-27-17Q-20-21-10-21" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".45"/><circle cx="-11" cy="-5" r="4" fill="#fff"/>${m === 'wink' ? '<path d="M7-5H16" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>' : '<circle cx="11" cy="-5" r="4" fill="#fff"/>'}<g fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round">${MOUTH[m]}</g></g></g>`).join('')}</svg>`;

// the new desk: every thing lands on it one after the other
const item = (i, x, y, html, cls = '') => `<g transform="translate(${x} ${y})"><g class="dk-i ${cls}" style="--i:${i}">${html}</g></g>`;
const DESK = `<svg class="wdesk" viewBox="8 78 546 346" aria-hidden="true">
${item(0, 0, 300, '<path d="M66 16H92L84 118H70ZM468 16H494L490 118H476Z" fill="#8F2E05"/><rect x="20" y="0" width="520" height="20" rx="8" fill="#FF6500"/><rect x="20" y="0" width="520" height="7" rx="3.500" fill="#FF9A4D"/>')}
${item(1, 170, 96, '<rect x="92" y="168" width="36" height="28" fill="#0C0A09"/><rect x="62" y="192" width="96" height="12" rx="6" fill="#1D1916"/><rect width="220" height="172" rx="14" fill="#0C0A09"/><rect x="9" y="9" width="202" height="144" rx="7" fill="#FFF"/><rect x="9" y="9" width="24" height="144" rx="7" fill="#E7E9F5"/><g fill="#0C0A09"><circle cx="21" cy="26" r="4"/><rect x="17" y="40" width="8" height="8" rx="2"/><path d="M21 58l5 8h-10z"/><circle cx="21" cy="80" r="4" fill="#FF6500"/></g><circle cx="122" cy="82" r="44" fill="#FF6500"/><path d="M122 82 152 50A44 44 0 0 1 166 86Z" fill="#fff"/><path class="pen" pathLength="1" d="M56 128C84 60 128 154 190 40" fill="none" stroke="#1B4FD6" stroke-width="3.500"/><g fill="#fff" stroke="#1B4FD6" stroke-width="2.500"><rect x="51" y="123" width="10" height="10"/><rect x="185" y="35" width="10" height="10"/></g>')}
${item(2, 388, 210, '<path d="M8 0H122Q130 0 130 8V80H0V8Q0 0 8 0Z" fill="#C9CEDA"/><rect x="8" y="8" width="114" height="66" rx="4" fill="#E0468C"/><path d="M8 74V52Q34 30 58 50T122 40V74Z" fill="#FF8DBD"/><circle cx="96" cy="26" r="9" fill="#FFD166"/><path d="M-14 80H144L138 90H-8Z" fill="#AEB4C4"/>')}
${item(3, 30, 104, '<path class="glow" d="M66 52 8 196H142Z" fill="#FFE79A" opacity=".42"/><path d="M28 190V96L70 40" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><rect x="2" y="184" width="54" height="12" rx="6" fill="#fff"/><path d="M48 52 78 18 104 58Z" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><circle cx="78" cy="58" r="10" fill="#FFD166"/>')}
${item(4, 106, 262, '<rect y="26" width="62" height="12" rx="4" fill="#0C0A09" transform="rotate(-8 31 32)"/><path d="M46 20 72-12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>')}
${item(5, 292, 262, '<path d="M12 36V20A24 24 0 0 1 60 20V36" fill="none" stroke="#B91528" stroke-width="8" stroke-linecap="round"/><rect x="2" y="16" width="19" height="22" rx="8" fill="#FF7C82"/><rect x="51" y="16" width="19" height="22" rx="8" fill="#FF7C82"/>', 'cans')}
${item(6, 520, 236, '<path d="M-8 34C-26 18-22-2-14-10 0 4 0 20-4 34ZM-2 34C-6 8 6-8 14-14 24 6 16 24 4 34Z" fill="#2FA36B"/><path d="M-22 32H18L13 64H-17Z" fill="#fff"/>', 'plant')}
</svg>`;

export function wrapped({ days, others, zheynar }) {
  const pool = (k, cls = '', st = '') => `<img src="assets/pool/${k}-s.avif" data-alt="assets/pool/${k}.webp" alt="" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}${st ? ` style="${st}"` : ''}>`;
  const big = (p, alt, w, h, cls = '') => `<img src="images/${p}-800.webp" srcset="images/${p}-480.webp 480w, images/${p}-800.webp 800w" sizes="(max-width: 760px) 60vw, 380px" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}>`;
  const FACES = [
    ['orange', 'january', `<div class="wx"><p class="wk">13 January</p><h2 class="wq">“I want to do more good work.”</h2><p class="ws">Me, on X.</p></div>`],
    ['pink', 'clients', `<div class="wx"><p class="wn"><b data-to="30">30</b>+</p><h2 class="wt">clients this year.</h2></div>
<ul class="wfan">${[['fresh-cookie-lab-ads', '07', 'Fresh Cookie Lab', 1440, 1800], ['platter-bistro', '18', 'Platter Bistro', 1440, 1920], ['shoplamy', '03', 'Shoplamy', 1400, 1867], ['stemma-events', '03', 'Stemma Events', 1500, 1975]].map(([s, k, n, w, h], i) => `<li style="--i:${i}"><a href="work/${s}.html" aria-label="${n}, see the project">${big(`${s}/${k}`, '', w, h)}</a></li>`).join('')}</ul>`],
    ['teal', 'returning', `<div class="wx"><p class="wk">Returning clients</p><h2 class="wt xl">They came back for more.</h2></div><ul class="wcards three"><li style="--c:#FD5470;--i:0"><span><img src="assets/fcl-logo.webp" alt="" loading="lazy" decoding="async"></span><b>Fresh Cookie Lab</b></li><li class="duo" style="--i:1"><div><span>${big('extras/monaco-bad-decisions', '', 1500, 2594)}</span><span>${big('extras/monaco-black-card', '', 1500, 2409)}</span></div><b>Monaco Nightlife</b></li></ul>`],
    ['red', 'closely', `<div class="wx"><h2 class="wt xl">Brands I worked closely with.</h2></div><ul class="wcards tall"><li style="--i:0"><span>${big('extras/zheynar-ticket', '', ...zheynar)}</span><b>Zheynar</b></li><li style="--i:1"><span>${big('platter-bistro/10', '', 1440, 1800)}</span><b>Platter Bistro</b></li></ul>`],
    ['purple', 'projects', `<div class="wpile" aria-hidden="true">${others.map((k, i) => pool(k, '', `--i:${i}`)).join('')}</div><div class="wx mid"><p class="wk">Projects?</p><h2 class="wt xl"><span class="wroll" aria-hidden="true"></span><span class="wsay">can’t even say.</span></h2><p class="ws">But <a href="work.html">12 of them live here</a>.</p></div>`],
    ['blue', 'days', `<div class="wx"><p class="wn"><b data-to="100">100</b></p><h2 class="wt">days of learning to draw with vectors.</h2></div><div class="wgrid" aria-hidden="true">${days.map((k, i) => pool(k, '', `--i:${i}`)).join('')}</div>`],
    ['green', 'growth', `<div class="wx"><h2 class="wt xl">From this<br>to this.</h2></div><div class="wtwo"><figure>${big('100-days-of-illustration/21', 'An early portrait with flat shapes and no face', 754, 1046)}<figcaption>Early days</figcaption></figure><figure>${big('100-days-of-illustration/cover', 'A soldier with a glowing sword in front of a giant 100', 1400, 1400)}<figcaption>Day 100</figcaption></figure></div>`],
    ['sky', 'sold', `<div class="wx"><h2 class="wt xl">I sold a copy of my art.</h2></div><div class="wvan">${big('100-days-of-illustration/52', 'A yellow van with bags on its roof', 1500, 1875)}<b class="wsold">Sold</b></div>`],
    ['plum', 'views', `<div class="wx"><p class="wn"><b data-to="197">197</b>K</p><h2 class="wt">views on one X post.</h2><p class="ws">6.1K likes. The caption was <a href="${LINKS.post}" target="_blank" rel="noopener">“too cool, huss huss.”</a></p></div><div class="wpost"><i>${big('extras/retrograde', 'Retrograde poster, from the post', 1440, 1920)}</i><i>${big('extras/razkals', 'Razkals poster, from the post', 1440, 1920)}</i><i>${big('naija-nostalgia/cover', 'The generator poster from the post: i better pass my nebo', 1440, 1920)}</i></div>`],
    ['lime', 'followers', `<div class="wx"><p class="wn"><b data-to="4676">4,676</b></p><h2 class="wt">followers.</h2></div><ul class="wbars">${[['X', 3355], ['TikTok', 1155], ['Instagram', 166]].map(([n, v], i) => `<li style="--v:${(v / 3355).toFixed(3)};--i:${i}"><i></i><span>${n}</span><b>${v.toLocaleString('en')}</b></li>`).join('')}</ul>`],
    ['magenta', 'people', `<div class="wx"><h2 class="wt say">I met crazy designers and worked with some of them, I made lasting connections.</h2></div>${FRIENDS}`],
    ['navy', 'desk', `<div class="wx"><h2 class="wt xl">I upgraded my workspace.</h2><p class="ws">And got new gadgets.</p></div>${DESK}`],
    ['liquorice', 'home', `<div class="wx"><h2 class="wt xl">Then I gave it all a home.</h2><p class="ws"><a href="index.html">orangetechwoman.com</a></p></div><a class="wsite" href="index.html" aria-label="Go to the Home page"><img src="assets/wrapped/home.webp" width="1100" height="688" alt="The Home page, with a ball made of designs" loading="lazy" decoding="async"></a>`],
    ['orange', 'december', `<div class="wx"><p class="wk">31 December</p><h2 class="wq xl">“omo i did.”</h2><div class="wbtns"><button type="button" class="wb solid" data-share>Share</button><a class="wb" href="contact.html">Work with me in 2027</a></div></div>
<dl class="wsum">${[['30+', 'clients'], ['Can’t say', 'projects'], ['100', 'days of vectors'], ['197K', 'views on X'], ['4,676', 'followers'], ['1', 'copy sold']].map(([a, b], i) => `<div style="--i:${i}"><dt>${b}</dt><dd>${a}</dd></div>`).join('')}</dl>`],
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
