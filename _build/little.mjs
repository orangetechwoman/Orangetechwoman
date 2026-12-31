// Two small case studies. Very little text: a moving cover, then the pictures. Styles and movement: assets/little.css
// The covers are her own illustrations cut into layers (assets/zaza, assets/ghana). They play on the Work page and at the top of each case study.
const lazy = (root) => (root ? '' : ' loading="lazy"'); // on the Work page they are further down
const layer = (root, d, n, [x, y, w], c = '') => `<img class="${c}" src="${root}assets/${d}/${n}.webp" alt=""${lazy(root)} style="left:${x}%;top:${y}%;width:${w}%" decoding="async" draggable="false">`;
const Z = { base: [0, 0, 100], hl: [.148, 28.162, 54.76], hr: [57.638, 38.842, 42.214], red: [37.196, 61.277, 9.52], green: [49.225, 60.143, 9.52], pink: [56.162, 64.439, 10.775], front: [33.432, 69.69, 30.701] };
export const zazaScene = (root) => { const L = (n, c) => layer(root, 'zaza', n, Z[n], c); return `<div class="zz" role="img" aria-label="Two hands reach into a red bowl and take lollipops, one after the other"><i>${L('base')}</i><i class="z-l">${L('hl')}</i><i class="z-r">${L('hr')}</i><i>${L('green', 'z-g')}</i><i class="z-l p">${L('red', 'z-pop')}</i><i class="z-r p">${L('pink', 'z-pop b')}</i><i>${L('front')}</i></div>`; };
const G = { flag: [54.32, 53.455, 34.88], legB: [29.92, 66.848, 22.88], legA: [50.88, 66.848, 19.52], body: [33.92, 33.333, 32.24], bag: [19.68, 55.818, 30.96], hand: [33.92, 59.697, 4.56] };
export const ghanaScene = (root) => { const L = (n) => `<i class="g-${n}">${layer(root, 'ghana', n, G[n])}</i>`; return `<div class="gh" role="img" aria-label="Ghana Must Goal poster: a Ghana player walks with a flag and a big checked bag that holds the World Cup"><img class="g-po" src="${root}assets/ghana/poster.webp" srcset="${root}assets/ghana/poster-560.webp 560w, ${root}assets/ghana/poster.webp 1000w" sizes="${root ? '(max-width: 700px) 92vw, 520px' : '(max-width: 1000px) 46vw, 300px'}" alt=""${lazy(root)} decoding="async" draggable="false"><b class="g-gr" aria-hidden="true"></b><b class="g-sd" aria-hidden="true"></b><div class="g-man">${['flag', 'legB', 'legA', 'body', 'bag', 'hand'].map(L).join('')}</div></div>`; };
export const scenes = { zaza: zazaScene, ghana: ghanaScene };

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
};
