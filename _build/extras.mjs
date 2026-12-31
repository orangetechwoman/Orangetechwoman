// The piece beside "The peel" on each case study. Platter keeps its receipt (stories.mjs, slip); every other project gets its own idea.
// Styles: assets/extras.css. What they do when touched: assets/extras.js.
const DAYS = {
  1: [null, 'Cubes and spheres', 'And a Pen Tool that clearly didn’t like me.'],
  48: ['07', 'Heart sunglasses', 'One pair, orange wall.'], 51: ['06', 'Big boots', 'Thigh-high, on red.'], 62: ['03', 'MOVING', 'In very big trousers.'],
  65: ['01', 'At the ATM', 'With a shoulder massage.'], 67: ['02', '“up.”', 'One green building, one word.'], 88: ['09', 'Ramadan Mubarak', 'The quiet one.'],
  93: ['11', 'One big building', 'To see what 93 days had done.'], 94: ['08', 'GBAM!!!', 'There goes the makeup.'], 100: ['cover', 'The finish line', 'A soldier with a glowing sword.'],
};
const CUBE = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M18 34 50 16 82 34 50 52ZM18 34V70L50 88V52M82 34V70L50 88" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linejoin="round"/><g fill="#fff" stroke="#5480F5" stroke-width="2">' + [[18, 34], [50, 16], [82, 34], [50, 52], [18, 70], [50, 88], [82, 70]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6"/>`).join('') + '</g></svg>';

const days = ({ root, esc }) => {
  const src = (k) => `${root}images/100-days-of-illustration/${k}-480.webp`, last = DAYS[100];
  return `<div class="xt x-days"><p class="xd-top"><b>100 days</b><span>80+ finished pieces.<br>0 days I felt ready.</span></p>
<div class="xd-grid">${Array.from({ length: 100 }, (_, i) => { const n = i + 1, d = DAYS[n]; return d ? `<button type="button" data-n="${n}" data-src="${d[0] ? src(d[0]) : ''}" data-t="${esc(d[1])}" data-l="${esc(d[2])}" aria-pressed="${n === 100}" aria-label="Day ${n}">${n}</button>` : `<i style="--k:${n}"></i>`; }).join('')}</div>
<div class="xd-card" aria-live="polite"><div class="xd-pic"><img src="${src(last[0])}" alt="" loading="lazy">${CUBE}</div><p><span>Day <b class="xd-n">100</b></span><strong>${last[1]}</strong><em>${last[2]}</em></p></div></div>`;
};

const ICON = {
  ads: '<rect x="14" y="6" width="26" height="36" fill="#49C6F1" stroke="#111" stroke-width="2"/><rect x="8" y="12" width="26" height="36" fill="#fff" stroke="#111" stroke-width="2"/><path d="M12 18h18v12H12z" fill="#FD5DD5"/><path d="M12 35h18M12 40h12" stroke="#111" stroke-width="2"/>',
  off: '<path d="m27 3 5 6 8-3 1 8 8 2-3 8 6 5-6 5 2 8-8 1-2 8-8-3-5 6-5-6-8 2-1-8-8-2 3-7-6-5 6-6-2-8 8-1 2-8 8 3Z" fill="#EEEE79" stroke="#111" stroke-width="2"/><text x="26" y="32" text-anchor="middle" font-family="Verdana, sans-serif" font-weight="700" font-size="13">40%</text>',
  cal: '<rect x="7" y="10" width="38" height="36" rx="3" fill="#fff" stroke="#111" stroke-width="2"/><path d="M7 13a3 3 0 0 1 3-3h32a3 3 0 0 1 3 3v7H7Z" fill="#FD5DD5" stroke="#111" stroke-width="2"/><text x="26" y="38" text-anchor="middle" font-family="Verdana, sans-serif" font-weight="700" font-size="11">10-13</text>',
  disco: '<path d="M26 0v9" stroke="#111" stroke-width="2"/><circle cx="26" cy="28" r="19" fill="url(#ch)" stroke="#111" stroke-width="2"/><path d="M8 22h36M7 30h38M10 37h32M12 15h28M26 9c-9 8-9 30 0 38M26 9c9 8 9 30 0 38M26 9v38" fill="none" stroke="#111" stroke-width="1" opacity=".55"/><path d="M14 16h6v6h-6zM33 31h6v6h-6zM22 23h5v6h-5z" fill="#fff"/>',
  denim: '<ellipse cx="26" cy="28" rx="22" ry="16" fill="#2F6C93" stroke="#111" stroke-width="2"/><ellipse cx="26" cy="28" rx="18" ry="12" fill="none" stroke="#fff" stroke-width="1.600" stroke-dasharray="3 3"/><text x="26" y="32" text-anchor="middle" font-family="Verdana, sans-serif" font-weight="700" font-size="9" fill="#fff">DEC</text>',
  cur: '<path d="M10 4v36l9-8 6 14 7-3-6-14h12Z" fill="url(#ch)" stroke="#111" stroke-width="2" stroke-linejoin="round"/>',
};
const y2k = () => `<div class="xt x-y2k"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><linearGradient id="ch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#9aa6b8"/><stop offset=".5" stop-color="#f7faff"/><stop offset=".75" stop-color="#6f7c90"/><stop offset="1" stop-color="#e8eef7"/></linearGradient></svg>
<div class="y-win y-main"><p class="y-bar"><b>the_big_sale.exe</b><span aria-hidden="true"><i>_</i><i>□</i><i>×</i></span></p><div class="y-body">
<p class="y-big">Make it <em>Y2K</em></p>
<ul>${[['ads', '4 ads'], ['off', '40% off'], ['cal', '10th to 13th'], ['disco', '1 disco ball'], ['denim', '1 denim patch'], ['cur', '2 cursors']].map(([k, t]) => `<li><svg viewBox="0 0 52 52" aria-hidden="true">${ICON[k]}</svg>${t}</li>`).join('')}</ul>
<p class="y-load">Removing good manners...</p><div class="y-prog"><i></i></div>
<div class="y-btns"><button type="button">OK</button><button type="button">Also OK</button></div></div></div><p class="y-foot"><span>Round 2 of 2</span><span>Good manners: 0</span></p></div>`;

const flower = '<svg class="xb-fl" viewBox="0 0 40 40" aria-hidden="true">' + [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="20" cy="10" rx="5" ry="9" transform="rotate(${a} 20 20)"/>`).join('') + '<circle cx="20" cy="20" r="4" fill="#FD4675"/></svg>';
const bottle = (c) => `<svg class="xb-bt" viewBox="0 0 60 100" aria-hidden="true"><rect x="12" y="2" width="36" height="20" rx="4" fill="#fff"/><path d="M18 6v12M24 6v12M30 6v12M36 6v12M42 6v12" stroke="#e7c9cf" stroke-width="1.500"/><path d="M14 22h32c8 4 10 9 10 16v50q0 10-10 10H14Q4 98 4 88V38c0-7 2-12 10-16Z" fill="${c}"/><rect x="4" y="44" width="52" height="34" fill="#fff" opacity=".85"/><path d="M12 54h26M12 62h34M12 69h18" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`;
const box = () => `<div class="xt x-box"><div class="xb-lid"><div>${flower}<p>Energy.<br>Balance.<br>Desire.<br>Rest.</p>${flower}</div></div>
<div class="xb-tray"><svg class="xb-rib" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 60C60 10 110 120 200 92S330 -10 410 70M-10 330C70 390 120 260 210 316S340 400 410 320"/></svg>
${[['4', 'bottles', '#B79AE8'], ['15', 'gummies in each', '#6FC49D'], ['10', 'wipes in every pack', '#FE79B2'], ['150', 'millilitres of feminine wash', '#FF9C7B']].map(([n, t, c]) => `<div class="xb-room">${bottle(c)}<p><b>${n}</b>${t}</p></div>`).join('')}</div>
<p class="xb-flap">Designed for <b>The Fresh Cookie Lab</b>, Port Harcourt</p></div>`;

// Naija Nostalgia: the lemon poster acts itself out. Petrol goes in, the keg moves back, the lid closes, the cord is pulled, the generator comes on (timing in assets/extras.js)
const SPK = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500H4Z" fill="currentColor"/><path class="on" d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/><path class="offx" d="m15.500 9.500 5 5m0-5-5 5" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/></svg>';
const lit = ({ root }) => { const g = (n, c = n) => `<img class="g-${c}" src="${root}assets/gen/${n}.webp" alt="" loading="lazy">`;
  return `<div class="xt x-gen" data-s="0" role="img" aria-label="Animated poster: petrol goes into the small generator, the lid closes and the generator comes on">${g('base')}<i class="g-sh"></i>${g('keg')}
<div class="g-m">${g('puff', 'puff')}${g('puff', 'puff b')}${g('puff', 'puff c')}${g('gen')}${g('lid')}</div>${g('stream')}${g('bolt0', 'bolt')}${g('bolt1', 'bolt b')}${g('bub1')}${g('bub2')}
<button type="button" class="snd-btn" aria-pressed="false" aria-label="Sound for the generator">${SPK}</button></div>`; };

const BEAT = [['Gangan', '10010010'], ['Sekere', '10111011'], ['Djembe', '00100101'], ['Ankle rattles', '01010101']];
const beat = () => `<div class="xt x-beat"><p class="xa-top"><span>Volume one<br>Sound</span><span>Volume two<br>Masquerade</span></p>
<p class="xa-mask" aria-hidden="true"><b>Egúngún</b><b>Eyo</b><b>Zangbeto</b></p>
<div class="xa-seq">${BEAT.map(([n, p], r) => `<div><span>${n}</span><div>${[...p].map((x, i) => `<button type="button" data-r="${r}" data-i="${i}" aria-pressed="${x === '1'}" aria-label="${n}, beat ${i + 1}"></button>`).join('')}</div></div>`).join('')}</div>
<div class="xa-foot"><button type="button" class="xa-play" aria-pressed="false">Make noise</button><p>10 posters, 2 volumes.<br>Tap the squares, change the beat.</p></div></div>`;

const SLIDES = [['15', 'ads in one pink house', '#F382AD'], ['4', 'products famous enough to get their own ad', '#EC7930'], ['40%', 'off, the biggest discount in the set', '#EE275F'], ['1,000', 'free wipes, waiting for a home', '#BE4A68'], ['₦38,500', 'and the shipping is on them', '#EC7930'], ['0', 'promo codes to remember', '#EE275F'], ['0', 'stars in the reviews. They gave flowers.', '#BE4A68']];
const story = () => `<div class="xt x-story"><div class="xs-phone"><div class="xs-bars">${SLIDES.map(() => '<i><b></b></i>').join('')}</div><p class="xs-who"><i>fc</i><b>Fresh Cookie Lab</b><span>now</span></p>
${SLIDES.map(([n, t, c], i) => `<div class="xs-s${i ? '' : ' on'}" style="--c:${c};--len:${n.length}"${i ? ' aria-hidden="true"' : ''}><svg viewBox="0 0 200 120" aria-hidden="true"><path d="M8 ${70 + (i % 3) * 8}l34-${26 + i * 3}-14 ${30 + i} 40-24M150 ${34 - i}l28-14-10 22 26-12"/></svg><p><b>${n}</b>${t}</p></div>`).join('')}
<button type="button" class="xs-prev" aria-label="Previous"></button><button type="button" class="xs-next" aria-label="Next"></button>
<div class="xs-foot"><button type="button" class="xs-cart">Add to cart</button><span class="xs-bag" aria-live="polite"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8ZM8.500 10V7a3.500 3.500 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg><b>0</b></span></div></div></div>`;

export default { '100-days-of-illustration': days, shoplamy: y2k, 'fresh-cookie-lab-packaging': box, 'naija-nostalgia': lit, afrika: beat, 'fresh-cookie-lab-ads': story };
