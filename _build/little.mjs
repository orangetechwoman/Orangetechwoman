// Two small case studies. Very little text: a moving cover, then the pictures. Styles and movement: assets/little.css
// The covers are her own illustrations cut into layers (assets/zaza, assets/ghana). They play on the Work page and at the top of each case study.
const lazy = (root) => (root ? '' : ' loading="lazy"'); // on the Work page they are further down
const layer = (root, d, n, [x, y, w], c = '') => `<img class="${c}" src="${root}assets/${d}/${n}.webp" alt=""${lazy(root)} style="left:${x}%;top:${y}%;width:${w}%" decoding="async" draggable="false">`;
const Z = { base: [0, 0, 100], hl: [.148, 28.162, 54.76], hr: [57.638, 38.842, 42.214], red: [37.196, 61.277, 9.52], green: [49.225, 60.143, 9.52], pink: [56.162, 64.439, 10.775], front: [33.432, 69.69, 30.701] };
export const zazaScene = (root) => { const L = (n, c) => layer(root, 'zaza', n, Z[n], c); return `<div class="zz" role="img" aria-label="Two hands reach into a red bowl and take lollipops, one after the other"><i>${L('base')}</i><i class="z-l">${L('hl')}</i><i class="z-r">${L('hr')}</i><i>${L('green', 'z-g')}</i><i class="z-l p">${L('red', 'z-pop')}</i><i class="z-r p">${L('pink', 'z-pop b')}</i><i>${L('front')}</i></div>`; };
const G = { flag: [54.32, 53.455, 34.88], legB: [29.92, 66.848, 22.88], legA: [50.88, 66.848, 19.52], body: [33.92, 33.333, 32.24], bag: [19.68, 55.818, 30.96], hand: [33.92, 59.697, 4.56] };
export const ghanaScene = (root) => { const L = (n) => `<i class="g-${n}">${layer(root, 'ghana', n, G[n])}</i>`; return `<div class="gh" role="img" aria-label="Ghana Must Goal poster: a Ghana player walks with a flag and a big checked bag that holds the World Cup"><img class="g-po" src="${root}assets/ghana/poster.webp" srcset="${root}assets/ghana/poster-560.webp 560w, ${root}assets/ghana/poster.webp 1000w" sizes="${root ? '(max-width: 700px) 92vw, 520px' : '(max-width: 1000px) 46vw, 300px'}" alt=""${lazy(root)} decoding="async" draggable="false"><b class="g-gr" aria-hidden="true"></b><b class="g-sd" aria-hidden="true"></b><div class="g-man">${['flag', 'legB', 'legA', 'body', 'bag', 'hand'].map(L).join('')}</div></div>`; };
// Verse: her gift card post, taken apart (assets/verse). A strip of gift cards gets pulled into the phone, cash comes out of the other end, and coins, tiles and paper planes hop out from behind it. script.js plays it only while it is on screen (.pop)
// name, where it lands on the post (left, top, width in %), tilt, delay, which way it faces
const V = [['amazon', 2, 33, 17, -8, 0], ['coin', 13, 55, 18, 10, .16], ['plane', 82, 23, 25, 6, .3], ['plane', -11, 45, 19, -16, .5, 1], ['xbox', 91, 57, 15, 12, .4], ['eth', 55, -5, 16, -10, .62]];
export const verseScene = (root) => { const L = (n, at, c = '') => layer(root, 'verse', n, at, c); return `<div class="vc pop" role="img" aria-label="A strip of gift cards goes into a phone and naira notes come out"><b class="vc-g a"></b><b class="vc-g"></b><div class="vc-card">${L('base', [0, 0, 100])}<i class="vc-strip">${L('strip', [0, 2.19, 46.2])}</i><i class="vc-cash">${L('cash', [65.27, 59.25, 30.67])}</i>${V.map(([n, x, y, w, r, d, f]) => `<i class="vc-bit" style="left:${x}%;top:${y}%;width:${w}%;--x:${((54 - x - w / 2) * .82).toFixed(1)}cqw;--y:${((46 - y) * 1.025 - w * .41).toFixed(1)}cqw;--r:${r}deg;--d:${d}s"><img src="${root}assets/verse/${n}.webp" alt=""${lazy(root)} decoding="async" draggable="false"${f ? ' style="transform:scaleX(-1)"' : ''}></i>`).join('')}<i class="vc-hand">${L('hand', [28.2, 21.55, 71.8])}</i></div></div>`; };
export const scenes = { zaza: zazaScene, ghana: ghanaScene, verse: verseScene };

// the wall at the bottom of the Verse page: a name tile stays still, the others push to a new design, each one in its own time (verse.js). One line per tile: name, where the next one comes from, its designs, when it changes in a 14 second loop, how long a change takes. Same plan as the video (film_verse.py, kept outside the site)
const WALL = [
  ['a', 'down', '37 08 18 16 04', '1.75 5.28 7.29 10.27 12.19', .8],
  ['f', 'left', '40 38 30 39', '1.53 4.21 7.94 11.87', 1.25],
  ['d', 'up', '27 36 24 34 14 17', '1.21 3.80 5.90 8.21 10.98 13.00', .65],
  ['b', 'right', 'cover 25 29 32', '2.10 4.55 8.61 12.50', 1.15],
  ['c', 'up', '35 31 19 07', '1.89 5.37 8.53 12.72', 1],
  ['e', 'down', '01 02 26 23 21 03', '0.54 3.42 6.00 8.43 9.85 11.69', .9],
  ['g', 'left', '22 28 10 33 20 12', '0.64 2.97 4.83 6.96 9.60 11.59', .75],
];
const words = (t, l) => `<div class="lp-say"><h2 class="display">${t}</h2><p>${l}</p></div>`;
export const little = {
  zaza: ({ pic, root, cmp }) => {
    const bit = (n, s) => `<img class="lp-bit" src="${root}assets/zaza/${n}.webp" alt="" style="${s}" loading="lazy" decoding="async">`;
    const phone = (k, c) => `<div class="lp-phone ${c}">${pic(k, { sizes: '(max-width: 700px) 44vw, 300px' })}</div>`;
    return `<section class="wrap lp-two">${pic('02', { sizes: '(max-width: 700px) 92vw, 560px' })}${words('This is Zaza.', 'Her lollipop is bigger than her head. She has checked.')}</section>
${cmp}
<section class="wrap"><div class="lp-app">${bit('lemon', '--x:4%;--y:12%;--s:92px;--d:0s')}${bit('berry', '--x:88%;--y:16%;--s:84px;--d:-2s')}${bit('red', '--x:7%;--y:74%;--s:74px;--d:-3s')}${bit('green', '--x:90%;--y:66%;--s:74px;--d:-1s')}${bit('pink', '--x:46%;--y:88%;--s:70px;--d:-4s')}
${words('Then they moved into an app.', 'Zaza says hello. Mofe helps with the sign up page, mostly for the sweets.')}<div class="lp-phones">${phone('03', 'a')}${phone('04', 'b')}</div></div></section>
<section class="wrap lp-posts">${words('And onto your feed.', 'Same two, bigger sweets.')}<div class="lp-pair">${pic('05', { sizes: '(max-width: 700px) 92vw, 600px' })}${pic('06', { sizes: '(max-width: 700px) 92vw, 600px' })}</div></section>`;
  },
  fifa: ({ pic }) => `<section class="wrap lp-two">${words('Ghana must go? Oh, goal!', 'One bag, one star player, one flag.')}${pic('01', { sizes: '(max-width: 700px) 92vw, 600px' })}</section>
<section class="wrap lp-three">${['02', '03', '04'].map((k) => pic(k, { sizes: '(max-width: 700px) 74vw, 420px' })).join('')}</section>
<section class="wrap lp-two">${pic('05', { sizes: '(max-width: 700px) 92vw, 600px' })}${words('Messi and Lamine.', 'The final. Argentina vs Spain, and only one chair.')}</section>`,
  verse: ({ pic, root, ar, arrow, logo }) => {
    const art = (n, c = '') => `<img class="${c}" src="${root}assets/verse/${n}.webp" alt="" loading="lazy" decoding="async" draggable="false">`;
    const nav = (n) => `<span class="vs-nav"><button type="button" data-go="-1" aria-label="${n}, back">${arrow}</button><button type="button" data-go="1" aria-label="${n}, next">${arrow}</button></span>`;
    const row = (ks, n) => `<div class="vs-row" data-row tabindex="0" role="group" aria-label="${n}">${ks.map((k) => `<div style="--g:${ar(k)}">${pic(k, { sizes: '(max-width: 700px) 62vw, 380px' })}</div>`).join('')}</div>`;
    const steps = [['12', 'Start here'], ['13', 'Get the app'], ['14', 'Pick a card'], ['15', 'Enter the amount'], ['16', 'Upload the card'], ['17', 'Voila']];
    const days = [['Mondays', ['24', '25', '22', '21', '23', '26']], ['Wednesdays', ['cover', '29', '27', '28', '30']], ['Fridays', ['35', '32', '34', '36', '33', '37', '31']], ['Big days', ['38', '39', '40']]];
    const six = [['coin', 'Crypto'], ['xbox', 'Gift cards'], ['bulb', 'Electricity'], ['tv', 'Cable TV'], ['call', 'Airtime'], ['wifi', 'Data']];
    return `<section class="wrap"><div class="vs-live">${words('We are live.', 'Three posts to open the doors. Hello, here is what it does, go and get it.')}<div class="vs-fan">${['02', '01', '03'].map((k) => pic(k, { sizes: '(max-width: 700px) 60vw, 440px' })).join('')}</div></div></section>
<section class="wrap lp-two vs-bvn">${words('“Make I no enter one chance.”', 'People worry about sharing their BVN, so the first slide says it for them. The next three answer.')}<div class="vs-deckbox"><div class="vs-deck" data-deck>${['04', '05', '06', '07'].map((k) => pic(k, { sizes: '(max-width: 700px) 78vw, 460px' })).join('')}</div><button type="button" class="vs-next">Next slide ${arrow}</button></div></section>
<section class="wrap vs-set"><div class="vs-top">${words('Money in a drawer.', 'A carousel about the gift cards people forget they own.')}${nav('Gift card carousel')}</div>${row(['08', '09', '10', '11'], 'Gift card carousel')}</section>
<section class="wrap"><div class="vs-how" data-how><div class="vs-tell">${words('No manual.', 'Six slides that teach one thing: how to trade a gift card.')}<ol>${steps.map(([, t], n) => `<li><button type="button"${n ? '' : ' aria-current="step"'}><i>${n || ''}</i>${t}</button></li>`).join('')}</ol></div><div class="vs-story"><p class="vs-bars" aria-hidden="true">${steps.map(() => '<i></i>').join('')}</p>${steps.map(([k], n) => `<div class="vs-s${n ? '' : ' on'}"${n ? ' inert' : ''}>${pic(k, { sizes: '(max-width: 700px) 84vw, 460px' })}</div>`).join('')}</div></div></section>
<section class="wrap vs-six"><div class="vs-pull pop" role="img" aria-label="Six small apps get pulled into one Verse app">${six.map(([n, t], i) => `<i class="vs-app" style="--n:${i}">${art(n)}<b>${t}</b></i>`).join('')}<i class="vs-one">${art('mark')}</i></div>${words('Six apps? One Verse.', 'Everything you would open six apps for, pulled into one.')}</section>
<section class="wrap lp-three">${['18', '19', '20'].map((k) => pic(k, { sizes: '(max-width: 700px) 74vw, 420px' })).join('')}</section>
<section class="wrap vs-days">${words('Something for every day.', 'The everyday posts: a good morning, a nudge, a word search.')}${days.map(([t, ks]) => `<div class="vs-day"><div class="vs-top"><h3 class="display">${t}</h3>${nav(t)}</div>${row(ks, t)}</div>`).join('')}</section>
<section class="wrap"><div class="vs-wall" data-wall role="img" aria-label="The Verse designs on a wall, changing places one after the other">${WALL.map(([n, d, ks, at, dur]) => `<div class="vw vw-${n}" data-from="${d}" data-set="${ks}" data-at="${at}" data-dur="${dur}"><div><img src="${root}images/verse/${ks.split(' ')[0]}-${n === 'b' ? 800 : 480}.webp" alt="" loading="lazy" decoding="async" draggable="false"></div></div>`).join('')}<div class="vw vw-n"><svg viewBox="0 0 174 44" aria-hidden="true"><g class="vw-m"><path fill="#DF4E17" d="${logo.mark}"/></g><path fill="#fff" d="${logo.word}"/></svg><p>Designs for<br>The Verse App, <span>2026</span></p></div></div></section>`;
  },
};
