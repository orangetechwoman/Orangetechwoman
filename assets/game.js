// Slice the orange: a knife circles the fruit, tap when it crosses the marked slice. Tune the feel with these numbers.
const SPEED = 2.9, SPEED_UP = .15, SPEED_MAX = 7; // knife, radians a second: start, added per slice, limit
const WIDE = .29, NARROW = .16; // half width of the slice: first one, hardest one
const PERFECT = .07; // this close to the middle counts double
const DRIFT_FROM = 6, DRIFT = .5, DRIFT_MAX = 1.5; // after this many slices the marked piece starts sliding around the fruit: first pace, limit (radians a second)
const LIVES = 3;
const RANKS = [[0, 'Still unripe'], [5, 'Getting juicy'], [12, 'Fresh off the tree'], [20, 'Freshly squeezed'], [32, 'Certified Orange']]; // [points needed, title]

const TAU = Math.PI * 2, C = 200, R = 122;
const at = (a, r) => [C + Math.sin(a) * r, C - Math.cos(a) * r];
const wedge = (a, h, r) => { const [x, y] = at(a - h, r), [u, v] = at(a + h, r); return `M${C} ${C}L${x.toFixed(2)} ${y.toFixed(2)}A${r} ${r} 0 0 1 ${u.toFixed(2)} ${v.toFixed(2)}Z`; };

export default function game(root) {
  const $ = (s) => root.querySelector(s);
  const fruit = $('.g-fruit'), hole = $('.g-hole'), mark = $('.g-mark'), knife = $('.g-knife'), piece = $('.g-piece'), cut = $('.g-cut');
  const score = $('.g-score'), best = $('.g-best'), lives = $('.g-lives'), say = $('.g-say'), btn = $('.g-btn'), stage = $('.g-stage'), live = $('.g-live');
  let top = 0; try { top = +localStorage.getItem('slice-best') || 0; } catch (e) { /* private mode */ }
  let on = false, a = 0, dir = 1, v = SPEED, target = 0, half = WIDE, gone = 0, away = 0, pts = 0, hits = 0, left = LIVES, wait = 0, last = 0, lock = 0, drift = 0;

  const show = () => { score.textContent = String(pts).padStart(2, '0'); best.textContent = String(top).padStart(2, '0'); [...lives.children].forEach((o, i) => o.classList.toggle('off', i >= left)); };
  const pose = () => knife.setAttribute('transform', `rotate(${(a * 180 / Math.PI).toFixed(2)} ${C} ${C})`);
  const again = (el, c) => { el.classList.remove(c); void el.getBoundingClientRect(); el.classList.add(c); };
  const word = (t, good) => { say.textContent = t; say.classList.toggle('bad', !good); again(say, 'pop'); };

  function place() {
    half = Math.max(NARROW, WIDE - hits * .008);
    away = 1.7 + Math.random() * 3; gone = 0; // how far ahead of the knife the slice is
    target = a + dir * away;
    drift = hits < DRIFT_FROM ? 0 : Math.min(DRIFT_MAX, DRIFT + (hits - DRIFT_FROM) * .07) * (Math.random() < .5 ? -1 : 1); // towards or away from the knife
    mark.setAttribute('d', wedge(target, half, R + 7)); mark.style.display = '';
    hole.setAttribute('d', '');
    again(fruit, 'grow');
  }
  function begin() {
    pts = 0; hits = 0; left = LIVES; v = SPEED; dir = 1; on = true; wait = 0; last = 0;
    root.classList.add('playing'); root.classList.remove('over'); say.textContent = ''; show(); place(); requestAnimationFrame(tick);
  }
  function end() {
    on = false; lock = performance.now() + 700;
    const fresh = pts > top; if (fresh) { top = pts; try { localStorage.setItem('slice-best', top); } catch (e) { /* private mode */ } }
    const rank = RANKS.filter((r) => pts >= r[0]).pop()[1];
    mark.style.display = 'none'; root.classList.remove('playing'); root.classList.add('over'); show();
    say.textContent = rank; say.classList.remove('bad', 'pop'); btn.firstChild.textContent = 'Play again ';
    $('.g-hint').textContent = fresh ? `New best: ${pts}. Can you beat it?` : `You scored ${pts}. Your best is ${top}.`;
    live.textContent = `Game over. ${rank}. You scored ${pts}.`;
  }
  function miss(t) {
    left--; again(stage, 'shake'); word(t, false); show();
    if (left <= 0) return end();
    wait = .45; mark.style.display = 'none';
  }
  function hit(off) {
    const sweet = off < PERFECT; hits++; pts += sweet ? 2 : 1; v = Math.min(SPEED_MAX, v + SPEED_UP);
    word(sweet ? 'Perfect +2' : ['Sliced', 'Juicy', 'Clean', 'Sweet', 'Fresh'][hits % 5], true); show();
    // the piece leaves the same way as in the logo: a slice of the fruit, gone
    const t = ((target % TAU) + TAU) % TAU, d = wedge(t, half, R + 1);
    cut.setAttribute('d', d); hole.setAttribute('d', wedge(t, half, R + 3)); mark.style.display = 'none';
    piece.style.setProperty('--x', `${Math.sin(t) * 130}px`); piece.style.setProperty('--y', `${-Math.cos(t) * 130}px`); piece.style.setProperty('--r', `${dir * 70}deg`);
    again(piece, 'fly'); dir = -dir; wait = .34;
  }
  function tap() {
    if (!on) { if (performance.now() > lock) begin(); return; }
    if (wait > 0) return;
    const off = Math.abs(away - gone);
    off <= half + .03 ? hit(off) : miss(gone < away ? 'Too soon' : 'Too late');
  }
  function tick(now) {
    if (!on) return;
    const dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
    a += dir * v * dt * (wait > 0 ? .35 : 1); pose();
    if (wait > 0) { wait -= dt; if (wait <= 0) place(); } else {
      gone += v * dt;
      if (drift) { away += drift * dt; target = a + dir * (away - gone); mark.setAttribute('d', wedge(target, half, R + 7)); }
      if (gone > away + half + .12) miss('Missed it');
    }
    requestAnimationFrame(tick);
  }

  stage.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); tap(); });
  btn.addEventListener('click', () => { if (!on) begin(); });
  document.addEventListener('keydown', (e) => {
    if ((e.code !== 'Space' && e.code !== 'Enter') || e.repeat || /^(A|BUTTON|INPUT|TEXTAREA)$/.test(e.target.tagName) && !on) return;
    e.preventDefault(); tap();
  });
  document.addEventListener('visibilitychange', () => { last = 0; });
  show(); pose();
  root.gameState = () => ({ on, gap: away - gone, half, v, wait, pts, left, hits });
}
