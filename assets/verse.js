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
