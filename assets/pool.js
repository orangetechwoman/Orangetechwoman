// Home: a ball of designs. It turns by itself, can be dragged and thrown, and Shuffle whirls it round. Designs change over while they are behind the ball, so in the end every one comes past.
// Pictures: assets/pool (460px copies), order: _build/pool.json. No design is on the ball twice.
const mod = (a, n) => ((a % n) + n) % n;
export default function pool(root) {
  const d = document, stage = root.querySelector('.pool-stage'), data = JSON.parse(root.querySelector('script').textContent), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = []; for (let r = 0; r < 8; r++) data.forEach((c) => { if (c[r]) all.push(c[r]); });
  const ball = d.createElement('div'), shade = d.createElement('div'), DEG = Math.PI / 180, FAR = 3; // FAR: how many radiuses away the eye is
  ball.className = 'ball'; shade.className = 'ball-shade'; stage.append(ball, shade);
  let R = 0, W = 0, H = 0, tiles = [], rest = [], kind = '', yaw = 0, pitch = -.12, vy = 0, vp = 0, grow = calm ? 1 : .4, gv = 0, on = false, raf = 0, last = 0, drag = null, dealt = false, sy = scrollY;

  const dress = (i, t) => { i.t = t; i.el.t = t; i.el.style.background = t.c; i.el.classList.remove('in'); i.im.removeAttribute('src'); i.src = false; shape(i); };
  const shape = (i) => { const w = i.w, h = Math.min(w * 1.25, w / i.t.r); i.el.style.cssText += `;width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;transform:rotateY(${i.lon}rad) rotateX(${i.lat}rad) translateZ(${R}px)`; };
  const load = (i) => { i.src = true; i.im.onerror = () => { i.im.onerror = null; i.im.src = `assets/pool/${i.t.f}.webp`; }; i.im.src = `assets/pool/${i.t.f}.avif`; };
  const size = () => {
    W = stage.clientWidth; H = stage.clientHeight; const phone = W < 700, D = phone ? W * 1.02 : Math.min(W * .94, H * .97), k = phone ? 'p' : 'd';
    R = D / 2 * Math.sqrt((FAR + 1) ** 2 - 1) / FAR; // the radius that looks D wide from there
    const n = phone ? 12 : 18, step = phone ? 35 : 23.5, w = 2 * Math.PI * R / n * .925;
    if (k !== kind) {
      kind = k; ball.textContent = ''; tiles = []; let at = 0;
      for (let r = -(phone ? 2 : 3); r <= (phone ? 2 : 3); r++) {
        const lat = r * step, pole = Math.abs(r) === (phone ? 2 : 3), c = pole ? (phone ? 4 : 5) : Math.round(n * Math.cos((Math.abs(lat) + (r ? 4 : 0)) * DEG));
        for (let j = 0; j < c; j++) { const el = d.createElement('div'), im = new Image(); el.className = 'pt'; im.alt = ''; im.decoding = 'async'; im.draggable = false; im.onload = () => el.classList.add('in'); el.append(im); tiles.push({ el, im, lat: lat * DEG, lon: (j + (r % 2 ? .5 : 0)) / c * 2 * Math.PI, m: pole ? .74 : 1, shown: false }); }
      }
      // neighbours in the list come from different projects, so deal them out in order, then hang them up
      tiles.forEach((i) => { i.w = w * i.m; dress(i, all[at++ % all.length]); ball.append(i.el); }); rest = all.slice(at);
    } else tiles.forEach((i) => { i.w = w * i.m; shape(i); });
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
    pitch = Math.max(-.95, Math.min(.95, pitch));
    gv += ((1 - grow) * 60 - gv * 9) * dt; grow += gv * dt; draw(); raf = on && !d.hidden ? requestAnimationFrame(frame) : 0;
  };
  const go = () => { if (!raf && on && !d.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const spin = (v) => { if (calm) { yaw += 2.4; draw(); } else { vy = v; vp = (Math.random() - .5) * 3; gv = -1.6; } go(); };

  // drag and throw. On a phone a sideways drag turns the ball and an up or down swipe still scrolls the page
  stage.addEventListener('pointerdown', (e) => { if (e.button > 0) return; drag = { x: e.clientX, y: e.clientY, t: performance.now(), far: 0, hit: e.target.closest('.pt') }; vy = vp = 0; stage.setPointerCapture(e.pointerId); stage.classList.add('held'); });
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
  box.innerHTML = `<img alt="" draggable="false"><div class="lb-c" aria-live="polite"><b></b><span></span><a></a></div><button type="button" class="lb-x" aria-label="Close preview">${ic('M6 6l12 12M18 6 6 18')}</button><button type="button" class="lb-p" aria-label="Previous design">${ic('M15 5l-7 7 7 7')}</button><button type="button" class="lb-n" aria-label="Next design">${ic('M9 5l7 7-7 7')}</button>`;
  d.body.append(box); const pic = box.querySelector('img'), [ti, li, a] = box.querySelector('.lb-c').children;
  const fit = () => { const t = list[now], small = innerWidth <= 760, w = Math.min(innerWidth * (small ? .92 : .8), (innerHeight - (small ? 230 : 64)) * t.r, 1100); pic.style.width = w + 'px'; pic.style.height = w / t.r + 'px'; };
  const show = (n) => { now = mod(n, list.length); const t = list[now], me = now, set = (e) => { const hi = new Image(); hi.onload = () => { if (me === now) pic.src = hi.src; }; hi.onerror = () => { if (e === 'avif') set('webp'); }; hi.src = `images/${t.p}-800.${e}`; }; ti.textContent = t.t; li.textContent = t.l; a.textContent = `See ${t.n}`; a.href = `work/${t.p.split('/')[0]}.html`; pic.alt = `${t.n}: ${t.t}`; pic.style.background = t.c; fit(); pic.onerror = () => { pic.onerror = null; pic.src = `assets/pool/${t.f}.webp`; }; pic.src = `assets/pool/${t.f}.avif`; set('avif'); };
  const open = (t) => { show(list.indexOf(t)); box.showModal(); d.documentElement.style.overflow = 'hidden'; on = false; };
  box.addEventListener('close', () => { d.documentElement.style.overflow = ''; on = true; go(); }); box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.querySelector('.lb-x').onclick = a.onclick = () => box.close(); box.querySelector('.lb-p').onclick = () => show(now - 1); box.querySelector('.lb-n').onclick = () => show(now + 1);
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(now - 1); if (e.key === 'ArrowRight') show(now + 1); });
  let sx = null; box.addEventListener('pointerdown', (e) => { sx = e.clientX; }); box.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) show(now + (e.clientX < sx ? 1 : -1)); sx = null; });

  size(); new ResizeObserver(size).observe(stage); d.addEventListener('visibilitychange', go); addEventListener('resize', () => { if (box.open) fit(); });
  new IntersectionObserver((es) => { on = es[es.length - 1].isIntersecting && !box.open; sy = scrollY; if (on && !dealt) { dealt = true; const deal = () => (d.documentElement.classList.contains('splash') ? setTimeout(deal, 150) : (vy = 7, go())); if (!calm) deal(); } go(); }).observe(stage);
}
