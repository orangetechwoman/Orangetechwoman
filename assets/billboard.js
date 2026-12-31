// The Platter: a slatted billboard (assets/billboard.webp) with three posters. Each side flips to a poster that is not already up, on its own timing.
const PW = 434, PH = 560, GAP = 12, W = PW * 3 + GAP * 2, N = 14;                      // poster size, gap, slats per poster
const Q = [[.09586, .3578], [.82102, .06019], [.87473, .5172], [.05479, .77183]];     // screen corners in billboard.webp (share of width, height)
const TURN = .85, STEP = .038, FLIP = TURN + STEP * (N - 1), HOLD = [3.4, 7];         // seconds
const PAIRS = [[8, 10]];                                                              // near twins, never up together (0-based: 09 and 11)
const rnd = (a, b) => a + Math.random() * (b - a), ez = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

// matrix3d that lays a w x h box onto four corners
const warp = (w, h, p) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  const k = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / k, i = (dx1 * sy - sx * dy1) / k;
  return `matrix3d(${[(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + i * x3) / h, (y3 - y0 + i * y3) / h, 0, i / h, 0, 0, 1, 0, x0, y0, 0, 1].join(',')})`;
};

export default function billboard(root) {
  const count = +root.dataset.shows, still = matchMedia('(prefers-reduced-motion: reduce)').matches, cv = document.createElement('canvas'), g = cv.getContext('2d');
  cv.width = W; cv.height = PH; g.fillStyle = '#0e0a12'; g.fillRect(0, 0, W, PH);
  const get = (m, i) => { m.src = new URL(`./billboard/${String(i + 1).padStart(2, '0')}.webp`, import.meta.url).href; return m; };
  const img = Array.from({ length: count }, (_, i) => { const m = new Image(); return m; });
  const frame = root.querySelector('img'), up = new Promise((ok) => { if (frame.complete && frame.naturalWidth) ok(); else { frame.addEventListener('load', ok); frame.addEventListener('error', ok); } }); // the empty billboard first, then its posters
  const side = [0, 1, 2].map((i) => ({ now: i, next: -1, t: 0, hold: [2.2, 4.6, 3.3][i] + rnd(0, .8) })), recent = [0, 1, 2];
  let raf = 0, last = 0, on = false, ready = false;

  // free to show: not up on any side, not flipping in or out, not seen a moment ago, and loaded
  const pick = () => {
    const up = side.flatMap((s) => [s.now, s.next]).filter((x) => x >= 0), ban = up.concat(PAIRS.flatMap(([a, b]) => up.includes(a) ? [b] : up.includes(b) ? [a] : []));
    const free = img.map((_, i) => i).filter((i) => !ban.includes(i) && img[i].complete && img[i].naturalWidth);
    const fresh = free.filter((i) => !recent.includes(i)), from = fresh.length ? fresh : free;
    if (!from.length) return -1;
    const c = from[Math.floor(Math.random() * from.length)]; recent.push(c); while (recent.length > Math.min(9, count - 4)) recent.shift(); return c;
  };
  // slats are three-sided bars: one face turns away while the next comes round
  const paint = (k) => {
    const s = side[k], x = k * (PW + GAP), sw = PW / N, R = sw / Math.sqrt(3), T = Math.PI / 3;
    if (s.next < 0) { g.drawImage(img[s.now], x, 0, PW, PH); return; }
    for (let i = 0; i < N; i++) {
      const a = ez((s.t - i * STEP) / TURN) * 2 * T, c = x + (i + .5) * sw; g.save(); g.beginPath(); g.rect(x + i * sw, 0, sw + .5, PH); g.clip(); g.fillStyle = '#0e0a12'; g.fillRect(x + i * sw, 0, sw + 1, PH);
      const face = (m, l, r, turn) => { const x0 = c + R * Math.sin(l), w = R * (Math.sin(r) - Math.sin(l)); if (w <= .2) return; g.drawImage(m, i * m.width / N, 0, m.width / N, m.height, x0, 0, w, PH); g.fillStyle = `rgba(10,5,10,${(.72 * (1 - Math.cos(turn))).toFixed(3)})`; g.fillRect(x0, 0, w, PH); };
      if (a < Math.PI / 2) face(img[s.now], a - T, a + T, a);
      if (a > Math.PI / 6) face(img[s.next], a - 3 * T, a - T, a - 2 * T);
      g.restore();
    }
  };
  const step = (dt) => side.forEach((s, k) => {
    s.t += dt;
    if (s.next < 0) { if (s.t < s.hold) return; const n = pick(); if (n < 0) { s.t = s.hold - .5; return; } s.next = n; s.t = 0; root.dispatchEvent(new CustomEvent('snd', { detail: ['flip', k] })); }
    else if (s.t >= FLIP) { s.now = s.next; s.next = -1; s.t = 0; s.hold = rnd(...HOLD); }
    paint(k);
  });
  const tick = (now) => { raf = 0; if (!on) return; step(Math.min(.05, (now - last) / 1000)); last = now; raf = requestAnimationFrame(tick); };
  const go = () => { if (on && ready && !still && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const fit = () => { const w = root.clientWidth, h = root.clientHeight; cv.style.transform = warp(W, PH, Q.map(([x, y]) => [x * w, y * h])); };

  const more = (i) => { if (still || i >= count) return; const m = img[i]; m.fetchPriority = 'low'; get(m, i); m.onload = m.onerror = () => more(i + 1); }; // the other posters follow one by one
  const done = (m, i) => get(m, i).decode ? m.decode().catch(() => {}) : Promise.resolve();
  up.then(() => Promise.all(img.slice(0, 3).map(done))).then(() => { if (!img.slice(0, 3).every((m) => m.naturalWidth)) return; [0, 1, 2].forEach(paint); fit(); root.append(cv); new ResizeObserver(fit).observe(root); root.classList.add('on'); ready = true; go(); more(3); });
  return { play(v) { on = v; if (v) go(); }, step, side };
}
