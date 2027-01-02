// Verse case study: the BVN slides as a stack of cards, the how-to as a story that plays by itself, the wall, and arrows for the rows
const all = (s, el = document) => [...el.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion: reduce)').matches;

all('[data-deck]').forEach((deck) => {
  const cards = all('.stamp', deck), btn = deck.parentElement.querySelector('.vs-next'); let busy = false;
  const lay = () => cards.forEach((c, i) => { c.style.setProperty('--i', i); c.inert = i > 0; }); lay();
  btn.addEventListener('click', () => { if (busy) return; busy = true; const c = cards.shift(); cards.push(c); c.classList.add('off'); cards.slice(0, -1).forEach((x, i) => x.style.setProperty('--i', i)); setTimeout(() => { c.classList.remove('off'); lay(); busy = false; }, still ? 0 : 380); });
});

all('[data-how]').forEach((how) => {
  const s = all('.vs-s', how), bars = all('.vs-bars i', how), btns = all('.vs-tell button', how); let at = 0, seen = false, auto = !still, t = 0;
  const show = (n) => { at = n; s.forEach((x, i) => { x.classList.toggle('on', i === n); x.inert = i !== n; }); bars.forEach((b, i) => { b.className = i < n ? 'was' : i === n ? 'now' : ''; }); btns.forEach((b, i) => (i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'))); };
  const tick = () => { clearTimeout(t); const run = auto && seen; how.classList.toggle('run', run); if (run) t = setTimeout(() => { show((at + 1) % s.length); tick(); }, 3200); };
  show(0); btns.forEach((b, i) => b.addEventListener('click', () => { auto = false; show(i); tick(); }));
  s.forEach((x) => x.addEventListener('click', () => { auto = false; tick(); })); // it is being looked at up close
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; tick(); }, { threshold: .35 }).observe(how.querySelector('.vs-story'));
});

all('[data-row]').forEach((row) => {
  const nav = row.parentElement.querySelector('.vs-nav'); if (!nav) return; const [back, next] = all('button', nav);
  const set = () => { back.disabled = row.scrollLeft < 8; next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8; };
  nav.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) row.scrollBy({ left: b.dataset.go * row.clientWidth * .6, behavior: still ? 'auto' : 'smooth' }); });
  row.addEventListener('scroll', set, { passive: true }); addEventListener('resize', set); set();
});

// The wall: each tile pushes its design out with the next one, in its own time (data-at: seconds in a 14 second loop). Directions turn around each time. The clock stops while it is off screen
all('[data-wall]').forEach((wall) => {
  const LOOP = 14, far = { up: [0, 100], down: [0, -100], left: [100, 0], right: [-100, 0] }, EASE = 'cubic-bezier(.76, 0, .24, 1)', mark = wall.querySelector('.vw-m');
  const tiles = all('[data-set]', wall).map((el) => ({ el, set: el.dataset.set.split(' '), at: el.dataset.at.split(' ').map(Number), dur: el.dataset.dur * 1000, now: el.firstElementChild, n: 0 }));
  if (still || !('IntersectionObserver' in window) || !tiles[0].el.animate) return;
  const ref = wall.querySelector('.vw-b img'), first = ref.src, base = first.slice(0, first.lastIndexOf('/') + 1);
  const load = (x) => { const im = new Image(); im.alt = ''; im.draggable = false; im.src = `${base}${x.set[(x.n + 1) % x.set.length]}-${x.el.classList.contains('vw-b') ? 800 : 480}.${ref.currentSrc.endsWith('.avif') ? 'avif' : 'webp'}`; x.next = document.createElement('div'); x.next.append(im); x.ready = false; im.decode().catch(() => {}).then(() => { x.ready = true; }); };
  const push = (x) => {
    const s = x.n % 2 ? -1 : 1, [h, v] = far[x.el.dataset.from].map((z) => z * s), o = { duration: x.dur, easing: EASE, fill: 'both' }, old = x.now, neu = x.next; x.el.append(neu); x.now = neu; x.n += 1; x.busy = true;
    old.animate([{ transform: 'none' }, { transform: `translate(${-h}%, ${-v}%)` }], o); const a = neu.animate([{ transform: `translate(${h}%, ${v}%)` }, { transform: 'none' }], o); a.onfinish = () => { a.cancel(); old.remove(); x.busy = false; load(x); };
  };
  const due = (x) => Math.floor(x.n / x.at.length) * LOOP + x.at[x.n % x.at.length]; let clock = 0, was = 0, raf = 0, spin = 3.1, seen = false;
  const tick = (now) => {
    clock += Math.min(now - was, 100) / 1000; was = now;
    tiles.forEach((x) => { if (x.next && x.ready && !x.busy && clock >= due(x)) push(x); });
    if (clock >= spin) { spin += 4.667; mark.animate([{ transform: 'none' }, { transform: 'rotate(360deg)' }], { duration: 1100, easing: EASE }); }
    raf = requestAnimationFrame(tick);
  };
  new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; cancelAnimationFrame(raf); if (!seen) return; ref.decode().catch(() => {}).then(() => { if (!seen) return; cancelAnimationFrame(raf); tiles.forEach((x) => { if (!x.next) load(x); }); was = performance.now(); raf = requestAnimationFrame(tick); }); }, { threshold: .3 }).observe(wall);
});
