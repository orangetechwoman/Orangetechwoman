// Every case study keeps the site's theme and adds its own personality: section names, frames and swatches (assets/extras.css, .w-<key>) and one full-width moment.
const T = (peel, pins, juice, colours, pips, stuck, cmp) => ({ 'The peel': peel, 'Under the peel': pins, 'The juice': juice, 'Colour, squeezed': colours, 'The pips': pips, 'What stuck': stuck, ...(cmp ? { 'Before / after': cmp } : {}) });
const letters = (t) => [...t].map((c, i) => `<i style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join('');
const roll = (html) => `<div class="roll" aria-hidden="true"><div>${html.repeat(4)}</div><div>${html.repeat(4)}</div></div>`;
const band = (key, html, attrs = '') => `<section class="wband b-${key}"${attrs}>${html}</section>`;

// 100 Days: the Figma canvas where it all happened
const canvas = `<p class="bd-word"><span>shapes</span><i></i><i></i><i></i><i></i><b>Day 1</b></p>
<svg class="bd-pen" viewBox="0 0 1200 260" aria-hidden="true"><path class="ln2" d="M40 190C190 -30 330 -10 470 130S760 290 900 110S1090 20 1160 70"/><path d="M40 190L150 28M360 20L470 130L580 240M790 250L900 110L985 8" stroke-width="1.500"/><g><rect x="33" y="183" width="14" height="14"/><rect x="463" y="123" width="14" height="14"/><rect x="893" y="103" width="14" height="14"/><rect x="1153" y="63" width="14" height="14"/><circle cx="150" cy="28" r="6"/><circle cx="360" cy="20" r="6"/><circle cx="580" cy="240" r="6"/><circle cx="790" cy="250" r="6"/><circle cx="985" cy="8" r="6"/></g></svg>
<p class="bd-word two"><span>people</span><i></i><i></i><i></i><i></i><b>Day 100</b></p>
<span class="bd-cur" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 2l16 8-7 2-3 8Z"/></svg><b>orange</b></span><span class="bd-cur pen" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 2l16 8-7 2-3 8Z"/></svg><b>the Pen Tool, being difficult</b></span>`;

export default {
  '100-days-of-illustration': { key: 'days', tags: T('Day 1', 'Layers', 'Selected frames', 'Colour styles', 'Zoom to 400%', 'Day 101'), shades: 'Five I kept going back to', band: band('days', canvas) },
  'platter-bistro': {
    key: 'platter', tags: T('The order', 'Extra! Extra!', 'Chef’s specials', 'The spice rack', 'Toppings', 'The bill'), shades: 'Five plates, no leftovers',
    band: band('platter', `<div class="bp-sign"><span class="display">Look. Drool. Order.</span></div><p>In that order. Every single time.</p><svg class="bp-ring a" viewBox="0 0 100 60" aria-hidden="true"><ellipse cx="50" cy="30" rx="44" ry="22"/><ellipse cx="50" cy="30" rx="34" ry="14"/></svg><svg class="bp-ring b" viewBox="0 0 100 60" aria-hidden="true"><ellipse cx="50" cy="30" rx="44" ry="22"/><ellipse cx="50" cy="30" rx="34" ry="14"/></svg>`),
  },
  shoplamy: { key: 'y2k', tags: T('readme.txt', 'zoom.exe', 'my_pictures', 'paint.exe', 'easter_eggs', 'save_as', 'undo_redo'), shades: 'Pick a jelly', band: band('y2k', `<p class="sr">The big sale, 40% off</p>${roll('<span>the <em>BIG</em> sale</span><b>40% off!</b>')}`) },
  'fresh-cookie-lab-packaging': {
    key: 'pack', tags: T('Open me', 'Lay it flat', 'What’s inside', 'Flavours', 'The small print', 'Directions for use'), shades: 'One label at a time',
    band: band('pack', '<svg class="bk-rib" viewBox="0 0 1400 420" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 90C180 -40 260 220 470 150S760 -30 900 110S1220 330 1420 160M-20 400C160 330 330 440 560 388S980 350 1130 392S1330 430 1420 372"/></svg><p class="bk-flip">You’re Worth The Effort</p><p class="bk-why">Upside down on the sheet. The right way up once you fold it.</p>', ' data-in'),
  },
  'naija-nostalgia': {
    key: 'nebo', tags: T('Once upon a blackout', 'Listen well', 'Three things it said', 'Faded colours', 'Gist', 'After the noise'), shades: 'Four colours and one blown bulb',
    band: band('nebo', '<p class="bn-a">NEPA has taken the light.</p><p class="bn-b">UP NEPA!!!</p><button type="button" class="bn-sw" aria-pressed="false" aria-label="Light switch"><i></i></button><p class="bn-c"><span>Try the switch.</span><span>Everybody clap.</span></p><svg class="bn-bulb" viewBox="0 0 80 150" aria-hidden="true"><path d="M40 0v52" stroke="currentColor" stroke-width="3"/><path d="M30 50h20v16H30Z" fill="currentColor"/><path class="gl" d="M30 66C30 80 14 86 14 106a26 26 0 0 0 52 0C66 86 50 80 50 66Z"/><path d="M32 108l5-14 6 14 5-14" fill="none" stroke="currentColor" stroke-width="2"/></svg>'),
  },
  afrika: { key: 'afrika', tags: T('Call', 'Close listening', 'The setlist', 'Costume', 'Whispers', 'Response'), shades: 'Drums, tuned by colour', band: band('afrika', `<p class="sr">Out loud</p><p class="ba-a" aria-hidden="true">${letters('OUT')}</p><p class="ba-a" aria-hidden="true">${letters('LOUD')}</p>`) },
  'fresh-cookie-lab-ads': { key: 'fcl', tags: T('Say hello to…', 'Swipe', 'The feed', 'Gummies', 'Screenshot this', 'Saved'), shades: 'Chew on these', band: band('fcl', `<p class="sr">You deserve good things</p>${roll('<span>You <em>deserve</em> good things</span><svg viewBox="0 0 120 60"><path d="M6 44 48 14 38 44 82 12 74 40 114 22"/></svg>')}`) },
};
