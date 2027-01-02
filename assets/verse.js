// Verse case study: the BVN slides as a stack of cards, the how-to as a story that plays by itself, and arrows for the rows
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

// The wall: every 2.6 seconds each tile pushes its design out with the next one, one tile after the other. Directions turn around each time. Only while it is on screen
all('[data-wall]').forEach((wall) => {
  const tiles = all('[data-set]', wall).map((el, i) => ({ el, i, set: el.dataset.set.split(' '), now: el.firstElementChild })), mark = wall.querySelector('.vw-m'), far = { up: [0, 100], down: [0, -100], left: [100, 0], right: [-100, 0] }, EASE = 'cubic-bezier(.76, 0, .24, 1)';
  if (still || !('IntersectionObserver' in window) || !tiles[0].el.animate) return;
  const first = wall.querySelector('img').src, base = first.slice(0, first.lastIndexOf('/') + 1); let n = 0, seen = false, t = 0;
  const load = (r) => tiles.forEach((x) => { const im = new Image(); im.alt = ''; im.draggable = false; im.src = `${base}${x.set[r]}-${x.el.classList.contains('vw-b') ? 800 : 480}.${document.querySelector('.vw-a img').currentSrc.endsWith('.avif') ? 'avif' : 'webp'}`; x.next = document.createElement('div'); x.next.append(im); x.ready = im.decode().catch(() => {}); });
  const turn = async () => {
    if (!seen) return; await Promise.all(tiles.map((x) => x.ready)); if (!seen) return; n = (n + 1) % 5;
    tiles.forEach((x) => { const [h, v] = far[x.el.dataset.from].map((z) => (n % 2 ? z : -z)), o = { duration: 850, delay: x.i * 110, easing: EASE, fill: 'both' }, old = x.now, neu = x.next; neu.style.transform = `translate(${h}%, ${v}%)`; x.el.append(neu);
      old.animate([{ transform: 'none' }, { transform: `translate(${-h}%, ${-v}%)` }], o); const a = neu.animate([{ transform: `translate(${h}%, ${v}%)` }, { transform: 'none' }], o); a.onfinish = () => { neu.style.transform = ''; a.cancel(); old.remove(); }; x.now = neu; });
    mark.animate([{ transform: 'none' }, { transform: 'rotate(360deg)' }], { duration: 1100, delay: 200, easing: EASE });
    clearTimeout(t); t = setTimeout(() => { load((n + 1) % 5); t = setTimeout(turn, 900); }, 1700);
  };
  let begun = false;
  new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; if (seen && !begun) { begun = true; load(1); } clearTimeout(t); if (seen) t = setTimeout(turn, 1000); }, { threshold: .3 }).observe(wall);
});
