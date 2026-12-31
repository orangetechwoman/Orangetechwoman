// 100 Days of Illustration: laid out like Adedoyin's own Behance case study (draft of December 2026), in her words, colours and type. Styles: DAYS section in assets/brand.css
import { readdirSync, readFileSync } from 'node:fs';
const wall = readdirSync(new URL('../assets/days/w/', import.meta.url)).filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5));
// what each small picture on the wall shows, and its height for a width of 420
const WALL = { '056': ['Reading on a black couch', 596], '060': ['An orange face with a halo', 407], '062': ['A crescent moon and stars', 491], '067': ['Sun over blue hills', 516], '068': ['An arched window onto the sea', 570], '070': ['A red drum', 480], '071': ['A woman in a cream dress', 630], '076': ['A black sneaker', 405], '080': ['A worried red pot', 420], '084': ['Looking up between two buildings', 675], '085': ['Clouds and a small rainbow', 513], '086': ['A traffic light', 498], '088': ['A dark red umbrella', 498], '091': ['A hanging lamp', 604], '094': ['A purple laptop', 413], '099': ['A cup of tea from above', 439], '104': ['A black iron pot', 439], '107': ['Bluebox the robot', 584], '113': ['A woman in pink, resting', 426], '114': ['A man sitting with his head in his hands', 537], '117': ['A hand holding a phone', 412], '120': ['A treasure chest', 508], '124': ['A woman curled up, head on her knees', 401], '129': ['Thigh-high boots on red', 519], '131': ['A giraffe in the clouds', 560], '138': ['The game of chess', 626], '151': ['A woman in a pink coat holding up a magazine', 630], '156': ['A woman in black on orange', 479], '161': ['A couple with red balloons', 477], '173': ['A round building on green', 560] };
const H = '(max-width: 800px) 46vw, 24vw', T = '(max-width: 800px) 46vw, 30vw', B = '(max-width: 800px) 90vw, 44vw';
const lab = (t) => `<p class="d-lab r">${t}</p>`;
const tag = (t, c = '') => `<span class="d-tag ${c}">${t}</span>`;
const dots = '<svg class="d-dots" viewBox="0 0 96 52" aria-hidden="true"><circle cx="21" cy="30" r="20"/><circle cx="62" cy="13" r="12"/><circle cx="88" cy="42" r="7"/></svg>';
const scrib = '<svg class="d-scrib" viewBox="0 0 330 34" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 24C36 9 72 5 94 8c10 2-26 14-22 17 5 3 66-16 96-14 9 1-24 9-20 13 6 5 92-13 178-14"/></svg>';
const u = (t) => `<span class="d-u">${t}${scrib}</span>`;

export function daysBook({ p, pic, esc, ends, root, cmp }) {
  const pair = (a, b, d) => `<div class="d-pair r">${pic(a, H, 'a')}${pic(b, H, 'b')}<p>Day ${d}</p></div>`;
  return `<main id="main" class="case book days">
<section class="d-cover"><h1 class="sr">100 days of learning vector illustration</h1><img src="${root}assets/days/scene-1400.webp" srcset="${root}assets/days/scene-1400.webp 1400w, ${root}assets/days/scene-2000.webp 2000w" sizes="(max-width: 800px) 240vw, 100vw" width="1400" height="932" alt="A soldier with an orange scarf stands in front of a giant purple 100" fetchpriority="high">
<a class="back" href="../work.html">← Back to work</a><p class="l">Duration: 100 days<br><br>Role: Illustrator &amp; Graphic Designer<br><br>Primary tool: Figma</p><p class="rr">Secondary tool: Adobe Illustrator<br><br>Outcome: 80+ completed vector illustrations</p></section>

<section class="d-glance pn">${lab('At a glance')}<div class="d-num r"><b>100</b>${tag('100 long days!')}<p>days of learning vector <span class="d-wave">illustration</span></p></div>
<dl class="r">${p.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<p class="d-lead r">I had never really drawn in vector, so I gave myself 100 days to learn. This is what came out of it: more than 80 illustrations, a lot of wrong turns, and the confidence to keep going.</p></section>

<section class="d-why pn">${lab('Why')}<h2 class="d-xl r">why<br>100<br>days?</h2><div class="r"><p>Although I was already comfortable with graphic design, illustration was a skill I had barely explored. I wanted to become more confident creating illustrations from scratch while building the discipline to practice consistently.</p><p class="lm">Instead of waiting until I felt ready, I committed to spending 100 consecutive days learning, experimenting, and creating with vector tools.</p>${tag('why not?', 'cw')}</div>
<svg class="d-pop" viewBox="0 0 176 300" aria-hidden="true"><path d="M80 170h16v130H80z" fill="#fff"/><circle cx="88" cy="88" r="86" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="88" cy="88" r="70" fill="#230F3E" stroke="#000" stroke-width="2"/><g fill="none" stroke="#fff"><ellipse cx="60" cy="70" rx="7" ry="14" stroke-width="2.5"/><ellipse cx="101" cy="70" rx="7" ry="14" stroke-width="2.5"/><path d="M46 109c8 34 72 36 80-8" stroke-width="4" stroke-linecap="round"/></g></svg></section>

<section class="d-hard pn"><div>${lab('It got hard')}<h2 class="d-l r">ngl, I didn’t have any idea it was going to be hard.</h2><p class="d-l pu r">nobody warned me.</p><p class="d-lab r">The beginner stage, in my own words</p><p class="d-m r">“I wan fold but dem no born me well, e no de normal to do.”</p></div><div class="d-first r">${dots}<img src="${root}images/${p.slug}/13-800.webp" srcset="${root}images/${p.slug}/13-800.webp 800w, ${root}images/${p.slug}/13-1200.webp 1200w" sizes="${B}" width="1218" height="1806" loading="lazy" alt="Two early drawings: a head with no face, and a cat whose ears are floating off">${tag('ouch.', 'cw')}</div></section>

<section class="d-build pn"><div class="d-top">${lab('Learning to build')}<h2 class="d-xl r">Learning<br>to build</h2><div class="r"><p>I quickly realized that illustration wasn’t just about making things look good. I had to understand how to build them.</p><p>I spent a lot of time experimenting with shapes, anchor points, curves and Boolean operations before I could confidently create what I imagined.</p></div></div>
<div class="d-three r">${['15', '16', '17', '18', '19', '20'].map((k) => pic(k, T)).join('')}</div></section>

<section class="d-pen pn"><div class="d-top">${lab('The pen tool')}<h2 class="d-xl r">The ${u('pen')}<br>tool</h2><div class="r"><p>The Pen Tool was easily one of the biggest hurdles. At first, controlling anchor points and curves felt unnecessarily difficult.</p><p>Eventually, repetition made it intuitive. Somewhere along the way, I stopped thinking about how to use it and started thinking about what I wanted to achieve with it. We soon became best friends.</p>${tag('practice!', 'cw')}</div></div>
<div class="d-steps r">${[['21', 'ugly curves'], ['22', 'getting cleaner'], ['23', 'several days later']].map(([k, t]) => `<div>${pic(k, T)}<p class="d-m">${t}</p></div>`).join('')}</div></section>

<section class="d-shapes pn"><div class="d-top">${lab('Early experiments')}<h2 class="d-xl pu r">First came<br>the shapes.</h2><div class="r">${tag('shapes first')}<p>Before the posters, cubes, spheres and pyramids taught me how light and form behave.</p></div></div>
<div class="d-four r">${['25', '26', '27', '28', '29', '30', '31', '32'].map((k) => pic(k, H)).join('')}</div></section>

<section class="d-proc pn"><div class="d-top">${lab('The process')}<h2 class="d-xl r">Sketch, outline,<br>colour.</h2><p class="lm r">Every piece started the same way: a rough sketch, a clean outline, then colour.</p></div>
<div class="d-pairs">${pair('33', '34', 81)}${pair('35', '36', 95)}${pair('37', '08', 94)}${pair('38', '39', 97)}</div></section>

<section class="d-deep pn"><div>${lab('Deep dive')}<h2 class="d-xl r">Four steps away.</h2><p class="r">From a loose outline to a finished isometric staircase: shape, shadow, type, and the colour that makes it pop.</p><p class="d-lab r">Drag to go from the sketch to the poster</p></div><div class="d-cmp r">${cmp}</div></section>

<section class="d-people pn"><div>${lab('People')}<h2 class="d-xl r">Faces, poses, &amp;&nbsp;people.</h2><p class="r">Characters carry the story. Shape by shape, I learned to give them attitude.</p>${tag('the attitude', 'cw')}</div><div class="d-cols c3 r">${['42', '05', '43', '45', '44', '04'].map((k) => pic(k, H)).join('')}</div></section>

<section class="d-type pn">${lab('Type &amp; image')}<h2 class="d-xl r">Where type meets image.</h2><div class="d-steps r">${['10', '46', '47'].map((k) => pic(k, T)).join('')}</div></section>

<section class="d-every pn">${lab('Everyday things')}<div class="d-joy"><h2 class="d-xl r">The beauty in everyday things.</h2>${tag('#tinyjoys')}</div><div class="d-cols c4 r">${['48', '52', '49', '53', '50', '09', '51', '54'].map((k) => pic(k, H)).join('')}</div></section>

<section class="d-vs pn">${lab('The difference')}<h2 class="d-xl r">Day 1 vs Day 100</h2><div class="d-duel r"><div>${pic('24', B)}<p>Day 1</p></div><div class="mid">${tag('glow up!', 'cw')}<svg viewBox="0 0 116 42" aria-hidden="true"><path d="M3 21h108M92 3l20 18-20 18" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="sun">${pic('60', B)}<p>Day 100</p></div></div></section>

<section class="d-wall pn">${lab('The wall')}<div class="d-joy"><h2 class="d-l r"><span>${u('Turned up')}</span> <em>every single day.</em></h2>${tag('and counting…')}</div>
<div class="d-grid">${wall.map((k) => `<img src="${root}assets/days/w/${k}.webp" width="420" height="${WALL[k][1]}" alt="${WALL[k][0]}" loading="lazy" decoding="async">`).join('')}</div></section>

<section class="d-jewels pn"><div class="d-cols c3 r">${['01', '55', '03', '56', '02', '57'].map((k) => pic(k, H)).join('')}</div><div>${lab('Some jewels')}<h2 class="d-xl r">Some ${u('jewels')}</h2><p class="r">A few pieces I am proudest of.</p>${tag('extremely proud!', 'cw')}</div></section>

<section class="d-fin pn"><div>${lab('The finale')}<h2 class="d-xl r">The finish line.</h2><p class="lm r">One hundred days, one hundred posters in the making, and one very big number.</p>${tag('we made it!')}</div><div class="d-sk r">${pic('58', B)}<p>The sketch</p></div></section>

<section class="d-learn pn">${lab('What I took away')}<h2 class="d-xl r">${u('Three')} things<br>I learned.</h2><div class="d-steps r">${[['01', 'Commit to long-term learning.', 'Showing up daily mattered more than feeling ready.'], ['02', 'Trust gradual progress.', 'Small improvements stack up quietly into real skill.'], ['03', 'Embrace the beginner stage.', 'The uncomfortable part is where the growth happens.']].map(([n, t, l]) => `<div><b>${n}</b><h3 class="d-m">${t}</h3><p>${l}</p></div>`).join('')}</div></section>

<section class="d-bright pn"><div class="d-tulip r">${pic('59', B)}</div><div>${lab('The bright side')}<h2 class="d-l r">Completing 100 days didn’t make me a finished illustrator, but it gave me the confidence to keep growing.</h2><p class="r">It taught me how to commit to long-term learning, trust gradual progress, and embrace the uncomfortable stage of being a beginner.</p>
<dl class="d-stats r"><div><dd>100</dd><dt>Days of learning</dt></div><div><dd>80+</dd><dt>Vector illustrations</dt></div><div><dd>2</dd><dt>Tools: Figma &amp; Illustrator</dt></div></dl></div></section>

<section class="d-end pn"><h2 class="d-xl r">Thank you.</h2><div class="r"><div class="d-me">${pic('07', H)}${tag('say hi!')}</div></div>${ends}</section>`;
}
