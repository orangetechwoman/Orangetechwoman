// Home: a ball of designs. It turns by itself, can be dragged and thrown, and Shuffle whirls it round. Designs change over while they are behind the ball, so in the end every one comes past.
// Pictures: assets/pool (460px copies), order: _build/pool.json. No design is on the ball twice.
const mod = (a, n) => ((a % n) + n) % n;
export default function pool(root) {
  const d = document, stage = root.querySelector('.pool-stage'), data = JSON.parse(root.querySelector('script').textContent), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = data;
  const disc = d.createElement('div'), ball = d.createElement('div'), shade = d.createElement('div'), DEG = Math.PI / 180, FAR = 3; // FAR: how many radiuses away the eye is
  disc.className = 'ball-disc'; ball.className = 'ball'; shade.className = 'ball-shade'; stage.append(disc, ball, shade);
  let small = false, R = 0, gap = 13, W = 0, H = 0, tiles = [], rest = [], kind = '', yaw = 0, pitch = -.12, vy = 0, vp = 0, grow = calm ? 1 : .4, gv = 0, on = false, raf = 0, last = 0, drag = null, dealt = false, sy = scrollY;

  const dress = (i, t) => { i.t = t; i.el.t = t; i.pane.style.background = t.c; i.el.classList.remove('in'); i.im.removeAttribute('src'); i.src = false; };
  // Every tile is one pane of the ball: a row's panes meet edge to edge, then each is trimmed by half a gap all round, so the space between them is the same everywhere (cut on the inner pane, so it is drawn once and the ball turns smoothly). Pictures are cropped to fit.
  const shape = (i) => {
    const A = i.lat - i.dl / 2, B = i.lat + i.dl / 2, half = Math.PI / i.n, ra = R * Math.cos(A) * Math.cos(half), rb = R * Math.cos(B) * Math.cos(half), ya = R * Math.sin(A), yb = R * Math.sin(B);
    const L = Math.hypot(ra - rb, yb - ya), wa = R * Math.cos(A) * Math.sin(half), wb = R * Math.cos(B) * Math.sin(half), g = gap / 2, k = (wa - wb) / L, side = g * Math.hypot(1, k); // wa, wb: half widths at the bottom and top
    const W2 = Math.max(wa, wb), at = (y) => wb + k * y - side, t = at(g), u = at(L - g), P = [[W2 - t, g], [W2 + t, g], [W2 + u, L - g], [W2 - u, L - g]], rad = Math.min(R * .035, t * .7, u * .7);
    let path = ''; P.forEach((c, n) => { const to = (q) => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return `${(c[0] + (q[0] - c[0]) * rad / l).toFixed(1)} ${(c[1] + (q[1] - c[1]) * rad / l).toFixed(1)}`; }; path += `${n ? 'L' : 'M'}${to(P[(n + 3) % 4])}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${to(P[(n + 1) % 4])}`; });
    const e = i.el.style; e.width = W2 * 2 + 'px'; e.height = L + 'px'; e.margin = `${-L / 2}px 0 0 ${-W2}px`; i.pane.style.clipPath = `path('${path}Z')`;
    e.transform = `rotateY(${i.lon}rad) translate3d(0,${-(ya + yb) / 2}px,${(ra + rb) / 2}px) rotateX(${Math.atan2(ra - rb, yb - ya)}rad)`;
  };
  const load = (i) => { i.src = true; if (i.t.s) { i.im.src = i.t.s; return; } i.im.onerror = () => { i.im.onerror = null; i.im.src = `assets/pool/${i.t.f}.webp`; }; i.im.src = `assets/pool/${i.t.f}${small ? '-s' : ''}.avif`; };
  const size = () => {
    W = stage.clientWidth; H = stage.clientHeight; const phone = W < 700, D = phone ? Math.min(W * .84, 420) : Math.min(W * .94, H - 52), k = phone ? 'p' : 'd';
    R = D / 2 * Math.sqrt((FAR + 1) ** 2 - 1) / FAR; // the radius that looks D wide from there
    gap = phone ? 9 : 13; small = phone || R * .6 * Math.min(devicePixelRatio || 1, 3) < 330; // panes are small on phones and plain screens: they take the light copies
    if (k !== kind) {
      kind = k; ball.textContent = ''; tiles = []; let at = 0;
      const rows = phone ? 2 : 3, dl = (phone ? 32 : 24) * DEG; // rows above and below the middle one, and how tall a row is
      for (let r = -rows; r <= rows; r++) {
        const lat = r * dl, n = Math.max(5, Math.round(2 * Math.PI * Math.cos(lat) / (.84 * dl)));
        for (let j = 0; j < n; j++) { const el = d.createElement('div'), pane = d.createElement('span'), im = new Image(); el.className = 'pt'; im.alt = ''; im.decoding = 'async'; im.draggable = false; im.onload = () => el.classList.add('in'); pane.append(im); el.append(pane); tiles.push({ el, pane, im, lat, dl, n, lon: (j + (r % 2 ? .5 : 0)) / n * 2 * Math.PI, shown: false }); }
      }
      // neighbours in the list come from different projects, so deal them out in order, then hang them up
      tiles.forEach((i) => { dress(i, all[at++ % all.length]); ball.append(i.el); }); rest = all.slice(at);
    }
    tiles.forEach(shape); disc.style.width = disc.style.height = D + 'px';
    stage.style.perspective = R * FAR + 'px'; shade.style.width = shade.style.height = D * 1.17 + 'px'; draw();
  };
  const draw = () => {
    ball.style.transform = `translateZ(${-R}px) scale3d(${grow},${grow},${grow}) rotateZ(-7deg) rotateX(${pitch}rad) rotateY(${yaw}rad)`; shade.style.scale = grow;
    const sp = Math.sin(pitch), cp = Math.cos(pitch), fast = Math.abs(vy) > 4;
    tiles.forEach((i) => {
      const z = -Math.sin(i.lat) * sp + Math.cos(i.lat) * Math.cos(i.lon + yaw) * cp, see = z > .05;
      if (see !== i.shown) { i.shown = see; i.el.style.visibility = see ? 'visible' : 'hidden'; if (!see && rest.length) { rest.push(i.t); dress(i, rest.shift()); } }
      if (!i.src && z > (dealt ? -.25 : .05) && !fast) load(i);
    });
  };
  const frame = (t) => {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (!drag) { yaw += vy * dt; pitch += vp * dt; vy += ((calm ? 0 : .16) - vy) * (1 - Math.exp(-1.5 * dt)); vp *= Math.exp(-3 * dt); pitch += (Math.sin(t / 5200) * .16 - .06 - pitch) * (1 - Math.exp(-.5 * dt)) * (calm ? 0 : 1); }
    pitch = Math.max(-.75, Math.min(.75, pitch));
    gv += ((1 - grow) * 60 - gv * 9) * dt; grow += gv * dt; draw(); raf = on && !d.hidden ? requestAnimationFrame(frame) : 0;
  };
  const go = () => { if (!raf && on && !d.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const spin = (v) => { if (calm) { yaw += 2.4; draw(); } else { vy = v; vp = (Math.random() - .5) * 3; gv = -1.6; } go(); };

  // drag and throw. While somebody is playing with the ball the page stays put: a finger on the ball never scrolls it (touch-action in styles.css), and once the mouse has
  // grabbed the ball the wheel turns the ball too, until the mouse leaves it. A wheel that is only passing by still scrolls the page, so nobody gets stuck here
  let busy = false; const onBall = (e) => { const b = stage.getBoundingClientRect(), c = disc.offsetTop, r = disc.offsetWidth / 2; return Math.hypot(e.clientX - b.left - W / 2, e.clientY - b.top - c) < r; };
  stage.addEventListener('wheel', (e) => { if (e.ctrlKey || !onBall(e)) return; const side = Math.abs(e.deltaX) > Math.abs(e.deltaY); if (!busy && !side) return; e.preventDefault(); const u = e.deltaMode ? 30 : 1; vy = Math.max(-9, Math.min(9, vy - (side ? e.deltaX : e.deltaY) * u * .006)); go(); }, { passive: false });
  stage.addEventListener('pointermove', (e) => { if (busy && !drag && !onBall(e)) busy = false; }); stage.addEventListener('pointerleave', () => { if (!drag) busy = false; });
  stage.addEventListener('touchmove', (e) => { if (drag && e.cancelable) e.preventDefault(); }, { passive: false });
  stage.addEventListener('pointerdown', (e) => { if (e.button > 0 || !onBall(e)) return; busy = e.pointerType === 'mouse'; drag = { x: e.clientX, y: e.clientY, t: performance.now(), far: 0, hit: e.target.closest('.pt') }; vy = vp = 0; stage.setPointerCapture(e.pointerId); stage.classList.add('held'); });
  stage.addEventListener('pointermove', (e) => { if (!drag) return; const n = performance.now(), dx = e.clientX - drag.x, dy = e.clientY - drag.y, s = Math.max(.008, (n - drag.t) / 1000); drag.far += Math.abs(dx) + Math.abs(dy); yaw += dx / R; pitch -= dy / R; vy = vy * .5 + dx / R / s * .5; vp = vp * .5 - dy / R / s * .5; drag.x = e.clientX; drag.y = e.clientY; drag.t = n; });
  const up = (e) => { if (!drag) return; const g = drag; drag = null; stage.classList.remove('held'); if (performance.now() - g.t > 90) vy = vp = 0; const cap = (v) => Math.max(-9, Math.min(9, v)); vy = cap(vy); vp = cap(vp); if (e.type === 'pointerup' && g.far < 9) { const t = g.hit ? g.hit.t : near(e.clientX, e.clientY); if (t) { vy = vp = 0; open(t); } } };
  const near = (x, y) => { let best = null, far = 90; tiles.forEach((i) => { if (!i.shown) return; const b = i.el.getBoundingClientRect(), k = Math.hypot(b.left + b.width / 2 - x, b.top + b.height / 2 - y); if (k < far) { far = k; best = i.t; } }); return best; }; // a tap in a gap opens the closest one
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up); stage.addEventListener('dragstart', (e) => e.preventDefault());
  stage.addEventListener('keydown', (e) => { const k = { ArrowLeft: [2, 0], ArrowRight: [-2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key]; if (k) { e.preventDefault(); vy += k[0]; vp += k[1]; go(); } else if (e.key === 'Enter') { const b = stage.getBoundingClientRect(), el = d.elementFromPoint(b.left + W / 2, b.top + H / 2), p = el && el.closest('.pt'); if (p) open(p.t); } });
  addEventListener('scroll', () => { const s = scrollY; if (on) pitch += (s - sy) * .0007; sy = s; }, { passive: true });
  root.querySelector('.pool-mix').addEventListener('click', () => spin(16));

  // tap one to see it big
  const list = all;
  const box = d.createElement('dialog'), ic = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`; let now = 0;
  box.className = 'lb pool-lb'; box.setAttribute('aria-label', 'Design preview');
  box.innerHTML = `<img alt="" draggable="false"><div class="lb-c"><a></a></div><button type="button" class="lb-x" aria-label="Close preview">${ic('M6 6l12 12M18 6 6 18')}</button><button type="button" class="lb-p" aria-label="Previous design">${ic('M15 5l-7 7 7 7')}</button><button type="button" class="lb-n" aria-label="Next design">${ic('M9 5l7 7-7 7')}</button>`;
  d.body.append(box); const pic = box.querySelector('img'), a = box.querySelector('.lb-c a'); box.tabIndex = -1; // only the link to the case study shows; designs without one stay bare. The popup itself takes the focus, so no ring sits on the link
  const fit = () => { const t = list[now], small = innerWidth <= 760, w = Math.min(innerWidth * (small ? .92 : .8), (innerHeight - (small ? 230 : 64)) * t.r, 1100); pic.style.width = w + 'px'; pic.style.height = w / t.r + 'px'; };
  const show = (n) => { now = mod(n, list.length); const t = list[now], me = now, set = (e) => { const hi = new Image(); hi.onload = () => { if (me !== now) return; pic.src = hi.src; if (t.s) { t.r = hi.naturalWidth / hi.naturalHeight; fit(); } }; hi.onerror = () => { if (e === 'avif' && !t.s) set('webp'); }; hi.src = t.s || `images/${t.p}-800.${e}`; }; if (!t.u && d.activeElement === a) box.focus(); a.hidden = !t.u; a.textContent = t.u ? `See ${t.n}` : ''; if (t.u) a.href = `work/${t.u}.html`; pic.alt = t.n ? `${t.n}: ${t.t}` : t.t; pic.style.background = t.c; fit(); pic.onerror = () => { pic.onerror = null; pic.src = `assets/pool/${t.f}.webp`; }; pic.src = t.s || `assets/pool/${t.f}.avif`; set('avif'); };
  const open = (t) => { show(list.indexOf(t)); box.showModal(); box.focus({ preventScroll: true }); d.documentElement.style.overflow = 'hidden'; on = false; };
  box.addEventListener('close', () => { d.documentElement.style.overflow = ''; on = true; go(); }); box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.querySelector('.lb-x').onclick = a.onclick = () => box.close(); box.querySelector('.lb-p').onclick = () => show(now - 1); box.querySelector('.lb-n').onclick = () => show(now + 1);
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(now - 1); if (e.key === 'ArrowRight') show(now + 1); });
  let sx = null; box.addEventListener('pointerdown', (e) => { sx = e.clientX; }); box.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) show(now + (e.clientX < sx ? 1 : -1)); sx = null; });

  size(); new ResizeObserver(size).observe(stage); d.addEventListener('visibilitychange', go); addEventListener('resize', () => { if (box.open) fit(); });
  new IntersectionObserver((es) => { on = es[es.length - 1].isIntersecting && !box.open; sy = scrollY; if (on && !dealt) { dealt = true; const deal = () => (d.documentElement.classList.contains('splash') ? setTimeout(deal, 150) : (vy = 7, go())); if (!calm) deal(); } go(); }).observe(stage);
}
