// Home: an endless wall of designs. It drifts by itself, can be dragged and thrown, bulges a little in the middle, and Shuffle spins the columns like a slot machine.
// Pictures: assets/pool (460px copies), order: _build/pool.json. No design is on screen twice.
const mod = (a, n) => ((a % n) + n) % n;
export default function pool(root) {
  const d = document, stage = root.querySelector('.pool-stage'), data = JSON.parse(root.querySelector('script').textContent), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = 14, cols = data.map((items, c) => ({ items: items.map((t) => { const el = d.createElement('div'), im = new Image(); el.className = 'pt'; el.style.background = t.c; im.alt = ''; im.decoding = 'async'; im.draggable = false; im.onload = () => el.classList.add('in'); el.append(im); el.t = t; stage.append(el); return { t, el, im, shown: false }; }), at: c * 137, spin: 0, dir: c % 2 ? 1 : -1 }));
  let W = 0, H = 0, tw = 0, X = 0, Y = 0, vx = 0, vy = 0, lean = 0, on = false, raf = 0, last = 0, drag = null, dealt = false, sy = scrollY;

  const size = () => {
    W = stage.clientWidth; H = stage.clientHeight; const phone = W < 700; tw = phone ? Math.max(118, W / 2.75) : Math.max(168, Math.min(250, W / 6)); while (cols.length * (tw + G) < W * 1.35) tw += 10;
    cols.forEach((c) => { let y = 0; c.items.forEach((i) => { i.h = tw / i.t.r; i.y = y; y += i.h + G; i.el.style.width = tw + 'px'; i.el.style.height = i.h + 'px'; }); c.len = y; }); draw();
  };
  const draw = () => {
    const step = tw + G, all = step * cols.length, R = Math.max(W, H) * .56, busy = cols[0].spin > 900;
    cols.forEach((c, n) => {
      const x = mod(n * step + X + all / 2, all) - all / 2;
      c.items.forEach((i) => {
        const y = mod(i.y + i.h / 2 + Y + c.at + c.len / 2, c.len) - c.len / 2, r = Math.min(1.7, (x * x + y * y) / (R * R)), m = 1.09 * (1 - .085 * r), s = 1.09 * (1 - .16 * r), px = x * m, py = y * m;
        const see = Math.abs(px) < W / 2 + tw / 2 && Math.abs(py) < H / 2 + i.h / 2;
        if (see !== i.shown) { i.shown = see; i.el.style.visibility = see ? 'visible' : 'hidden'; }
        if (!see) return;
        i.el.style.transform = `translate3d(${(W / 2 + px - tw / 2).toFixed(1)}px,${(H / 2 + py - i.h / 2).toFixed(1)}px,0) scale(${s.toFixed(3)}) rotate(${lean.toFixed(2)}deg)`;
        if (!i.im.src && !busy) { i.im.onerror = () => { i.im.onerror = null; i.im.src = `assets/pool/${i.t.f}.webp`; }; i.im.src = `assets/pool/${i.t.f}.avif`; }
      });
    });
  };
  const frame = (t) => {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (!drag) { X += vx * dt; Y += vy * dt; const k = Math.exp(-2.1 * dt); vx *= k; vy *= k; if (!calm) X -= 9 * dt; }
    cols.forEach((c) => { c.at += ((drag || calm ? 0 : 13) + c.spin) * c.dir * dt; c.spin *= Math.exp(-1.9 * dt); if (c.spin < 4) c.spin = 0; });
    lean += (Math.max(-7, Math.min(7, vx * .006)) - lean) * Math.min(1, dt * 9); draw(); raf = on && !d.hidden ? requestAnimationFrame(frame) : 0;
  };
  const go = () => { if (!raf && on && !d.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const spin = (v) => { if (calm) { Y += 700 + Math.random() * 900; draw(); } else cols.forEach((c) => { c.spin = v * (.75 + Math.random() * .6); }); go(); };

  // drag and throw. On a phone a sideways drag moves the wall and an up or down swipe still scrolls the page
  stage.addEventListener('pointerdown', (e) => { if (e.button > 0) return; drag = { x: e.clientX, y: e.clientY, t: performance.now(), far: 0, hit: e.target.closest('.pt') }; vx = vy = 0; stage.setPointerCapture(e.pointerId); stage.classList.add('held'); });
  stage.addEventListener('pointermove', (e) => { if (!drag) return; const n = performance.now(), dx = e.clientX - drag.x, dy = e.clientY - drag.y, s = Math.max(.008, (n - drag.t) / 1000); drag.far += Math.abs(dx) + Math.abs(dy); X += dx; Y += dy; vx = vx * .5 + dx / s * .5; vy = vy * .5 + dy / s * .5; drag.x = e.clientX; drag.y = e.clientY; drag.t = n; });
  const up = (e) => { if (!drag) return; const g = drag; drag = null; stage.classList.remove('held'); if (performance.now() - g.t > 90) vx = vy = 0; const cap = (v) => Math.max(-2600, Math.min(2600, v)); vx = cap(vx); vy = cap(vy); if (e.type === 'pointerup' && g.far < 9 && g.hit) { vx = vy = 0; open(g.hit.t); } };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up); stage.addEventListener('dragstart', (e) => e.preventDefault());
  stage.addEventListener('keydown', (e) => { const k = { ArrowLeft: [700, 0], ArrowRight: [-700, 0], ArrowUp: [0, 700], ArrowDown: [0, -700] }[e.key]; if (k) { e.preventDefault(); vx += k[0]; vy += k[1]; } else if (e.key === 'Enter') { const el = d.elementFromPoint(stage.getBoundingClientRect().left + W / 2, stage.getBoundingClientRect().top + H / 2); const p = el && el.closest('.pt'); if (p) open(p.t); } });
  addEventListener('scroll', () => { const s = scrollY; if (on) Y -= (s - sy) * .22; sy = s; }, { passive: true });
  root.querySelector('.pool-mix').addEventListener('click', () => spin(3600));

  // tap one to see it big
  const list = []; for (let r = 0; r < 8; r++) cols.forEach((c) => { if (c.items[r]) list.push(c.items[r].t); });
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
  new IntersectionObserver((es) => { on = es[es.length - 1].isIntersecting && !box.open; sy = scrollY; if (on && !dealt) { dealt = true; const deal = () => (d.documentElement.classList.contains('splash') ? setTimeout(deal, 150) : spin(1500)); if (!calm) deal(); } go(); }).observe(stage);
}
