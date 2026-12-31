// Level 1, slice the orange: a knife circles the fruit, tap when it crosses the marked slice. Level 2, make juice: drop your slices into the blender, then tap fast. Tune the feel with these numbers.
const SPEED = 2.9, SPEED_UP = .15, SPEED_MAX = 7; // knife, radians a second: start, added per slice, limit
const WIDE = .29, NARROW = .16; // half width of the slice: first one, hardest one
const PERFECT = .07; // this close to the middle counts double
const DRIFT_FROM = 6, DRIFT = .5, DRIFT_MAX = 1.5; // after this many slices the marked piece starts sliding around the fruit: first pace, limit (radians a second)
const LIVES = 3;
const RANKS = [[0, 'Still unripe'], [5, 'Getting juicy'], [12, 'Fresh off the tree'], [20, 'Freshly squeezed'], [32, 'Certified Orange'], [50, 'Juice boss']]; // [points needed, title]

const NEED = 10, MOST = 15; // slices that open level 2, and the most it uses
const SWING = 1.7, SWING_UP = .11, MOUTH = 54, SWEET = 15; // slice swinging over the blender: pace, added per slice, how far from the middle still goes in, how close is perfect
const TAPS = 14; // taps to blend

const TAU = Math.PI * 2, C = 200, R = 122;
const at = (a, r) => [C + Math.sin(a) * r, C - Math.cos(a) * r];
const wedge = (a, h, r) => { const [x, y] = at(a - h, r), [u, v] = at(a + h, r); return `M${C} ${C}L${x.toFixed(2)} ${y.toFixed(2)}A${r} ${r} 0 0 1 ${u.toFixed(2)} ${v.toFixed(2)}Z`; };

export default function game(root) {
  const $ = (s) => root.querySelector(s);
  const fruit = $('.g-fruit'), hole = $('.g-hole'), mark = $('.g-mark'), knife = $('.g-knife'), piece = $('.g-piece'), cut = $('.g-cut');
  const score = $('.g-score'), best = $('.g-best'), lives = $('.g-lives'), say = $('.g-say'), btn = $('.g-btn'), juicer = $('.g-juicer'), hint = $('.g-hint'), title = $('.g-title'), hang = $('.g-hang'), pile = $('.g-pile'), blend = $('.g-blend'), juice = $('.g-juice'), pour = $('.g-pour'), NS = 'http://www.w3.org/2000/svg', stage = $('.g-stage'), live = $('.g-live');
  let top = 0; try { top = +localStorage.getItem('slice-best') || 0; } catch (e) { /* private mode */ }
  let on = false, a = 0, dir = 1, v = SPEED, target = 0, half = WIDE, gone = 0, away = 0, pts = 0, hits = 0, left = LIVES, wait = 0, last = 0, lock = 0, drift = 0, mode = 'slice', slices = 0;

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
    mode = 'slice'; root.classList.remove('two', 'glass', 'blending'); title.textContent = 'Slice the orange'; juicer.hidden = true; hint.textContent = `Get ${NEED} slices to make juice.`;
    pts = 0; hits = 0; left = LIVES; v = SPEED; dir = 1; on = true; wait = 0; last = 0;
    root.classList.add('playing'); root.classList.remove('over'); say.textContent = ''; show(); place(); requestAnimationFrame(tick);
  }
  function end() {
    on = false; lock = performance.now() + 700;
    const fresh = pts > top; if (fresh) { top = pts; try { localStorage.setItem('slice-best', top); } catch (e) { /* private mode */ } }
    const rank = RANKS.filter((r) => pts >= r[0]).pop()[1];
    mark.style.display = 'none'; root.classList.remove('playing'); root.classList.add('over'); show();
    say.textContent = rank; say.classList.remove('bad', 'pop'); btn.firstChild.textContent = 'Play again ';
    slices = hits; juicer.hidden = hits < NEED;
    hint.textContent = mode === 'slice' && hits >= NEED ? `${hits} slices, enough for juice.` : mode === 'slice' ? `${hits} of ${NEED} slices. ${NEED} opens the juice level.` : fresh ? `New best: ${pts}. Can you beat it?` : `You scored ${pts}. Your best is ${top}.`;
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
    hint.textContent = hits < NEED ? `${hits} of ${NEED} slices` : `${hits} slices. Keep going, or make juice.`; juicer.hidden = hits < NEED;
    // the piece leaves the same way as in the logo: a slice of the fruit, gone
    const t = ((target % TAU) + TAU) % TAU, d = wedge(t, half, R + 1);
    cut.setAttribute('d', d); hole.setAttribute('d', wedge(t, half, R + 3)); mark.style.display = 'none';
    piece.style.setProperty('--x', `${Math.sin(t) * 130}px`); piece.style.setProperty('--y', `${-Math.cos(t) * 130}px`); piece.style.setProperty('--r', `${dir * 70}deg`);
    again(piece, 'fly'); dir = -dir; wait = .34;
  }
  // ---------- Level 2 ----------
  let stock = 0, used = 0, inJar = 0, fell = 0, phase = 0, x = 0, y = 0, vy = 0, rot = 0, vx = 0, air = false, blended = 0, fill = 0, busy = 0, now2 = 0;
  const slice = (into, px, py, r, k) => { const g = document.createElementNS(NS, 'g'), i = document.createElementNS(NS, 'g'), u = document.createElementNS(NS, 'use'); u.setAttribute('href', '#gSlice'); u.setAttribute('transform', `scale(${k}) translate(-200 -138)`); g.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${r.toFixed(1)})`); i.append(u); g.append(i); into.append(g); };
  const level = (g, from, to, f) => { g.style.transform = `translateY(${(from + (to - from) * f).toFixed(1)}px)`; };
  function juiceTime() {
    if (Math.max(hits, slices) < NEED) return;
    stock = Math.min(MOST, Math.max(hits, slices)); hits = slices = 0; on = true; mode = 'drop'; used = inJar = fell = blended = fill = 0; phase = Math.random() * TAU; air = false; busy = .5; last = 0;
    pile.textContent = hang.textContent = ''; level(juice, 316, 316, 0); pile.style.opacity = 1; mark.style.display = 'none'; juicer.hidden = true;
    root.classList.remove('over', 'glass', 'blending'); root.classList.add('playing', 'two'); title.textContent = 'Make the juice'; say.textContent = ''; next2(); word('Juice time', true); live.textContent = 'Level two. Drop your slices into the blender.';
    requestAnimationFrame(tick2);
  }
  function next2() {
    hang.textContent = ''; air = false; rot = 0; y = 58; vy = 0;
    const n = stock - used; hint.textContent = n > 0 ? `Tap to drop it in the blender. ${n} ${n === 1 ? 'slice' : 'slices'} left.` : '';
    if (n <= 0) return inJar ? toBlend() : finish2();
    slice(hang, 0, 0, 0, .62);
  }
  function toBlend() { mode = 'blend'; root.classList.add('blending'); hint.textContent = 'Now tap fast to blend.'; word('Tap tap tap', true); busy = .35; }
  function drop() { air = true; vy = 60; vx = 0; used++; }
  function land() {
    const off = Math.abs(x - 200);
    if (off > MOUTH) { fell++; again(stage, 'shake'); word('Splat', false); vx = (x < 200 ? -1 : 1) * 150; vy = -190; air = 'off'; return; }
    const sweet = off < SWEET, row = Math.floor(inJar / 4), col = inJar % 4; pts += sweet ? 2 : 1; inJar++; show(); word(sweet ? 'Perfect +2' : ['Plop', 'In', 'Nice', 'Splash'][inJar % 4], true);
    slice(pile, 172 + col * 19 + (row % 2) * 5, 292 - row * 27, (col * 67 + row * 41) % 360, .4); again(blend, 'bump'); next2();
  }
  function finish2() {
    const f = inJar / stock, full = inJar && !fell; if (full) pts += 5;
    root.classList.remove('blending'); mode = 'done'; on = false; lock = performance.now() + 900;
    if (inJar) { root.classList.add('glass'); level(pour, 366, 366, 0); requestAnimationFrame(() => requestAnimationFrame(() => level(pour, 366, 150, .25 + f * .75))); }
    end(); hint.textContent = inJar ? `${full ? 'A full glass, +5. ' : `${inJar} of ${stock} slices made it. `}${hint.textContent}` : 'Everything landed on the floor.';
    juicer.hidden = true;
  }
  function tap2() {
    if (busy > 0) return;
    if (mode === 'drop') { if (!air) drop(); return; }
    if (mode === 'blend') { blended++; fill = Math.min(1, blended / TAPS); again(blend, 'buzz'); level(juice, 316, 316 - 150 * (.3 + .7 * inJar / stock), fill); pile.style.opacity = 1 - fill * fill; [...pile.children].forEach((u) => { u.firstChild.style.transform = `translate(${Math.random() * 24 - 12}px, ${Math.random() * 24 - 12}px) rotate(${Math.random() * 360}deg)`; }); if (fill >= 1) { busy = 9; setTimeout(finish2, 650); } }
  }
  function tick2(now) {
    if (mode !== 'drop' && mode !== 'blend') return;
    const dt = last ? Math.min(.04, (now - last) / 1000) : 0; last = now; if (busy > 0) busy -= dt;
    if (mode === 'drop') {
      if (!air) { phase += (SWING + used * SWING_UP) * dt; x = 200 + Math.sin(phase) * 142; rot = Math.cos(phase) * -16; } else { vy += 1500 * dt; y += vy * dt; x += vx * dt; rot += (air === 'off' ? 420 : 40) * dt; }
      hang.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`);
      if (air === true && y > (Math.abs(x - 200) > MOUTH ? 128 : 176)) land(); else if (air === 'off' && y > 470) next2();
    }
    requestAnimationFrame(tick2);
  }

  function tap() {
    if (mode === 'drop' || mode === 'blend') return tap2();
    if (!on) { if (performance.now() > lock) begin(); return; }
    if (wait > 0) return;
    const off = Math.abs(away - gone);
    off <= half + .03 ? hit(off) : miss(gone < away ? 'Too soon' : 'Too late');
  }
  function tick(now) {
    if (!on || mode !== 'slice') return;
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
  btn.addEventListener('click', () => { if (!on) begin(); }); juicer.addEventListener('click', juiceTime);
  document.addEventListener('keydown', (e) => {
    if ((e.code !== 'Space' && e.code !== 'Enter') || e.repeat || /^(A|BUTTON|INPUT|TEXTAREA)$/.test(e.target.tagName) && !on) return;
    e.preventDefault(); tap();
  });
  document.addEventListener('visibilitychange', () => { last = 0; });
  show(); pose();
  root.gameState = () => ({ on, mode, gap: away - gone, half, v, wait, pts, left, hits, x, air, busy, used, inJar, stock });
}
