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

// Fresh Cookie Lab: posts and the quiz swipe, with arrows for a mouse and dots that follow
all('[data-swipe]').forEach((t) => { const box = t.closest('.fs-post, .fs-strip'), dots = all('.fs-dots i', box), go = all('[data-go]', box); let raf = 0;
  const step = () => (t.children[1] ? t.children[1].offsetLeft - t.children[0].offsetLeft : t.clientWidth);
  const see = () => { raf = 0; const at = Math.round(t.scrollLeft / step()), end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4; dots.forEach((d, i) => d.classList.toggle('on', i === at)); if (go[0]) { go[0].disabled = t.scrollLeft < 4; go[1].disabled = end; } };
  go.forEach((b) => b.addEventListener('click', () => t.scrollBy({ left: b.dataset.go * step() * Math.max(1, Math.floor(t.clientWidth / step() - .4)), behavior: 'smooth' })));
  t.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(see); }, { passive: true }); addEventListener('resize', see); see();
});
