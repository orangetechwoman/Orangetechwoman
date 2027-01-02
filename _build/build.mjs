// Static site generator: node _build/build.mjs  (writes HTML next to this folder)
import { wrapped } from './wrapped.mjs';
import { createHash } from 'node:crypto';
import { busSvg } from './bus.mjs';
import { little, scenes } from './little.mjs';
import { extraDesigns } from './ball.mjs';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, projects, about } from './data.mjs';
import stories from './stories.mjs';
import extras from './extras.mjs';
import worlds from './worlds.mjs';
import { komaBook, pakoBook, stemmaBook } from './brandbooks.mjs';
import { daysBook } from './days.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');
const slugs = projects.map((p) => p.slug);
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

const ico = (d) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  plane: ico('<path d="M21.5 3 2.8 10.4c-.8.3-.8 1.4 0 1.7l6.6 2.5 2.5 6.6c.3.8 1.4.8 1.7 0L21.5 3Z"/><path d="m9.4 14.6 5.2-5.2"/>'),
  dl: ico('<path d="M12 3.5v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15"/>'),
  ext: ico('<path d="M7 17 17 7M8.5 7H17v8.5"/>'),
  mix: ico('<path d="M4 7h3.200c1.700 0 3.100.9 4 2.300l1.900 3.400c.9 1.400 2.300 2.300 4 2.300H20M4 17h3.200c1.300 0 2.400-.5 3.200-1.300M13.300 8.300c.9-.8 2-1.300 3.300-1.300H20M17 4l3 3-3 3M17 12l3 3-3 3"/>'),
  arrow: ico('<path d="M4.5 12h15M13.5 6l6 6-6 6"/>'),
  duo: ico('<circle cx="9" cy="8.4" r="3.3"/><path d="M2.8 19.4c.5-3.3 3.1-5.1 6.2-5.1s5.700 1.800 6.200 5.100M15.600 5.400a3.300 3.300 0 0 1 0 6M17.700 14.700c2 .7 3.200 2.300 3.500 4.700"/>'),
  user: ico('<circle cx="12" cy="8.2" r="3.6"/><path d="M4.8 20c.6-3.6 3.6-5.6 7.2-5.6s6.6 2 7.2 5.6"/>'),
};
const ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SUN = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const NAME = 'orangetechwoman'; // the name in page titles, search results and link previews

// An image slot. If images/<path>.* exists the picture goes straight into the HTML (light -800.webp first, full size for big sharp screens),
// so it never waits for script.js. If not, a labelled placeholder shows and script.js looks for the file.
const BLUR = JSON.parse(readFileSync(new URL('./blur.json', import.meta.url)));
const LOGO = JSON.parse(readFileSync(new URL('./logo.json', import.meta.url))); // Orange's logo: the orange with a slice missing + wordmark
const DIMS = JSON.parse(readFileSync(new URL('./dims.json', import.meta.url))); // real width and height of every picture
// CSS and JS: link the small fingerprinted copy (assets/m, made by min.mjs) while it is up to date, else the source file
const MIN = existsSync(new URL('./min.json', import.meta.url)) ? JSON.parse(readFileSync(new URL('./min.json', import.meta.url))).files : {}, stale = new Set();
const code = (f) => { const m = MIN[f], sha = m && createHash('sha256').update([f, ...m.kids].map((k) => readFileSync(join(OUT, 'assets', k), 'utf8')).join('\0')).digest('hex'); if (m && m.src === sha && existsSync(join(OUT, 'assets/m', m.out))) return `assets/m/${m.out}`; stale.add(f); return `assets/${f}`; };
// Fonts live on the site itself (assets/fonts, made by fonts.py), so nothing waits for another server. [family, weight, file, style, only these characters]
const FACE = { base: [['Onest', '300 800', 'onest'], ['DM Mono', '400', 'dm-mono']], anton: [['Anton', '400', 'anton']], days: [['Gochi Hand', '400', 'gochi-hand'], ['Montserrat', '400 700', 'montserrat']], koma: [['Ojuju', '200 800', 'ojuju'], ['Ojuju', '200 800', 'ojuju-naira', '', 'U+20A6']],
  pako: [['Fraunces', '300 600', 'fraunces'], ['Fraunces', '300 600', 'fraunces-italic', 'italic'], ['Space Mono', '400', 'space-mono'], ['Space Mono', '400', 'space-mono-naira', '', 'U+20A6']],
  stemma: [['Cormorant Infant', '400', 'cormorant-infant-400-normal'], ['Cormorant Infant', '500', 'cormorant-infant-500-normal'], ['Cormorant Infant', '400', 'cormorant-infant-400-italic', 'italic'], ['Manrope', '300 700', 'manrope'], ['Carattere', '400', 'carattere']] };
const LAT = 'U+20-7E,U+A0-FF,U+131,U+152-153,U+2013-2014,U+2018-201A,U+201C-201E,U+2020,U+2022,U+2026,U+2039-203A,U+20AC,U+2122,U+2190-2193,U+2212,U+2215';
const fontCss = (root, sets) => `<style>${sets.flatMap((k) => FACE[k]).map(([n, w, f, st, u]) => `@font-face{font-family:'${n}';font-weight:${w};font-style:${st || 'normal'};font-display:swap;src:url(${root}assets/fonts/${f}.woff2) format('woff2');unicode-range:${u || LAT}}`).join('')}</style>`;
const EXT = ['.jpg', '.webp', '.png', '.jpeg'];
const slot = (root, path, label, ar = '3/4', alt = '', first = false, sizes = '(max-width: 1000px) 46vw, 380px') => {
  const ext = EXT.find((e) => existsSync(join(OUT, 'images', path + e))), u = `${root}images/${path}`, lite = existsSync(join(OUT, 'images', `${path}-800.webp`)), big = existsSync(join(OUT, 'images', `${path}-1200.webp`));
  if (ext) return `<div class="slot" style="--ar:${ar}"><img class="loaded" src="${u}${lite ? '-800.webp' : ext}"${BLUR[path] ? ` style="background:url(data:image/webp;base64,${BLUR[path]}) center / cover"` : ''}${lite ? ` srcset="${u}-480.webp 480w, ${u}-800.webp 800w, ${big ? `${u}-1200.webp 1200w, ` : ''}${u}${ext} ${Math.max(DIMS[path]?.[0] || 0, big ? 1201 : 801)}w" sizes="${sizes}"` : ''} alt="${esc(alt || label)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
  return `<div class="slot" style="--ar:${ar}"><img data-img="${u}" alt="${esc(alt || label)}" loading="lazy"><span class="ph"><b>${esc(label)}</b><i>images/${path}.jpg</i></span></div>`;
};
const stamp = (root, path, label, ar, cls = '', alt = '', first = false, sizes) => `<figure class="stamp ${cls}">${slot(root, path, label, ar, alt, first, cls === 'mini' ? '(max-width: 1000px) 46vw, 280px' : sizes)}</figure>`;

// Opening splash (Home): once per visit, not on a refresh or when coming from another page of the site. ?splash replays it. All timing is in styles.css (.sp), 1.7 s in all.
const C = 'M43.574 21.787A21.787 21.787 0 1 1 0 21.787A21.787 21.787 0 1 1 43.574 21.787Z';
const SPLASH = `<div class="sp" aria-hidden="true"><svg viewBox="0 0 174 44">
<g class="sp-o"><g class="sp-b"><path d="${LOGO.mark}"/><path class="sp-f" d="${C}"/><g class="sp-w"><path d="M43.574 21.787A21.787 21.787 0 0 0 34.829 4.334L23.715 19.207C22.92 20.272 23.679 21.787 25.008 21.787Z"/></g></g></g>
<g class="sp-t"><path d="${LOGO.word}"/></g></svg></div>
<script>(function(){var h=document.documentElement,s=document.querySelector('.sp');function end(){h.classList.remove('splash');s.remove();removeEventListener('keydown',skip)}function skip(){(s.getAnimations?s.getAnimations({subtree:true}):[]).forEach(function(a){if(/^sp-(out|blur)$/.test(a.animationName)&&a.currentTime<1440)a.currentTime=1440})}
if(!h.classList.contains('splash'))return s.remove();s.addEventListener('animationend',function(e){if(e.animationName==='sp-out')end()});s.addEventListener('pointerdown',skip);addEventListener('keydown',skip);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(end,700)})()</script>\n`;

// picture and address that show when a link is shared. Case studies have their own picture (made by _build/share.py)
const sharePic = (slug, name) => { const f = join(OUT, 'assets', 'share', `${slug}.jpg`); if (!slug || !existsSync(f)) return { src: `${site.home}/assets/share.png`, type: 'png', alt: 'orangetechwoman logo' }; return { src: `${site.home}/assets/share/${slug}.jpg?v=${createHash('md5').update(readFileSync(f)).digest('hex').slice(0, 6)}`, type: 'jpeg', alt: `${name}, by ${NAME}` }; };
function head({ title, desc, root, page, fonts = '', css = '', theme = '#0C0A09', share = null }) {
  const sp = sharePic(share?.slug, share?.name);
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">${page === 'home' ? '\n<meta name="claude:search" content="A multi-page portfolio website for a Nigerian graphic designer and vector illustrator. Visitors browse a Home page, an All work index with filters, ten project case studies, About and Contact pages. Black pages, white text and an orange accent, retro postage-stamp image frames, a fanned card deck and a light or dark theme toggle. Resembles a designer portfolio or personal brand site.">' : ''}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta name="application-name" content="${NAME}">
<meta name="apple-mobile-web-app-title" content="${NAME}">${page === 'home' ? `\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, alternateName: site.name, url: site.home + '/' })}</script>` : ''}
${share ? `<meta property="og:url" content="${site.home}/${share.path || `work/${share.slug}`}">
<link rel="canonical" href="${site.home}/${share.path || `work/${share.slug}`}">
` : ''}<meta property="og:image" content="${sp.src}">
<meta property="og:image:type" content="image/${sp.type}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(sp.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${sp.src}">
<meta name="theme-color" content="${theme}">
<meta name="color-scheme" content="dark">
<link rel="icon" href="/favicon.ico?v=3" sizes="32x32">
<link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml">
<link rel="icon" href="/favicon-96.png?v=3" sizes="96x96" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3">
<link rel="manifest" href="/site.webmanifest?v=3">
${['onest', ...(fonts === 'days' ? ['gochi-hand'] : fonts === 'koma' ? ['ojuju'] : [])].map((f) => `<link rel="preload" as="font" type="font/woff2" href="${root}assets/fonts/${f}.woff2" crossorigin>`).join('\n')}
${fontCss(root, ['base', ...(['home', 'play', 'wrapped'].includes(page) ? ['anton'] : []), ...(fonts ? [fonts] : [])])}
<link rel="stylesheet" href="${root}${code('styles.css')}">${css ? `\n<link rel="stylesheet" href="${root}${code(css)}">` : ''}${{ home: 'pool.js', play: 'game.js', contact: 'brief.js' }[page] ? `\n<link rel="modulepreload" href="${root}${code({ home: 'pool.js', play: 'game.js', contact: 'brief.js' }[page])}">` : ''}
<script>${site.lightMode ? "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}" : ''}document.documentElement.classList.add('js');try{if((performance.getEntriesByType('navigation')[0]||{}).type==='reload'){window.__top=1;history.scrollRestoration='manual';var hand=0,up=function(){if(!hand)scrollTo({top:0,behavior:'instant'})};['wheel','touchstart','keydown','pointerdown'].forEach(function(k){addEventListener(k,function(){hand=1},{passive:true,once:true})});addEventListener('load',function(){up();setTimeout(up,60);setTimeout(up,350)});addEventListener('pagehide',function(){history.scrollRestoration='auto'})}}catch(x){}try{var p=+sessionStorage.getItem('pt'),e=Date.now()-p;sessionStorage.removeItem('pt');if(p&&e<20000&&e>=0){document.documentElement.classList.add('pt');document.documentElement.style.setProperty('--pt',-e+'ms');window.__pt=p}}catch(x){}</script>${page === 'home' ? `
<script>try{var n=(performance.getEntriesByType('navigation')[0]||{}).type,i=document.referrer.indexOf(location.origin+'/')===0;var q=/[?&]splash/.test(location.search);if(q||(!sessionStorage.getItem('sp')&&n!=='back_forward'&&!i)){sessionStorage.setItem('sp',1);document.documentElement.classList.add('splash');setTimeout(function(){document.documentElement.classList.remove('splash')},9000)}}catch(e){}</script>` : ''}
</head>
<body data-page="${page}">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="lg" viewBox="0 0 174 44"><path id="lgm" fill="#DF4E17" d="${LOGO.mark}"/><path id="lgw" fill="currentColor" d="${LOGO.word}"/></symbol></svg>
<div class="pt-veil" aria-hidden="true"><svg viewBox="0 0 43.6 43.6"><path fill="#DF4E17" d="${LOGO.mark}"/></svg></div>
${page === 'home' ? SPLASH : ''}<a class="skip" href="#main">Skip to content</a>`;
}

const logo = (root) => `<a class="logo" href="${root}index.html" aria-label="theorange techwoman, home"><svg viewBox="0 0 174 44" width="123" height="31" aria-hidden="true"><use href="#lg"/></svg></a>`;

// Home header tag: "Orange Wrapped 2026" as a twisted sweet wrapper
const WRAPPED = (() => {
  const Y = [4, 9, 14, 19, 25, 30, 35, 40], X = [6, 1, 6, 1, 1, 6, 1, 6];
  const fan = Y.map((y, i) => `${X[i]} ${y}`).join('L');
  const end = `<path d="M30 15L${fan}L30 29Z" fill="#FF8A1F"/>` + [0, 2, 4, 6].map((i) => `<path d="M30 ${15 + i * 1.9}L${X[i]} ${Y[i]}L${X[i + 1]} ${Y[i + 1]}L30 ${17 + i * 1.9}Z" fill="${i % 4 ? '#E8560C' : '#FFB366'}"/>`).join('');
  return `<a class="wrapped" href="wrapped.html" aria-label="Orange Wrapped 2026"><svg viewBox="0 0 110 44" aria-hidden="true"><defs><linearGradient id="wrG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB45E"/><stop offset=".45" stop-color="#FF8A1F"/><stop offset="1" stop-color="#F2620F"/></linearGradient><clipPath id="wrC"><rect x="25" y="4" width="60" height="36" rx="12"/></clipPath></defs>
<g class="wr-e">${end}</g><g transform="translate(110 0) scale(-1 1)"><g class="wr-e">${end}</g></g>
<g clip-path="url(#wrC)"><rect x="25" y="4" width="60" height="36" fill="url(#wrG)"/><path d="M29 4q5 18 0 36M81 4q-5 18 0 36" stroke="#C9440A" stroke-width="1.4" fill="none"/><rect class="wr-s" x="-30" y="-6" width="14" height="60" fill="#fff" opacity=".6"/></g>
<text x="35.500" y="30.500" font-family="Anton, Impact, sans-serif" font-size="22" textLength="39" lengthAdjust="spacingAndGlyphs" fill="#0C0A09">2026</text></svg></a>`;
})();

function nav(root, active) {
  const l = (href, label, key) => `<a href="${root}${href}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<header class="site-header"><div class="wrap bar">
${logo(root)}
${active === 'home' ? WRAPPED : ''}
<nav id="menu" class="menu" aria-label="Main">
${l('work.html', 'Work', 'work')}${l('about.html', 'About', 'about')}${l('contact.html', 'Contact', 'contact')}${l('play.html', 'Play orange', 'play')}
<a class="btn btn-tang btn-sm" href="${root}${site.cv}">My Resume ${I.dl}</a>
</nav>
${site.lightMode ? `<button class="icon-btn" id="theme" type="button" aria-label="Toggle light and dark theme">${SUN}</button>` : ''}
<button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
</div></header>`;
}

// one closing block: the big invitation and the footer bar share a background. Contact skips the invitation, it is already the page title.
function foot(root, loud = true) {
  return `<footer class="site-footer">${loud ? `<div class="wrap loud reveal">
<h2 class="display">Let’s make something loud.</h2>
<div class="row"><a class="btn btn-white" href="mailto:${site.email}">Say hello ${I.plane}</a><a class="btn btn-ghost" href="${site.behance}" target="_blank" rel="noopener">${site.behance.replace('https://www.', '')} ${I.ext}</a></div>
</div>` : ''}<div class="wrap bar">
${logo(root)}
<ul class="socials">${site.socials.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}<li><a href="${root}${site.cv}">Resume</a></li></ul>
<p>© ${new Date().getFullYear()} ${site.name}</p>
</div></footer>
<script src="${root}${code('script.js')}" defer></script>
${root ? '' : ['extras.css', 'brand.css', 'little.css'].map((f) => `<link rel="prefetch" as="style" href="${code(f)}">`).join('') + `<link rel="prefetch" as="script" href="${code('extras.js')}">`}<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</body></html>`;
}

const tags = (arr, p) => `<ul class="tags">${arr.map((t) => `<li>${esc(t)}</li>`).join('')}${p && p.team && p.team.length > 1 ? `<li class="collab">${I.duo}Collaboration</li>` : ''}</ul>`; // projects with a team get the Collaboration tag automatically
const sectionHead = (title, count, tag = 'h2') => `<div class="sec-head"><${tag} class="serif">${esc(title)}</${tag}>${count ? `<span class="count">${count}</span>` : ''}</div>`;

// talking drum: drawn by assets/drum.js (source: _build/drum.src.mjs); drum.png shows until it loads or where WebGL is missing
const workDrum = () => `<div class="dk-wrap drum-wrap"><div class="dk-floor"></div><div class="dk-stage"><div class="dk-slab"></div><div class="drum-host"><img src="assets/drum.png" alt="" loading="lazy" fetchpriority="low" draggable="false" decoding="async"></div></div></div>`;

// covers used on Home and Work
  const label = (p) => `<div class="dk-label"><svg class="dk-logo" viewBox="0 0 174 44" aria-hidden="true"><use href="#lg"/></svg><span class="dk-t">${esc(p.name)}</span></div>`;
  const workFeed = (p) => {
    const tiles = Array.from({ length: p.feed[1] }, (_, i) => `<img data-late src="assets/${p.feed[0]}/${pad(i + 1)}.jpg" alt="" width="480" height="600" loading="lazy" decoding="async" draggable="false">`).join('');
    return `<a class="card-media feed" href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study"><div class="dk-wrap"><div class="dk-floor"></div><div class="dk-stage"><div class="dk-slab"><div class="dk-face dk-front">${label(p)}<div class="dk-card"><div class="slot"><div class="feed-track"><div class="feed-set">${tiles}</div><div class="feed-set">${tiles}</div></div></div></div><span class="dk-sheen"></span></div><i class="dk-side dk-sl"></i><i class="dk-side dk-sr"></i><i class="dk-side dk-st"></i><i class="dk-side dk-sb"></i></div></div></div></a>`;
  };
  const LAMY = [["the", 7.86, 3.57, 27.9, 13.64, -5, -8, 26, -7, 0], ["big", 37.19, 4.75, 23.19, 15.43, 1, -15, 40, 5, 0.14], ["sale", 60.19, 5.21, 29.52, 11.96, 7, -7, 30, 8, 0.28], ["disco", 86.71, 1.79, 10.52, 7.25, 7, -11, 46, 20, 0.9], ["off", 6.19, 17.75, 37.81, 9.36, -6, 5, 34, -9, 0.5], ["denim", 61.76, 18.36, 29.62, 11.71, 9, 5, 38, 9, 0.66], ["star", 3.67, 78.86, 13.67, 11.46, -4, 5, 44, -26, 1.1], ["b1", 43.52, 72.82, 9.81, 4.89, 3, -7, 30, 24, 1.3], ["b2", 43.9, 77.89, 9.76, 4.82, -2, 8, 36, -20, 1.44], ["url", 33.05, 90.11, 33.9, 9.89, 2, 9, 30, -4, 0.78]]; // cut-outs in assets/lamy: name, place in the design (left, top, width, height %), then where it floats to (x, y, depth in cqw, tilt) and its delay
  const workPop = (p) => `<a class="card-media pop" href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study"><div class="pw-wrap"><i class="pw-ghost b" aria-hidden="true"></i><i class="pw-ghost" aria-hidden="true"></i><div class="pw-win"><p class="pw-bar" aria-hidden="true"><b>the_big_sale.exe</b><span><i>_</i><i>□</i><i>×</i></span></p><div class="pw-pic"><img class="pw-base" src="assets/lamy/base.webp" alt="" width="820" height="1093" loading="lazy" decoding="async" draggable="false"><div class="pop-layer">${LAMY.map(([n, l, t, w, h, x, y, z, r, d]) => `<img data-late fetchpriority="low" src="assets/lamy/${n}.webp" alt="" loading="lazy" decoding="async" draggable="false" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%;--x:${x}cqw;--y:${y}cqw;--z:${z}cqw;--r:${r}deg;--d:${d}s">`).join('')}</div></div><p class="pw-foot" aria-hidden="true"><span>Round 2 of 2</span><span>40% off</span></p></div></div></a>`;
  // Stemma: her two business cards, floating (assets/cards.js, source: _build/cards.src.mjs)
  const workCards = (p) => `<a class="stc" href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study"><span class="dk-floor"></span><span class="stc-host"><img src="assets/stemma/cards.webp" alt="" width="900" height="788" loading="lazy" decoding="async" draggable="false"></span></a>`; // the still shows until the 3D is ready, or where there is none
  const workBox = (p) => `<a class="box3d" href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study"><span class="dk-floor"></span><span class="box-host"><img src="assets/stills/box.webp" alt="" decoding="async" draggable="false"></span></a>`;
  const workWood = (p) => `<a class="wood" href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study"><span class="wood-host"><img src="assets/stills/wood.webp" alt="" loading="lazy" fetchpriority="low" decoding="async" draggable="false"></span></a>`;
  const workTv = (p, first) => `<a class="tv" data-tv="${esc(JSON.stringify(p.tv))}" href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study"><span class="tv-glow"></span><span class="tv-floor"></span><img class="tv-set" src="assets/tv-set.webp" alt="" width="1100" height="1175"${first ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async" draggable="false"><span class="tv-light"></span><span class="tv-screen"></span></a>`;

// the sliced orange, used by the game and its button on Home (400 x 400, centre 200,200, radius 122)
const pt = (deg, r) => { const a = deg * Math.PI / 180; return `${(200 + Math.sin(a) * r).toFixed(1)} ${(200 - Math.cos(a) * r).toFixed(1)}`; };
const FLESH = Array.from({ length: 10 }, (_, i) => `<path d="M${pt(i * 36 + 18, 14)}L${pt(i * 36 + 5, 98)}Q${pt(i * 36 + 18, 110)} ${pt(i * 36 + 31, 98)}Z"/>`).join('');
const FRUIT = `<circle cx="200" cy="200" r="122" fill="#FF6500"/><circle cx="200" cy="200" r="111" fill="#FFE3BD"/><g fill="#FF8200" stroke="#FF8200" stroke-width="6" stroke-linejoin="round">${FLESH}</g>`;

// the endless wall of designs under the intro (assets/pool.js). Titles come from each project's captions
const POOL = JSON.parse(readFileSync(new URL('./pool.json', import.meta.url)));
// a picture added to a project's folder goes on the ball even before images.py has made its light copies
{ const skip = JSON.parse(readFileSync(new URL('./pool-skip.json', import.meta.url))), on = new Set(POOL.map((t) => t[0] + '/' + t[1])); let n = 0;
  for (const { slug } of [...projects, { slug: 'extras' }]) if (existsSync(join(OUT, 'images', slug))) for (const f of readdirSync(join(OUT, 'images', slug))) { const m = f.match(/^([^.]+)\.(jpe?g|png|webp)$/i); if (!m || /-(480|800|1200)$/.test(m[1]) || on.has(slug + '/' + m[1]) || (skip[slug] || []).some((v) => v === '*' || v === m[1])) continue; on.add(slug + '/' + m[1]); POOL.splice(3 + 5 * n++, 0, [slug, m[1], .8, '#1B1613', `images/${slug}/${f}`]); } }
const poolWall = () => `<section class="pool" aria-label="A ball of my designs">
<div class="pool-stage" tabindex="0" role="group" aria-label="Drag to look around, press Enter to open the design in the middle"></div>
<button type="button" class="pool-mix" aria-label="Shuffle the designs">${I.mix}</button>
<script type="application/json">${JSON.stringify(POOL.map(([p, k, ar, col, src]) => { const own = p === 'extras', ex = extraDesigns[k] || ['A new one', ''], x = own ? projects.find((q) => q.slug === ex[2]) : projects.find((q) => q.slug === p), cap = own ? ex : stories[p].caps?.[k] || [x.name, '']; return { p: `${p}/${k}`, f: `${p}-${k}`, r: ar, c: col, t: cap[0], l: cap[1], n: x?.name, u: x?.slug, s: src }; })).replace(/</g, '\\u003c')}</script>
</section>`;

// ---------- Home ----------
function home() {
  const root = '';
  const heroImg = (p) => 'images/' + p + (existsSync(join(OUT, 'images', p + '-800.webp')) ? '-800.webp' : '.jpg');
  const heroSet = (p) => (existsSync(join(OUT, 'images', p + '-800.webp')) ? ` srcset="images/${p}-480.webp 480w, images/${p}-800.webp 800w" sizes="300px"` : '');
  const featured = site.homeFeatured.map((x) => bySlug[x]);
  const row = (p, i) => `<article class="proj-row reveal${i % 2 ? ' flip' : ''}" data-cover="${p.slug}">
<div class="proj-text"><h3 class="display">${esc(p.name)}</h3>${tags(p.tags, p)}<a class="link" href="work/${p.slug}.html">View case study ${ARROW}</a></div>
${p.drum ? `<a class="proj-drum dk-root" data-ry="-32" href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study">${workDrum()}</a>` : p.tv ? `<div class="proj-cover">${workTv(p)}</div>` : p.stage ? `<div class="proj-cover">${workCards(p)}</div>` : p.pop ? `<div class="proj-cover">${workPop(p)}</div>` : p.feed ? `<div class="proj-cover">${workFeed(p)}</div>` : `<a class="proj-media" href="work/${p.slug}.html" aria-label="${esc(p.name)}">${stamp(root, `${p.slug}/cover`, `${p.name} / Cover`, p.ars?.cover || '3/4', 'main')}${stamp(root, `${p.slug}/02`, `${p.name} / 02`, '3/4', 'alt')}</a>`}
</article>`;
  return head({ title: `${NAME} — Visual designer & vector illustrator`, desc: 'Portfolio of orangetechwoman: retro posters, vector illustration, brand identity, packaging and product design from Nigeria.', root, page: 'home' }) + nav(root, 'home') + `
<main id="main">
<section class="hero glow">
<div class="wrap">
<div class="hero-solo">
<div>
<h1 class="sr-only">${esc(site.name)}, visual designer and vector illustrator</h1>
<div class="hero-intro"><p>I’m Adedoyin, a vector illustrator and designer, retro sucker in love with colors. <span id="typed">People call me Orange.</span></p>
<div class="row"><a class="btn btn-tang" href="work.html">View my stuff ${I.arrow}</a><a class="btn btn-light" href="${site.cv}">My Resume ${I.dl}</a></div></div>
</div>
</div>
</div>
</section>
${poolWall()}
<div class="marquee" aria-hidden="true"><div class="track">${[0, 1, 2, 3, 4, 5].map(() => `<span>${site.marquee.map((m) => `${esc(m)} <i>•</i> `).join('')}</span>`).join('')}</div></div>

<section class="wrap selected"><div class="sec-head big-head"><h2 class="serif">Some work</h2></div>
${featured.map(row).join('')}
<a class="more-link" href="work.html"><span class="serif">More work</span>${ARROW}</a>
</section>
<section class="wrap plaque">
<div class="hero-poster hero-stack dk-root" data-items='${JSON.stringify(site.heroStack.map(([p, l]) => ({ s: root + heroImg(p), m: root + 'images/' + p + '-480.webp', a: existsSync(join(OUT, 'images', p + '-800.avif')) ? 1 : 0, l })))}' role="img" aria-label="A 3D collectible case slowly spinning to show illustrations, posters and ads from different projects">
<div class="dk-wrap"><div class="dk-floor"></div><div class="dk-stage" tabindex="0"><div class="dk-slab"><div class="dk-face dk-front"><div class="dk-label"><svg class="dk-logo" viewBox="0 0 174 44" aria-hidden="true"><use href="#lg"/></svg><span class="dk-t">${esc(site.heroStack[0][1])}</span><span class="dk-n">01</span></div><div class="dk-card"><div class="slot"><img class="loaded" src="${root}${heroImg(site.heroStack[0][0])}"${heroSet(site.heroStack[0][0])} alt="${esc(site.heroStack[0][1])}" loading="lazy" decoding="async"></div></div><span class="dk-sheen"></span></div><div class="dk-face dk-back"><div class="dk-label"><svg class="dk-logo" viewBox="0 0 174 44" aria-hidden="true"><use href="#lg"/></svg><span class="dk-t">${esc(site.heroStack[1][1])}</span><span class="dk-n">02</span></div><div class="dk-card"><div class="slot"><img class="loaded" src="${root}${heroImg(site.heroStack[1][0])}"${heroSet(site.heroStack[1][0])} alt="${esc(site.heroStack[1][1])}" loading="lazy" decoding="async"></div></div><span class="dk-sheen"></span></div><i class="dk-side dk-sl"></i><i class="dk-side dk-sr"></i><i class="dk-side dk-st"></i><i class="dk-side dk-sb"></i></div></div></div>
<p class="dk-hint">Drag to spin</p>
</div>
</section>

<section class="facts glow" id="facts"><div class="wrap">
<button type="button" class="fact-tag" aria-label="Fun facts, show the next one">Fun facts</button>
<h2 class="display hero-title" id="heroTitle">${site.funFacts.map((lines, i) => `<span class="fact${i === 0 ? ' on' : ''}"${i === 0 ? '' : ' aria-hidden="true"'}>${lines.map((l) => `<span class="ln">${esc(l).replace(/\*(.+?)\*/, '<span class="squig">$1</span>')}</span>`).join('')}</span>`).join('')}</h2>
<a class="go-play" href="play.html"><svg viewBox="72 72 256 256" aria-hidden="true"><defs><g id="pF">${FRUIT}</g><clipPath id="pA"><path d="M200 200L${pt(17, 190)}A190 190 0 1 1 ${pt(-53, 190)}Z"/></clipPath><clipPath id="pB"><path d="M200 204L${pt(-54, 190)}A190 190 0 0 1 ${pt(18, 190)}Z"/></clipPath></defs><g clip-path="url(#pA)"><use href="#pF"/></g><g class="gp-cut"><g clip-path="url(#pB)"><use href="#pF"/></g></g></svg><b>Play orange</b></a>
</div></section>
</main>` + foot(root);
}

// ---------- Work index ----------
function work() {
  const root = '';
  const workSlab = (p) => {
    const own = `images/${p.slug}/cover`, alt = site.standIns[p.slug];
    const src = alt ? `images/100-days-of-illustration/${alt}.jpg` : `${own}.jpg`;
    return `<div class="dk-wrap"><div class="dk-floor"></div><div class="dk-stage"><div class="dk-slab"><div class="dk-face dk-front">${label(p)}<div class="dk-card"><div class="slot"><img class="loaded" src="${src}"${alt ? ` data-img="${own}"` : ''} alt="" decoding="async" loading="lazy" draggable="false"></div></div><span class="dk-sheen"></span></div><div class="dk-face dk-back">${label(p)}<div class="dk-card"><div class="dk-plate"><i></i><span class="display">${esc(p.name)}</span></div></div><span class="dk-sheen"></span></div><i class="dk-side dk-sl"></i><i class="dk-side dk-sr"></i><i class="dk-side dk-st"></i><i class="dk-side dk-sb"></i></div></div></div>`;
  };
  const SPK = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path class="on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="offx" d="m16 9.5 5 5m0-5-5 5"/></svg>';
  // same plate as the others, held at one angle, with a social feed scrolling inside; the set is printed twice so the loop has no seam
  const workBoard = (p) => `<a class="board" data-shows="${p.billboard}" href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study"><span class="board-glow"></span><img src="assets/billboard.webp" alt="" fetchpriority="high" width="1377" height="1134" decoding="async" draggable="false"></a>`;
  const workBus = (p) => `<div class="bus"><a class="bus-scene" href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study"><span class="bus-voom" aria-hidden="true">${[...'KOMA WA OOO'].map((c, i) => `<i style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join('')}</span><span class="bus-road"></span><span class="bus-run">${busSvg.replace('<image href=', '<image data-href=')}<span class="bus-smoke"><i></i><i></i><i></i></span><span class="bus-lines"><i></i><i></i><i></i></span></span></a></div>`;
  // a real 3D DVD: shiny side, printed side, and a rim built from strips so it has true thickness
  const workDisc = (p) => {
    const pal = [[249, 36, 36], [255, 138, 43], [247, 233, 74], [255, 243, 176], [255, 255, 255], [91, 18, 38]];
    const tone = (t) => { const x = t * pal.length, i = Math.floor(x) % pal.length, f = x % 1, a = pal[i], b = pal[(i + 1) % pal.length]; return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`; };
    const rim = (n, cls) => Array.from({ length: n }, (_, i) => `<i class="${cls}" style="--a:${(360 / n * i).toFixed(2)}deg;background:${tone((i / n * 2) % 1)}"></i>`).join('');
    return `<div class="dk-wrap cd-wrap"><div class="dk-floor"></div><div class="dk-stage"><div class="cd-tilt"><div class="dk-slab cd"><div class="cd-face cd-shine"><span class="cd-hub"></span></div><div class="cd-face cd-print"><img src="assets/nostalgia-disc.jpg" alt="" loading="lazy" fetchpriority="low" width="1200" height="1200" decoding="async" draggable="false"><span class="cd-hub"></span></div>${rim(48, 'cd-o')}${rim(20, 'cd-i')}</div></div></div></div>`;
  };
  const kit = (p) => p.drum ? 'drum' : ''; // only the talking drum has sound (assets/sound.js)
  // Work grid: the moving cover (a few sit on a colour tile), small text and tags under it. Two on a line on phones, four on a computer
  const TILE = { '100-days-of-illustration': '#826DEE', 'platter-bistro': '#FFC61A', 'koma-wa-ooo': '#5EDFF0', 'fresh-cookie-lab-ads': '#F070A9', 'zaza-and-mofe': '#FF6DE5', 'fifa-2026': '#F46A08' }; // the others float on the black page
  const card = (p, i) => `<article class="card reveal" data-filters="${esc(p.filters.join('|'))}" data-cover="${p.slug}">
<div class="tile${TILE[p.slug] ? `" style="--bg:${TILE[p.slug]}` : ' bare'}"><a class="tile-go" href="work/${p.slug}.html" tabindex="-1" aria-hidden="true"></a>${p.little ? `<div class="sc ${p.scene}">${scenes[p.scene](root)}</div>` : p.bus ? workBus(p) : p.tv ? workTv(p, i === 0) : p.billboard ? workBoard(p) : p.saw ? workWood(p) : p.box ? workBox(p) : p.stage ? workCards(p) : p.pop ? workPop(p) : p.feed ? workFeed(p) : `<a class="card-media dk-root"${p.drum ? ' data-ry="-32"' : p.disc ? ' data-ry="150"' : ''} href="work/${p.slug}.html" draggable="false" aria-label="${esc(p.name)}, view case study">${p.disc ? workDisc(p) : p.drum ? workDrum() : workSlab(p)}</a>`}${kit(p) ? `<button class="snd-btn" type="button" data-kit="${kit(p)}" aria-pressed="false" aria-label="Sound for ${esc(p.name)}">${SPK}</button>` : ''}</div>
<a class="card-text" href="work/${p.slug}.html"><h2 class="display">${esc(p.name)}</h2><p>${esc(p.blurb)}</p>${tags(p.tags, p)}</a></article>`;
  return head({ title: `Work — ${NAME}`, desc: 'All work: retro posters, editorial series, brand identity, packaging and product design by orangetechwoman.', root, page: 'work', css: 'little.css' }) + nav(root, 'work') + `
<main id="main">
<section class="page-head glow"><div class="wrap">
<div class="sec-head big-head"><h1 class="serif">All work</h1></div>
<div class="filters" role="group" aria-label="Filter projects">${site.filters.map((f, i) => `<button type="button" class="chip" data-filter="${esc(f)}" aria-pressed="${i === 0}">${esc(f)}</button>`).join('')}</div>
</div></section>
<section class="wrap work-wrap"><div class="grid" id="grid">${projects.map(card).join('')}</div><p class="empty" id="empty" hidden>Nothing here yet.</p></section>
</main>` + foot(root);
}

// ---------- About ----------
function aboutPage() {
  const root = '';
  return head({ title: `About — ${NAME}`, desc: 'About orangetechwoman: graphic and brand designer, vector illustrator and poster designer from Nigeria.', root, page: 'about' }) + nav(root, 'about') + `
<main id="main">
<section class="page-head glow"><div class="wrap about-hero">
<div><h1 class="serif big">${esc(about.heading)}</h1><p class="serif sub">${esc(about.sub)}</p></div>
</div></section>
<section class="wrap about-body reveal"><div class="bio">${about.bio.map((p) => `<p>${esc(p)}</p>`).join('')}<p class="avail"><span class="dot"></span>${esc(about.availability)}</p><div class="row"><a class="btn btn-tang" href="${site.cv}">My Resume ${I.dl}</a><a class="btn btn-outline" href="contact.html">Get in touch ${I.plane}</a></div></div>
<div><h2 class="eyebrow" style="margin-bottom:14px">Toolbox</h2><ul class="tags big">${about.toolbox.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<h2 class="eyebrow edu-h">Education</h2><p class="edu"><b>${esc(about.education[0])}</b><span>${esc(about.education[1])}</span><span>${esc(about.education[2])}</span></p></div></section>
<section class="deck-sec glow"><div class="wrap">
<p class="eyebrow">(What I do)</p><h2 class="serif big">Five ways I make noise.</h2>
<div class="deck" id="deck" aria-label="What I do. Choose a card to see more">
${site.deck.map((d, i) => `<div class="dcard c${i + 1}" role="group" tabindex="0" aria-label="${esc(d[2])}. Choose this card to see more"><span class="top"><span class="n serif">${d[0]}</span><span class="pill">${esc(d[1])}</span></span><span class="rings" aria-hidden="true"></span><span class="bot"><b class="display">${esc(d[2])}</b><span>${esc(d[3])}</span></span><a class="go" href="work.html${d[4] && d[4] !== 'All' ? '#filter=' + encodeURIComponent(d[4]) : ''}" aria-label="See ${esc(d[2])} work">${ARROW}</a></div>`).join('')}
</div>
</div></section>
<section class="wrap reveal collabs">${sectionHead('Worked with', `(${pad(about.collabs.length)})`)}
<ul class="index">${about.collabs.map(([n, r, s]) => s ? `<li><a href="work/${s}.html"><span class="display name">${esc(n)}</span><span class="eyebrow">${esc(r)}</span>${ARROW}</a></li>` : `<li><div class="static"><span class="display name">${esc(n)}</span><span class="eyebrow">${esc(r)}</span></div></li>`).join('')}</ul></section>
</main>` + foot(root);
}

// ---------- Play (the game itself is assets/game.js) ----------
function playPage() {
  const root = '';
  const mini = '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="' + JSON.parse(readFileSync(new URL('./logo.json', import.meta.url))).mark + '"/></svg>';
  return head({ title: `Slice the orange — ${NAME}`, desc: 'A tiny game by orangetechwoman: slice the orange, then blend your slices into juice.', root, page: 'play', share: { slug: 'play', name: 'An orange and a knife', path: 'play' } }) + nav(root, 'play') + `
<main id="main">
<section class="wrap game" id="game">
<div class="g-top"><h1 class="serif g-title">Slice the orange</h1><div class="g-lives" aria-hidden="true">${mini.repeat(3)}</div></div>
<div class="g-nums"><p class="tally"><b class="g-score">00</b><span>Points</span></p><p class="g-max">Best <b class="g-best">00</b></p></div>
<div class="g-stage">
<svg viewBox="0 0 400 400" role="img" aria-label="An orange with a knife circling it"><defs><g id="gFruit">${FRUIT}</g><clipPath id="gCut"><path class="g-cut" d=""/></clipPath><clipPath id="gSeg"><path d="M200 200L200 77A123 123 0 0 1 272.300 100.500Z"/></clipPath><g id="gSlice"><g transform="rotate(-18 200 200)"><g clip-path="url(#gSeg)"><use href="#gFruit"/></g></g></g><clipPath id="gJar"><path d="M134 158H266L248 312H152Z"/></clipPath><clipPath id="gGlass"><path d="M138 130H262L244 352Q243 360 235 360H165Q157 360 156 352Z"/></clipPath></defs>
<g class="g-one"><g class="g-fruit"><use href="#gFruit"/></g><path class="g-hole" d="" fill="#0C0A09"/>
<path class="g-mark" d="" style="display:none"/>
<g class="g-piece"><g clip-path="url(#gCut)"><use href="#gFruit"/></g></g>
<g class="g-knife"><path d="M200 86L193 78V40Q193 34 200 34Q207 36 207 44V78Z" fill="#fff"/><path d="M200 86L193 78V40Q193 34 200 34Z" fill="#DDE1E4"/><rect x="192" y="3" width="16" height="34" rx="6" fill="#5B1226"/><circle cx="200" cy="13" r="2" fill="#FF6500"/><circle cx="200" cy="25" r="2" fill="#FF6500"/></g></g>
<g class="g-two"><path class="g-rail" d="M40 8H360"/><g class="g-hang"></g>
<g class="g-blend"><path d="M268 176H292Q306 176 304 190L298 262Q297 274 284 274H256" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<g clip-path="url(#gJar)"><rect x="120" y="150" width="160" height="170" fill="#1B1613"/><g class="g-juice"><path class="g-wave" d="M60 6Q80 -6 100 6T140 6T180 6T220 6T260 6T300 6T340 6V240H60Z" fill="#FF8200"/></g><g class="g-pile"></g></g>
<path d="M130 154L151 312H249L270 154" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path class="g-lid" d="M124 140H276V156H124ZM184 126H216V140H184Z" fill="#5B1226"/>
<path d="M146 316H254L270 380Q272 392 260 392H140Q128 392 130 380Z" fill="#5B1226"/><circle cx="200" cy="354" r="17" fill="#3C0016"/><circle class="g-knob" cx="200" cy="354" r="12" fill="#FF6500"/></g>
<g class="g-glass"><g clip-path="url(#gGlass)"><rect x="130" y="120" width="140" height="250" fill="#1B1613"/><g class="g-pour"><path class="g-wave" d="M60 6Q80 -6 100 6T140 6T180 6T220 6T260 6T300 6T340 6V280H60Z" fill="#FF8200"/></g></g><path d="M222 330L252 60L290 44" fill="none" stroke="#F92424" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M134 128L155 352Q156 364 168 364H232Q244 364 245 352L266 128" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><use href="#gFruit" transform="translate(82 74) scale(.27)"/></g></g></svg>
<p class="g-say" aria-hidden="true"></p>
</div>
<p class="g-hint">Tap when the knife crosses the marked slice. Get 10 slices to make juice.</p>
<div class="g-act"><button class="btn btn-tang g-btn" type="button">Start slicing ${I.arrow}</button><button class="btn btn-white g-juicer" type="button" hidden>Make juice</button></div>
<p class="sr-only g-live" role="status"></p>
</section>
</main>` + foot(root, false);
}

// ---------- Wrapped (empty for now: put the content inside <main>) ----------
function wrappedPage() {
  const root = '', files = readdirSync(join(OUT, 'assets/pool')).filter((f) => f.endsWith('-s.avif')).map((f) => f.replace('-s.avif', '')), D = '100-days-of-illustration', skip = new Set([`${D}-52`, `${D}-cover`, 'naija-nostalgia-cover', 'fresh-cookie-lab-ads-07', 'platter-bistro-18', 'shoplamy-03', 'stemma-events-03', 'extras-zheynar-ticket', 'platter-bistro-10', 'extras-monaco-bad-decisions', 'extras-monaco-black-card', 'extras-retrograde', 'extras-razkals']); // no picture twice
  const mine = files.filter((k) => !skip.has(k)), days = mine.filter((k) => k.startsWith(D)).slice(0, 35), rest = mine.filter((k) => !k.startsWith(D)), others = Array.from({ length: 45 }, (_, i) => rest[(i * 17 + 3) % rest.length]);
  return head({ title: `Orange Wrapped 2026 — ${NAME}`, desc: '20+ clients, 100 days of vectors, one very loud post. My 2026, one sweet at a time.', root, page: 'wrapped', css: 'wrapped.css', theme: '#3C0016', share: { slug: 'wrapped', name: 'Orange Wrapped 2026', path: 'wrapped' } }) + nav(root, 'wrapped') + '\n' + wrapped({ days, others: [...new Set(others)], zheynar: DIMS['extras/zheynar-ticket'] || [1200, 1500] }) + foot(root, false).replace('</body>', `<script src="${code('wrapped.js')}" defer></script>\n</body>`);
}

// ---------- Contact ----------
// The brief: picking and typing writes a letter to Orange beside the form (assets/brief.js).
// FORM_LIVE: true once form detection is on in Netlify (then messages land in Netlify and in her email). While false, Send opens the visitor's own email app with the letter written.
const FORM_LIVE = true;
const MAKING = [ // label, how it reads in the letter, picture (assets/pool)
  ['Ads & social', 'ads', 'shoplamy-03'], ['Illustration', 'an illustration', '100-days-of-illustration-57'], ['Packaging', 'packaging', 'fresh-cookie-lab-packaging-19'],
  ['Branding', 'branding', 'stemma-events-cover'], ['Posters', 'posters', 'koma-wa-ooo-04'], ['Something odd', 'something odd', null],
];
const BUDGET = [ // naira, dollars
  ['Under ₦150k', 'Under $200'], ['₦150k – ₦500k', '$200 – $500'], ['₦500k – ₦1m', '$500 – $1,000'], ['₦1m – ₦3m', '$1,000 – $3,000'], ['₦3m and up', '$3,000 and up'], ['Not sure yet', 'Not sure yet'],
];
function contactPage() {
  const root = '';
  const handle = (u) => (/behance/.test(u) ? 'adedoyinzainab1' : 'orangetechwoman');
  return head({ title: `Contact — ${NAME}`, desc: 'Tell orangetechwoman about your project, your budget and your deadline.', root, page: 'contact' }) + nav(root, 'contact') + `
<main id="main">
<form id="form" class="brief" name="brief" method="POST" action="/contact" data-netlify="true" netlify-honeypot="website" novalidate${FORM_LIVE ? ' data-live' : ''}>
<input type="hidden" name="form-name" value="brief"><input type="hidden" name="making"><p hidden><label>Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label></p>
<section class="page-head glow"><div class="wrap">
<h1 class="serif big">What are we making?</h1><p class="lede">Pick one, or pick them all. ${esc(about.availability)}</p>
</div></section>
<div class="wrap"><div class="mk" role="group" aria-label="What are we making?">${MAKING.map(([t, say, pic], i) => `<label class="mk-i"><input type="checkbox" data-say="${say}"${pic ? ` data-pic="assets/pool/${pic}.webp"` : ''} value="${esc(t)}"><span class="mk-pic">${pic ? `<img src="assets/pool/${pic}.webp" alt="" width="460" height="575" decoding="async"${i ? '' : ' fetchpriority="high"'}>` : `<svg viewBox="70 70 260 260" aria-hidden="true">${FRUIT}</svg>`}<i class="mk-tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5.500 12.500 4.200 4.200 8.800-9.400"/></svg></i></span><b>${esc(t)}</b></label>`).join('')}</div></div>
<section class="wrap bf">
<div class="bf-q">
<div class="bf-f"><label class="bf-h" for="f-msg">Tell me about it</label><textarea id="f-msg" name="message" rows="5" placeholder="The idea, who it’s for, any links I should see" required></textarea></div>
<fieldset class="bf-f"><legend class="bf-h">Project budget</legend>
<div class="bf-cur" role="group" aria-label="Currency"><button type="button" data-cur="0" aria-pressed="true">₦ Naira</button><button type="button" data-cur="1" aria-pressed="false">$ Dollars</button></div>
<div class="bf-chips">${BUDGET.map(([n, u]) => `<label><input type="radio" name="budget" value="${n}" data-n="${n}" data-u="${u}"><span>${n}</span></label>`).join('')}</div></fieldset>
<div class="bf-f" role="group" aria-labelledby="when-h"><p class="bf-h" id="when-h">When do you need it?</p><input type="hidden" name="when">
<div class="cal"><div class="cal-top"><button type="button" class="cal-prev" aria-label="Previous month">${ARROW}</button><b aria-live="polite"></b><button type="button" class="cal-next" aria-label="Next month">${ARROW}</button></div>
<div class="cal-w" aria-hidden="true">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((x) => `<span>${x}</span>`).join('')}</div><div class="cal-d"></div>
<label class="cal-flex"><input type="checkbox"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5.500 12.500 4.200 4.200 8.800-9.400"/></svg></i>My dates are flexible</label></div></div>
<div class="bf-f"><p class="bf-h">And you are?</p><div class="bf-two"><label><span>Your name or brand</span><input id="f-name" name="name" autocomplete="name" required></label><label><span>Your email</span><input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" required></label></div></div>
</div>
<aside class="bf-side"><div class="lt"><div class="lt-stamp" aria-hidden="true"><span><img alt="" width="460" height="575" hidden><svg viewBox="70 70 260 260">${FRUIT}</svg></span></div>
<div class="lt-txt serif"><p>Hi Orange,</p><p>I’m <button type="button" data-to="f-name" data-b="name">your name</button> and we’re making <button type="button" data-to="making" data-b="making">something loud</button>.</p>
<p><button type="button" data-to="f-msg" data-b="message">The idea goes here</button></p>
<p>The budget is <button type="button" data-to="budget" data-b="budget">this much</button> and I need it <button type="button" data-to="when" data-b="when">by this date</button>.</p>
<p>Write me back at <button type="button" data-to="f-email" data-b="email">my email</button>.</p></div></div>
<button class="btn btn-tang bf-send" type="submit">Send to Orange ${I.plane}</button><p class="note" id="formNote" role="status"></p></aside>
<div class="bf-done" tabindex="-1" hidden><svg viewBox="70 70 260 260" aria-hidden="true">${FRUIT}</svg><h2 class="serif big"></h2><p class="lede"></p><div class="row"><a class="btn btn-tang bf-copy" href="mailto:${site.email}">Email it to me too ${I.plane}</a><button type="button" class="btn btn-white bf-again">Send another one</button></div></div>
</section>
</form>
<section class="wrap reach reveal"><h2 class="serif big">Not a form person?</h2>
<p class="serif mail"><a href="mailto:${site.email}">${site.email}</a> <button type="button" class="chip" data-copy="${site.email}">Copy email</button></p>
<ul class="index slim">${site.socials.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><span class="display name">${n}</span><span class="serif at">${handle(u)}</span>${ARROW}</a></li>`).join('')}</ul></section>
</main>` + foot(root, false);
}

// ---------- Case study ---------- (words: stories.mjs)
function caseStudy(p, i) {
  const root = '../', s = stories[p.slug], next = projects[(i + 1) % projects.length], W = worlds[p.slug] || { tags: {} };
  const tagOf = (t) => W.tags[t] || t; // each project names its sections in its own words
  const accentAt = s.title.indexOf(s.accent);
  const title = `${esc(s.title.slice(0, accentAt))}<em>${esc(s.accent)}</em>${esc(s.title.slice(accentAt + s.accent.length))}`;
  const ar = (k) => (DIMS[`${p.slug}/${k}`] || [4, 5]).join('/');
  // one picture: its caption travels with it, so the preview can show it too
  const pic = (k, o = {}) => { const [t, l] = s.caps?.[k] || [p.name, '']; return stamp(root, `${p.slug}/${k}`, `${p.name}: ${t}`, o.ar || ar(k), o.cls || '', '', o.first, o.sizes || '(max-width: 1000px) 92vw, 580px').replace('<div class="slot"', `<div class="slot" data-t="${esc(t)}" data-l="${esc(l)}"`); };
  const who = (n, url) => (url ? `<a class="who" href="${url}" target="_blank" rel="noopener">${esc(n)} ${I.ext}</a>` : esc(n));
  const head2 = (tag, title) => `<div class="cs-head"><p class="cs-tag">${esc(tagOf(tag))}</p>${title ? `<h2 class="display">${esc(title)}</h2>` : ''}</div>`;
  const slip = ([kind, rows, total, st]) => `<div class="slip-wrap"><div class="slip"><p class="slip-top"><b>${esc(kind)}</b><span>No. ${p.n}</span></p><dl>${rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}<div class="slip-sum"><dt>${esc(total[0])}</dt><dd>${esc(total[1])}</dd></div></dl><span class="slip-stamp">${esc(st)}</span><i class="slip-bar" aria-hidden="true"></i></div></div>`;
  const side = s.peel && (s.slip ? slip(s.slip) : extras[p.slug]?.({ root, esc }) || '');
  const peel = !s.peel ? '' : `<section class="wrap peel${side ? '' : ' solo'}"><div class="peel-text">${head2('The peel', s.peel[0])}${s.peel[1].map((t) => `<p>${esc(t)}</p>`).join('')}</div>${side}</section>`;
  const cmp = s.compare ? (([a, b, la, lb, t, l, small]) => `<section class="wrap cmp-sec${small ? ' cmp-small' : ''}"><div>${head2('Before / after', t)}<p>${esc(l)}</p></div><div class="cmp" style="--ar:${ar(a)}"><img src="${root}images/${p.slug}/${b}-800.webp" alt="${esc(lb)}" loading="lazy" draggable="false"><img class="cmp-a" src="${root}images/${p.slug}/${a}-800.webp" alt="${esc(la)}" loading="lazy" draggable="false"><span class="cmp-l">${esc(la)}</span><span class="cmp-r">${esc(lb)}</span><i class="cmp-bar"></i><input type="range" min="0" max="100" value="50" aria-label="Slide between ${esc(la)} and ${esc(lb)}"></div></section>`)(s.compare) : '';
  const juice = !s.juice ? '' : `<section class="wrap juice">${head2('The juice')}${s.juice.map(([k, label, t, l], n) => `<article class="decision${n % 2 ? ' flip' : ''}${k ? '' : ' no-pic'}">${k ? `<div class="dmedia">${pic(k)}</div>` : ''}<div class="dtext"><p class="dlabel"><span>${pad(n + 1)}</span>${esc(label)}</p><h3 class="display">${esc(t)}</h3><p>${esc(l)}</p></div></article>`).join('')}</section>`;
  const dark = (h) => { const [r, g, b] = [1, 3, 5].map((x) => parseInt(h.slice(x, x + 2), 16)); return r * .3 + g * .59 + b * .11 < 140; };
  const colours = !s.colours ? '' : `<section class="wrap colours">${head2('Colour, squeezed', W.shades)}<div class="sw" style="--n:${s.colours.length}">${s.colours.map(([hex, name]) => `<div class="swatch" style="--c:${hex};--t:${dark(hex) ? '#fff' : '#0C0A09'}"><i class="art" aria-hidden="true"><b></b></i><div><h3>${esc(name)}</h3><span>${hex}</span></div></div>`).join('')}</div></section>`;
  // a big body of work in chapters: a wall of pictures (the first one larger), a swipe strip, and posts that swipe like the real thing
  const wall = ([name, ks]) => `${name ? `<h3 class="fs-h">${esc(name)}</h3>` : ''}<div class="gal fs-wall">${ks.map((k, n) => `<figure>${pic(k, { ar: '4/5', cls: 'fs-t', sizes: n ? '(max-width: 700px) 31vw, 300px' : '(max-width: 700px) 31vw, 620px' })}<figcaption>${esc(s.caps[k][0])}</figcaption></figure>`).join('')}</div>`;
  const NAV = (n) => `<span class="fs-nav"><button type="button" data-go="-1" aria-label="${esc(n)}, back">${ARROW}</button><button type="button" data-go="1" aria-label="${esc(n)}, next">${ARROW}</button></span>`;
  const slides = (ks, cls, sizes) => `<div class="${cls}" data-swipe>${ks.map((k) => pic(k, { ar: '4/5', cls: 'fs-t', sizes })).join('')}</div>`;
  // one product, its ads on one coloured card. The cards stack over each other while you scroll
  const group = ([t, l, c, ks], n) => `<article class="fs-card" style="--c:${c};--i:${n}"><div class="fs-say"><h3 class="fs-h">${esc(t)}</h3><p>${esc(l)}</p>${NAV(t)}</div>${slides(ks, 'fs-track', '(max-width: 700px) 62vw, 300px')}</article>`;
  const setList = (s.sets || []).map((c) => `<section class="wrap fs"><h2 class="fs-head"><img src="${root}assets/fcl-heads/${c.head}.webp" alt="${esc(c.title)}" width="1559" height="744" loading="lazy" decoding="async"></h2>${c.lead ? `<p class="fs-lead">${esc(c.lead)}</p>` : ''}
${c.groups ? `<div class="fs-cards">${c.groups.map(group).join('')}</div>` : ''}${c.strip ? `<div class="fs-strip"><div class="fs-say"><h3 class="fs-h">${esc(c.strip[0])}</h3><p>${esc(c.strip[1])}</p>${NAV(c.strip[0])}</div>${slides(c.strip[2], 'fs-track', '(max-width: 700px) 46vw, 290px')}</div>` : ''}${c.posts ? `<div class="fs-posts">${c.posts.map(([t, l, ks]) => `<article class="fs-post"><header><i aria-hidden="true">fc</i><h3>${esc(t)}</h3>${NAV(t)}</header>${slides(ks, 'fs-slides', '(max-width: 700px) 46vw, 300px')}<p class="fs-dots" aria-hidden="true">${ks.map((_, n) => `<i${n ? '' : ' class="on"'}></i>`).join('')}</p><p class="fs-line">${esc(l)}</p></article>`).join('')}</div>` : ''}${c.walls.map(wall).join('')}</section>`), sets = setList.join((W.band || ''));
  const gallery = s.sets ? sets : s.order ? `<section class="wrap gallery">${sectionHead(p.galleryTitle, '')}<div class="gal" style="--gd:${s.cols[0]};--gm:${s.cols[1]}">${s.order.map((k) => `<figure>${pic(k, { ar: s.galAr || p.galAr || p.ar || '3/4', cls: 'mini' })}<figcaption>${esc(s.caps[k][0])}</figcaption></figure>`).join('')}</div></section>` : '';
  // campaigns: a few pictures that belong together, each kind laid out like its own idea
  const campaign = (c) => {
    const P = (k, o = {}) => pic(k, { cls: 'pc-p', sizes: '(max-width: 700px) 74vw, 420px', ...o });
    const body = {
      doors: () => `<div class="pc-cal"><p class="pc-sign"><b>${esc(c.sign[0])}</b><span>${esc(c.sign[1])}</span></p>${c.pics.map((k, n) => `<div class="pc-door" style="--n:${n}">${P(k, { ar: '10/13', sizes: '(max-width: 700px) 31vw, 300px' })}<i class="pc-lid" aria-hidden="true"></i></div>`).join('')}</div>`,
      strip: () => `<div class="pc-strip">${c.pics.map((k) => P(k, { ar: '4/5' })).join('')}</div>`,
      memes: () => `<div class="pc-memes">${c.pics.map((k) => P(k, { ar: '4/5' })).join('')}</div>`,
      mail: () => `<div class="pc-mail">${c.pics.map((k) => P(k, { ar: '4/5' })).join('')}</div>`,
      tv: () => `<div class="pc-tv" role="group" aria-label="${esc(c.title)}"><div class="pc-scr">${c.pics.map((k, n) => `<div class="pc-ch${n ? '' : ' on'}"${n ? ' inert' : ''}>${P(k, { ar: '4/5', sizes: '(max-width: 700px) 88vw, 480px' })}</div>`).join('')}<i class="pc-fuzz" aria-hidden="true"></i></div><div class="pc-knobs"><button type="button" class="pc-next">Next channel ${ARROW}</button><span aria-hidden="true">${c.pics.map((_, n) => `<i${n ? '' : ' class="on"'}></i>`).join('')}</span></div></div>`,
    }[c.kind]();
    return `<section class="wrap pc k-${c.kind}"><div class="pc-say">${head2(c.tag, c.title)}<p>${esc(c.text)}</p></div>${body}</section>${c.after ? W.band || '' : ''}`;
  };
  const campaigns = (s.campaigns || []).map(campaign).join('\n');
  // a project with several products gets a chapter for each: gradient opener, the idea, its two colours, then rows of pictures that share one height
  const chapters = (s.chapters || []).map((c, n) => {
    const rows = (rs) => `<section class="wrap ch-rows">${rs.map((r) => { const all = r.reduce((a, k) => a + DIMS[`${p.slug}/${k}`][0] / DIMS[`${p.slug}/${k}`][1], 0); return `<div class="ch-row">${r.map((k) => { const [w, h] = DIMS[`${p.slug}/${k}`]; return `<figure style="--g:${(w / h).toFixed(3)}">${pic(k, { sizes: `(max-width: 700px) 92vw, ${Math.round(94 * w / h / all)}vw` })}<figcaption><b>${esc(s.caps[k][0])}</b></figcaption></figure>`; }).join('')}</div>`; }).join('')}</section>`;
    return `<section class="wrap ch" style="--g1:${c.grad[0]};--g2:${c.grad[1]}"><div class="ch-top"><img src="${root}assets/${c.logo}" alt="${esc(c.logoAlt)}" loading="lazy" width="414" height="448"><p>${pad(n + 1)}</p><h2 class="display">${esc(c.title)}</h2></div>
<div class="ch-in"><div><h3>${esc(c.lead)}</h3><p>${esc(c.text)}</p></div><div class="ch-pal"><p>Packaging gradient</p>${c.pal.map((h) => `<span style="--c:${h};--t:${dark(h) ? '#fff' : '#0C0A09'}">${h}</span>`).join('')}</div></div></section>${rows(c.rows)}<section class="wrap"><blockquote class="ch-q" style="--g1:${c.pal[0]};--g2:${c.pal[1]}"><p>“${esc(c.quote[0])}”</p><cite>${esc(c.quote[1])}</cite></blockquote></section>${c.band ? W.band : ''}`;
  }).join('\n');
  const pips = !s.pips ? '' : `<section class="wrap pips">${head2('The pips', 'Small things you probably missed')}<ul>${s.pips.map((t) => `<li><svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1C18 9 22 15 22 21a10 10 0 0 1-20 0C2 15 6 9 12 1Z"/></svg><p>${esc(t)}</p></li>`).join('')}</ul></section>`;
  const team = p.team ? `<section class="wrap team">${sectionHead('The team', `(${pad(p.team.length)})`)}<ul>${p.team.map(([n, r, url]) => `<li><span class="serif">${who(n, url)}</span><span class="eyebrow">${esc(r)}</span></li>`).join('')}</ul></section>` : '';
  const band = p.url === site.behance && p.slug !== '100-days-of-illustration' ? '' : `<section class="wrap"><div class="band"><div><p class="eyebrow">Full project</p><p class="serif">${esc(p.urlLabel)}</p></div><a class="btn btn-tang" href="${p.url}" target="_blank" rel="noopener">Open on Behance ${I.ext}</a></div></section>`;
  if (p.book) return brandBook(p, { s, next, root, cmp, who, team });
  if (p.little) return head({ title: `${p.name} — ${NAME}`, desc: s.intro, root, page: 'case', share: p, css: 'little.css' }) + nav(root, 'work') + `
<main id="main" class="case lp lp-${p.little}">
<section class="page-head glow case-hero"><div class="wrap lp-hero"><div><a class="back" href="../work.html">← Back to work</a>
<h1 class="display case-title">${title}</h1><p class="lede">${esc(s.intro)}</p></div><div class="sc ${p.scene}">${scenes[p.scene](root)}</div></div></section>
<section class="wrap overview"><div class="cards">${p.meta.map(([k, v]) => `<div class="mcard"><span class="eyebrow">${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div></section>
${little[p.little]({ pic, root, cmp, ar, arrow: ARROW, logo: LOGO })}
<section class="wrap"><a class="next" href="${next.slug}.html"><span class="eyebrow">Next project</span><span class="row2"><span class="display">${esc(next.name)}</span>${ARROW}</span></a></section>
</main>` + foot(root).replace('</body>', p.js ? `<script type="module" src="${root}${code(p.js)}"></script>\n</body>` : '</body>');
  const hero = s.hero || 'cover';
  return head({ title: `${p.name} — ${NAME}`, desc: s.intro, root, page: 'case', share: p, css: 'extras.css' }) + nav(root, 'work') + `
<main id="main" class="case w-${W.key}">
<section class="page-head glow case-hero"><div class="wrap hero-grid">
<div><a class="back" href="../work.html">← Back to work</a>
<h1 class="display case-title">${title}</h1><p class="lede">${esc(s.intro)}</p>
</div>
${pic(hero, { first: true })}
</div></section>
<section class="wrap overview"><div class="cards">${p.meta.map(([k, v, url]) => `<div class="mcard"><span class="eyebrow">${esc(k)}</span><b>${who(v, url)}</b></div>`).join('')}</div></section>
${peel}${cmp}${s.chapters ? chapters : s.sets ? gallery : juice + (campaigns || W.band || '')}${colours}${s.sets ? '' : gallery}${pips}${team}${band}
<section class="wrap"><a class="next" href="${next.slug}.html"><span class="eyebrow">Next project</span><span class="row2"><span class="display">${esc(next.name)}</span>${ARROW}</span></a></section>
</main>` + foot(root).replace('</body>', `<script type="module" src="${root}${code('extras.js')}"></script>\n</body>`);
}

// ---------- Brand identity case studies: a brand book instead of the usual page ----------
const BOOKS = { days: [daysBook, 'days'], koma: [komaBook, 'koma'], pako: [pakoBook, 'pako'], stemma: [stemmaBook, 'stemma'] };
function brandBook(p, { s, next, root, cmp, who, team }) {
  const [book, fonts] = BOOKS[p.book];
  const pic = (k, sizes, cls = '') => { const [t, l] = s.caps[k]; const [w, h] = DIMS[`${p.slug}/${k}`] || [4, 5]; return `<figure class="pic ${cls}" style="--g:${(w / h).toFixed(3)}">${slot(root, `${p.slug}/${k}`, `${p.name}: ${t}`, `${w}/${h}`, '', false, sizes).replace('<div class="slot"', `<div class="slot" data-t="${esc(t)}" data-l="${esc(l)}"`)}</figure>`; };
  const ends = `<div class="bk-links r"><a class="bk-btn" href="${p.url}" target="_blank" rel="noopener">${p.linkText || (p.url === site.behance ? 'See more on Behance' : 'See it on Behance')} ${I.ext}</a><a class="bk-next" href="${next.slug}.html"><span>Next project</span><b>${esc(next.name)} ${ARROW}</b></a></div>`;
  return head({ title: `${p.name} — ${NAME}`, desc: s.intro, root, page: 'case', share: p, fonts, css: 'brand.css' }) + nav(root, 'work') + '\n' + book({ p, pic, esc, ends, root, bus: busSvg.replace(/<image href="assets/g, `<image data-href="${root}assets`), cmp: cmp.match(/<div class="cmp"[\s\S]*<\/div>/)?.[0] || '', team: `<ul class="p-team r">${(p.team || []).map(([n, r, url]) => `<li><b>${who(n, url)}</b><span>${esc(r)}</span></li>`).join('')}</ul>` }) + '\n</main>' + foot(root);
}

// pictures with an AVIF copy (see images.py) offer it first; the picture marked as most important also starts loading before anything else on the page
const has = (dir, u) => existsSync(join(OUT, dir, u)), avif = (u) => u.replace(/\.(webp|jpe?g|png)$/, '.avif');
const attr = (t, n) => t.match(new RegExp(` ${n}="([^"]*)"`))?.[1];
const COVER = {}; // first picture of each case study, for data-ahead on Home and Work
function light(file, html) {
  const dir = dirname(file); let ahead = '', cover = null;
  html = html.replace(/<img [^>]*>/g, (t) => {
    const src = attr(t, 'src'), set = attr(t, 'srcset'); if (!src || / data-(img|raw)\b/.test(t) || (!set && !/^(\.\.\/)?(assets|images)\//.test(src))) return t;
    const list = (set || src).split(', ').map((x) => { const [u, w] = x.split(' '); return [avif(u), w]; }).filter(([u]) => u.endsWith('.avif') && has(dir, u)); if (!list.length || (set && list.length < 2)) return t;
    const own = list.map((x) => x.filter(Boolean).join(' ')).join(', '), sizes = attr(t, 'sizes');
    if (/fetchpriority="high"/.test(t)) cover ||= { s: own.replaceAll('../', ''), z: sizes || '100vw', f: src.replace('../', '') };
    if (/fetchpriority="high"/.test(t)) ahead += `\n<link rel="preload" as="image" type="image/avif" imagesrcset="${own}"${sizes ? ` imagesizes="${sizes}"` : ''} fetchpriority="high">`;
    if (/ data-late\b/.test(t)) return `<picture><source type="image/avif" data-srcset="${own}">${t.replace(' src=', ' data-src=')}</picture>`; // script.js fills these in when they are near or the page is done
    return `<picture><source type="image/avif" srcset="${own}"${sizes ? ` sizes="${sizes}"` : ''}>${t}</picture>`;
  });
  const c = file.match(/^work\/(.+)\.html$/)?.[1]; if (c && cover) COVER[c] = cover;
  html = html.replace(/ data-cover="([^"]+)"/g, (_, k) => (COVER[k] ? ` data-ahead="${esc(JSON.stringify(COVER[k]))}"` : ''));
  return ahead ? html.replace(/(<meta name="viewport"[^>]*>)/, `$1${ahead}`) : html;
}

function write(file, html) {
  html = light(file, html);
  const path = join(OUT, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
}

write('about.html', aboutPage());
write('contact.html', contactPage());
write('play.html', playPage());
write('wrapped.html', wrappedPage());
projects.forEach((p, i) => { write(`work/${p.slug}.html`, caseStudy(p, i)); mkdirSync(join(OUT, 'images', p.slug), { recursive: true }); });
write('index.html', home()); // after the case studies, because Home and Work get their covers ready
write('work.html', work());
mkdirSync(join(OUT, 'images', 'about'), { recursive: true });

// image checklist
const list = ['# Images to add', '', 'Drop JPG, WebP or PNG files into the folders below using exactly these names (the site tries .jpg, .webp, .png, .jpeg). Export at about 1600px on the long edge. Anything missing shows a labelled placeholder.', '', 'Each project folder needs `cover` plus the numbered gallery images. Images `01` to `03` are also used in the Key decisions rows, and `02` also appears next to the cover on the Home page.', '', ...projects.map((p) => `- **${p.name}**: \`images/${p.slug}/\` → \`cover\`, \`01\` to \`${pad(p.gallery)}\`${p.slug === 'naija-nostalgia' ? ' (cover is also the Home hero poster)' : ''}`)];
writeFileSync(join(OUT, 'IMAGES.md'), list.join('\n') + '\n');
if (stale.size) console.log('NOT MINIFIED (run min.mjs):', [...stale].join(', '));
console.log('built', 6 + projects.length, 'pages');
