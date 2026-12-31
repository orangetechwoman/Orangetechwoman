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
all('[data-swipe]').forEach((t) => { const box = t.closest('.fs-post, .fs-strip, .fs-card'), dots = all('.fs-dots i', box), go = all('[data-go]', box); let raf = 0;
  const step = () => (t.children[1] ? t.children[1].offsetLeft - t.children[0].offsetLeft : t.clientWidth);
  const see = () => { raf = 0; const at = Math.round(t.scrollLeft / step()), end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4; dots.forEach((d, i) => d.classList.toggle('on', i === at)); if (go[0]) { go[0].disabled = t.scrollLeft < 4; go[1].disabled = end; } };
  go.forEach((b) => b.addEventListener('click', () => t.scrollBy({ left: b.dataset.go * step() * Math.max(1, Math.floor(t.clientWidth / step() - .4)), behavior: 'smooth' })));
  t.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(see); }, { passive: true }); addEventListener('resize', see); see();
});

// The other designs: a still grid of windows, five across on a computer and three on phones and tablets (three everywhere when there are only four or five designs, so something can still move). One after another each window pushes its design out and the next one in, from a different side every time; then they all rest.
// Every design takes its turn. The wall stops while it is off screen, while a design is open, and while somebody points at it. Less motion: the plain grid stays.
if (!calm) all('.gallery .gal, .fs-wall').forEach((gal) => {
  const slots = all('.slot', gal), N = slots.length, MOVE = 760, STEP = 230, REST = 1500, SIDES = [[1, 0], [0, -1], [-1, 0], [0, 1]]; // MOVE: one push, STEP: gap between windows, REST: pause after each round (ms)
  if (N < 4) return;
  const phone = matchMedia('(max-width: 700px)'), wide = matchMedia('(min-width: 1001px)'), box = d.createElement('div'); let wins = [], queue = [], on = false, over = false, timer = 0, round = 0, order = [], at = 0;
  box.className = 'wins'; box.style.setProperty('--ar', slots[0].style.getPropertyValue('--ar') || '4/5'); gal.after(box); gal.hidden = true;
  const wait = (ms) => { clearTimeout(timer); timer = setTimeout(step, ms); };
  const ready = (s) => { const i = q('img', s); i.loading = 'eager'; return i.complete && i.naturalWidth; };
  const build = () => {
    const COLS = wide.matches ? (N > 5 ? 5 : 3) : 3, rows = Math.max(1, Math.min(phone.matches ? 3 : 2, Math.ceil(N / COLS) - 1)); box.style.setProperty('--cols', COLS); box.style.setProperty('--rows', rows); if (wins.length === rows * COLS) return;
    clearTimeout(timer); slots.forEach((s) => { s.getAnimations().forEach((a) => a.cancel()); gal.append(s); }); box.textContent = ''; queue = [...slots];
    wins = Array.from({ length: rows * COLS }, () => { const w = d.createElement('div'); w.className = 'win'; box.append(w); return w; }); order = mix(); at = 0; wait(100);
  };
  // a new order each round, never starting where the last one ended
  const mix = () => { const o = wins.map((_, i) => i); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } if (order.length && o[0] === order[order.length - 1]) o.reverse(); return o; };
  function step() {
    if (!on || over || d.hidden || q('dialog[open]')) return wait(350);
    if (at >= order.length) { at = 0; round++; order = mix(); return wait(REST); }
    const n = queue.findIndex(ready); if (n < 0) return wait(250); // the next picture is still on its way
    const w = wins[order[at++]], next = queue.splice(n, 1)[0], old = w.lastElementChild, [x, y] = SIDES[(order[at - 1] + round) % 4], ease = { duration: MOVE, easing: 'cubic-bezier(.7, 0, .16, 1)', fill: 'both' };
    w.append(next); next.animate([{ transform: `translate(${x * 101}%, ${y * 101}%)` }, { transform: 'none' }], ease);
    if (old) { old.animate([{ transform: 'none' }, { transform: `translate(${-x * 101}%, ${-y * 101}%)` }], ease).onfinish = (e) => { if (old.parentNode === w && w.lastElementChild !== old) { gal.append(old); e.target.cancel(); queue.push(old); } }; }
    wait(STEP);
  }
  box.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') over = true; }); box.addEventListener('pointerleave', () => { over = false; }); box.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) over = true; }); box.addEventListener('focusout', () => { over = false; });
  new IntersectionObserver((es) => { on = es[es.length - 1].isIntersecting; }, { threshold: .2 }).observe(box);
  build(); [phone, wide].forEach((m) => m.addEventListener('change', build));
});

// Platter: December's doors open when the calendar comes into view, and the old TV changes channel by itself
all('.pc-cal').forEach((c) => { if (calm) return; const o = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { c.classList.add('go'); o.disconnect(); } }, { threshold: .25 }); o.observe(c); });
all('.pc-tv').forEach((tv) => { const ch = all('.pc-ch', tv), dots = all('.pc-knobs i', tv), scr = q('.pc-scr', tv); let at = 0, on = false, over = false, t = 0;
  const to = (n) => { ch[at].classList.remove('on'); ch[at].inert = true; at = n % ch.length; ch[at].classList.add('on'); ch[at].inert = false; dots.forEach((x, i) => x.classList.toggle('on', i === at)); if (!calm) { scr.classList.remove('sw'); void scr.offsetWidth; scr.classList.add('sw'); } };
  const tick = () => { clearTimeout(t); if (!calm) t = setTimeout(() => { const im = q('img', ch[(at + 1) % ch.length]); if (on && !over && !d.hidden && !q('dialog[open]') && im.complete && im.naturalWidth) to(at + 1); tick(); }, 2600); };
  all('img', tv).forEach((i) => { i.loading = 'eager'; }); q('.pc-next', tv).addEventListener('click', () => { to(at + 1); tick(); }); scr.addEventListener('pointerover', (e) => { over = e.pointerType === 'mouse'; }); scr.addEventListener('pointerleave', () => { over = false; });
  seen(scr, (v) => { on = v; }); tick();
});
// Fresh Cookie Lab: no arrows on a card when everything already fits
all('.fs-card').forEach((c) => { const t = q('.fs-track', c), see = () => c.classList.toggle('fits', t.scrollWidth <= t.clientWidth + 4); new ResizeObserver(see).observe(t); });
