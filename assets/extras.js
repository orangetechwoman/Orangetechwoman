// What the pieces beside "The peel" do when touched (markup: _build/extras.mjs)
const d = document, q = (s, r = d) => r.querySelector(s), all = (s, r = d) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ctx; const audio = () => { const A = window.AudioContext || window.webkitAudioContext; if (!ctx && A) { ctx = new A(); ctx.master = ctx.createDynamicsCompressor(); ctx.master.connect(ctx.destination); } if (ctx && ctx.resume) ctx.resume(); return ctx; };
const seen = (el, fn) => new IntersectionObserver((e) => fn(e[e.length - 1].isIntersecting), { threshold: .35 }).observe(el);

// 100 days: tap a day, see the drawing
const wall = q('.x-days');
if (wall) { const card = q('.xd-card', wall), im = q('img', card); wall.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return; all('button', wall).forEach((x) => x.setAttribute('aria-pressed', x === b));
  q('.xd-n', card).textContent = b.dataset.n; q('strong', card).textContent = b.dataset.t; q('em', card).textContent = b.dataset.l; card.classList.toggle('draw', !b.dataset.src); if (b.dataset.src) im.src = b.dataset.src;
}); }

// Shoplamy: OK opens another window. So does Also OK
const y = q('.x-y2k');
if (y) { const says = ['More pink.', 'Bigger shadow!', 'Disco ball detected.', '40% OFF!!!', 'Are you sure? Yes.', 'Your sign to stack up.', 'Gingham loaded.']; let n = 0;
  y.addEventListener('click', (e) => {
    const x = e.target.closest('.y-pop button'); if (x) { x.closest('.y-pop').remove(); return; } if (!e.target.closest('.y-btns button')) return;
    const p = d.createElement('div'); p.className = 'y-win y-pop'; p.setAttribute('role', 'status'); p.style.cssText = `--l:${4 + (n * 23) % 48}%;--t:${3 + (n * 17) % 62}%`; p.innerHTML = '<p class="y-bar"><b></b><button type="button" aria-label="Close">×</button></p><p></p>'; q('b', p).textContent = `message_${n + 1}`; p.lastChild.textContent = says[n % says.length]; n++; y.append(p);
    const open = all('.y-pop', y); if (open.length > 7) open[0].remove();
  }); }

// Naija Nostalgia: petrol in, keg back, lid on, pull, on. Loops while it is on screen (looks: .x-gen in extras.css)
const gn = q('.x-gen');
if (gn) { const STEPS = [[0, 900], [1, 2900], [2, 1750], [3, 1250], [4, 1050], [5, 5600], [6, 1100]], b = q('.snd-btn', gn); let i = 0, timer = 0, loud = false, stop = null, kit = null;
  const hush = () => { if (stop) { stop(); stop = null; } };
  const hear = (s) => { if (s !== 4 && s !== 5) hush(); if (!loud || !kit || !ctx) return; const t = ctx.currentTime + .03, { hiss, tone } = kit, o = ctx.master;
    if (s === 1) for (let k = 0; k < 15; k++) { const w = t + .3 + k * .17; tone(ctx, o, w, { f: 170 + (k % 3) * 34 + k * 7, f2: 330 + k * 12, g: .3, a: .01, d: .08 }); if (k % 2) hiss(ctx, o, w, { type: 'lowpass', f: 900, f2: 500, g: .07, a: .03, d: .12 }); }
    if (s === 2) [1.32, 1.46].forEach((w, k) => { tone(ctx, o, t + w, { type: 'triangle', f: 150, f2: 82, g: k ? .14 : .4, a: .002, d: .12 }); hiss(ctx, o, t + w, { f: 500, q: 1, g: k ? .06 : .2, a: .001, d: .05 }); });
    if (s === 3) [[.9, 1], [1.01, .4]].forEach(([w, v]) => { tone(ctx, o, t + w, { f: 1240, f2: 1180, g: .13 * v, a: .001, d: .16 }); tone(ctx, o, t + w, { type: 'triangle', f: 420, f2: 300, g: .3 * v, a: .001, d: .07 }); });
    if (s === 4) stop = kit.default(ctx, gn, 'gen'); };
  const go = () => { gn.dataset.s = STEPS[i][0]; hear(STEPS[i][0]); timer = setTimeout(() => { i = (i + 1) % STEPS.length; go(); }, STEPS[i][1]); };
  const off = () => { clearTimeout(timer); timer = 0; hush(); i = 0; gn.dataset.s = 0; };
  if (calm) gn.dataset.s = 5; else { let vis = false; const run = () => { if (vis && !d.hidden) { if (!timer) go(); } else off(); }; seen(gn, (v) => { vis = v; run(); }); d.addEventListener('visibilitychange', run); }
  b.addEventListener('click', () => { loud = !loud; b.setAttribute('aria-pressed', loud); if (!loud) return hush(); if (audio()) import('./sound.js').then((m) => { kit = m; if (loud && gn.dataset.s === '5' && !stop) stop = m.default(ctx, gn, 'gen'); }); }); }

// AFRIKA: four instruments, eight beats
const bt = q('.x-beat');
if (bt) { const pads = [0, 1, 2, 3].map((r) => all(`[data-r="${r}"]`, bt)), names = all('.xa-mask b', bt), play = q('.xa-play', bt); let t = 0, i = 0, kit = null;
  const hit = (r, at) => { const c = ctx, o = c.master; if (!kit) return;
    if (r === 0) kit.KITS.drum.hit(c, o, at, [0, 3, 1][i % 3]);
    if (r === 1) { kit.hiss(c, o, at, { f: 6200, f2: 4200, q: .7, g: .3, a: .012, d: .07 }); kit.hiss(c, o, at + .07, { f: 7400, q: .8, g: .12, a: .006, d: .05 }); }
    if (r === 2) { kit.tone(c, o, at, { f: i % 2 ? 210 : 98, f2: i % 2 ? 170 : 58, g: .75, a: .002, d: i % 2 ? .13 : .3 }); kit.hiss(c, o, at, { f: 1300, f2: 500, q: .9, g: .3, a: .001, d: .04 }); }
    if (r === 3) for (let k = 0; k < 5; k++) kit.hiss(c, o, at + k * .016, { f: 3000 + k * 620, q: 5, g: .15, a: .001, d: .022 }); };
  const step = () => { pads.forEach((p, r) => { p.forEach((x, n) => x.classList.toggle('now', n === i)); if (p[i].getAttribute('aria-pressed') === 'true') hit(r, ctx.currentTime + .02); }); if (i % 2 === 0) { const b = names[(i / 2) % 3]; b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 130); } i = (i + 1) % 8; };
  const stop = () => { clearInterval(t); t = 0; i = 0; play.setAttribute('aria-pressed', 'false'); play.textContent = 'Make noise'; all('.now', bt).forEach((x) => x.classList.remove('now')); };
  play.addEventListener('click', () => { if (t) return stop(); if (!audio()) return; play.setAttribute('aria-pressed', 'true'); play.textContent = 'Shh'; t = setInterval(step, 235); step(); if (!kit) import('./sound.js').then((m) => { kit = m; }); });
  bt.addEventListener('click', (e) => { const p = e.target.closest('[data-r]'); if (p) p.setAttribute('aria-pressed', p.getAttribute('aria-pressed') !== 'true'); });
  seen(bt, (v) => { if (!v && t) stop(); }); d.addEventListener('visibilitychange', () => { if (d.hidden && t) stop(); }); }

// Fresh Cookie Lab ads: a story. Tap right or left; it moves on by itself while you can see it
const st = q('.x-story');
if (st) { const s = all('.xs-s', st), bars = all('.xs-bars b', st), bag = q('.xs-bag', st), LEN = 3800; let n = 0, p = 0, vis = false, last = 0;
  const go = (k) => { n = (k + s.length) % s.length; p = 0; s.forEach((x, i) => { x.classList.toggle('on', i === n); x.setAttribute('aria-hidden', i !== n); }); draw(); }, draw = () => bars.forEach((b, i) => b.style.setProperty('--p', (i < n ? 100 : i > n ? 0 : calm ? 100 : p * 100) + '%'));
  q('.xs-next', st).addEventListener('click', () => go(n + 1)); q('.xs-prev', st).addEventListener('click', () => go(n - 1));
  q('.xs-cart', st).addEventListener('click', () => { const b = q('b', bag); b.textContent = +b.textContent + 1; bag.classList.remove('hop'); void bag.offsetWidth; bag.classList.add('hop'); });
  const tick = (now) => { if (!vis) return; p += Math.min(60, now - last) / LEN; last = now; if (p >= 1) go(n + 1); else draw(); requestAnimationFrame(tick); };
  draw(); if (!calm) seen(st, (v) => { if (v && !vis) { vis = true; last = performance.now(); requestAnimationFrame(tick); } vis = v; }); }

// the full-width moments: the light switch, and the line that turns the right way up
all('[data-in]').forEach((el) => calm ? el.classList.add('in') : new IntersectionObserver((e) => { const v = e[e.length - 1]; if (v.intersectionRatio > .55) el.classList.add('in'); else if (!v.isIntersecting) el.classList.remove('in'); }, { threshold: [0, .6] }).observe(el));
