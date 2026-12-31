// PAKO: a hand saw trims the ragged board until every edge is clean. Artwork: assets/pako/wood.webp (1200x900, PAKO carved in) and saw.webp
const S = 1660, BX = 230, BY = 380;                 // stage size, board image offset
const R = { l: 172, t: 171, r: 1088, b: 739 };      // clean rectangle inside the board image
const X0 = 20, X1 = 1182, Y0 = 148, Y1 = 766;       // ragged outline
// each cut: from, to, which side falls off (outward normal), offcut rectangle
const CUTS = [
  { a: [R.r, Y0], b: [R.r, Y1], o: [1, 0], box: [R.r, 0, 1200 - R.r, 900] },
  { a: [R.l, Y0], b: [R.l, Y1], o: [-1, 0], box: [0, 0, R.l, 900] },
  { a: [R.l, R.t], b: [R.r, R.t], o: [0, -1], box: [R.l, 0, R.r - R.l, R.t] },
  { a: [R.r, R.b], b: [R.l, R.b], o: [0, 1], side: [0, -1], box: [R.l, R.b, R.r - R.l, 900 - R.b] },
];
const IN = .9, MOVE = .42, SAW = [1.9, 1.9, 2.3, 2.3], OUT = .5, HOLD = 3, LEAVE = .7;
const T0 = []; { let t = IN; SAW.forEach((s) => { t += MOVE; T0.push(t); t += s; }); T0.end = t; } const LOOP = T0.end + OUT + HOLD + LEAVE;
const cl = (x) => Math.max(0, Math.min(1, x)), ez = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, mix = (a, b, x) => a + (b - a) * x;

export default function wood(root) {
  const host = root.querySelector('.wood-host'), cv = document.createElement('canvas'), g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, k = 1, raf = 0, on = false, clock = 0, last = 0, ready = false, dust = []; // clock starts with the board already in place, where the still picture shows it
  const board = new Image(), saw = new Image(), url = (f) => new URL('./pako/' + f, import.meta.url).href;

  // saw pose: contact point, heel direction (towards the handle) and blade side
  const pose = (i, p, t) => {
    const c = CUTS[i], x = mix(c.a[0], c.b[0], p), y = mix(c.a[1], c.b[1], p), L = Math.hypot(c.b[0] - c.a[0], c.b[1] - c.a[1]);
    const v = c.o[0] !== 0, sd = c.side || c.o; // on side cuts the saw is drawn back as it nears the bottom, so it stays clear of the text
    return { x, y, hx: -(c.b[0] - c.a[0]) / L, hy: -(c.b[1] - c.a[1]) / L, ox: sd[0], oy: sd[1], s: Math.sin(t * 17) * (v ? mix(74, 46, p) : 74) + (v ? ez(p) * 175 : 0) };
  };
  const drawSaw = (q, alpha, lift) => {
    const T = -10 * Math.PI / 180, c = Math.cos(T), s = Math.sin(T); // handle leans away from the board
    const ax = q.hx * c - q.ox * s, ay = q.hy * c - q.oy * s, nx = q.ox * c + q.hx * s, ny = q.oy * c + q.hy * s, sc = 1.42, sq = .74;
    g.save(); g.globalAlpha = alpha; g.translate(q.x + q.ox * lift, q.y + q.oy * lift);
    g.transform(ax, ay, -nx, -ny, 0, 0);            // x runs along the teeth, y points into the board
    g.translate(q.s, 0); g.scale(sc, sc * sq); g.rotate(36.6 * Math.PI / 180);
    g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 22 * k; g.shadowOffsetX = 6 * k; g.shadowOffsetY = 14 * k;
    g.drawImage(saw, -165, -299, 420, 420); g.restore();   // teeth mid-front of the 420px saw picture sits on the cut
  };
  const part = (b) => g.drawImage(board, b[0], b[1], b[2], b[3], b[0], b[1], b[2], b[3]);

  const draw = () => {
    const w = Math.round(host.clientWidth * Math.min(2, devicePixelRatio || 1)); if (!w || !ready) return;
    if (w !== W) { W = w; cv.width = cv.height = w; } k = W / S;
    const t = still ? T0.end + 2 : clock % LOOP, out = Math.floor(clock / LOOP);
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, S, S); g.imageSmoothingQuality = 'high';
    const enter = 1 - Math.pow(1 - cl(t / IN), 3), leave = cl((t - (LOOP - LEAVE)) / LEAVE), dx = (1 - enter) * 1400 - leave * leave * 1500;
    let cur = -1; SAW.forEach((s, i) => { if (t >= T0[i] && t < T0[i] + s) cur = i; });
    g.save(); g.translate(BX + dx + (cur >= 0 ? Math.sin(t * 34) * 1.6 : 0), BY); g.globalAlpha = Math.min(1, enter * 1.6) * (1 - leave);

    // backing behind the plank joints, then the core
    g.save(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 40 * k; g.shadowOffsetY = 22 * k; g.fillStyle = '#160b06'; g.fillRect(R.l + 6, R.t + 6, R.r - R.l - 12, R.b - R.t - 12); g.restore();
    part([R.l, R.t, R.r - R.l, R.b - R.t]);
    const p = CUTS.map((c, i) => cl((t - T0[i]) / SAW[i]));

    CUTS.forEach((c, i) => {
      const b = c.box, f = t - T0[i] - SAW[i], hz = c.o[0] !== 0;
      // the top and bottom strips still carry their corners until the side cuts take them, so the boxes never overlap
      if (f < 0) {
        g.save();
        if (p[i] > 0) { const sag = p[i] * p[i] * (hz ? .012 : .008); g.translate(c.b[0], c.b[1]); g.rotate(sag * (hz ? -c.o[0] * Math.sign(c.b[1] - c.a[1]) * -1 : c.o[1] * Math.sign(c.b[0] - c.a[0]) * -1)); g.translate(-c.b[0], -c.b[1]); }
        part(b); g.restore();
      } else if (f < .95) {                         // offcut drops away
        g.save(); g.globalAlpha *= 1 - cl((f - .18) / .36);
        const cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2; g.translate(cx + c.o[0] * f * 170, cy + c.o[1] * f * 60 + 1500 * f * f * .62); g.rotate(f * (c.o[0] || .22 * c.o[1]) * .55); g.translate(-cx, -cy); part(b); g.restore();
      }
      if (p[i] > 0) {                               // kerf while cutting, fresh pale edge afterwards
        const x = mix(c.a[0], c.b[0], p[i]), y = mix(c.a[1], c.b[1], p[i]), A0 = [hz ? c.a[0] : c.a[0], hz ? Math.max(R.t, Math.min(R.b, c.a[1])) : c.a[1]], E0 = [x, hz ? Math.max(R.t, Math.min(R.b, y)) : y];
        g.lineCap = 'butt';
        if (f < 0) { g.strokeStyle = '#0d0603'; g.lineWidth = 7; g.beginPath(); g.moveTo(c.a[0], c.a[1]); g.lineTo(x, y); g.stroke(); }
        g.strokeStyle = 'rgba(222,176,120,.85)'; g.lineWidth = 5; g.beginPath(); g.moveTo(A0[0] - c.o[0] * 3, A0[1] - c.o[1] * 3); g.lineTo(E0[0] - c.o[0] * 3, E0[1] - c.o[1] * 3); g.stroke();
      }
    });
    // finished: a polish of light runs across the clean board
    const gl = still ? 0 : (t - T0.end - .55) / 1.1;
    if (gl > 0 && gl < 1) { g.save(); g.beginPath(); g.rect(R.l, R.t, R.r - R.l, R.b - R.t); g.clip(); const x = mix(R.l - 300, R.r + 300, gl), q = g.createLinearGradient(x - 150, 0, x + 150, 90); q.addColorStop(0, 'rgba(255,236,200,0)'); q.addColorStop(.5, 'rgba(255,236,200,.34)'); q.addColorStop(1, 'rgba(255,236,200,0)'); g.globalCompositeOperation = 'screen'; g.fillStyle = q; g.fillRect(R.l, R.t, R.r - R.l, R.b - R.t); g.restore(); }

    // sawdust
    for (const d of dust) { g.globalAlpha = cl(d.l * 1.8); g.fillStyle = d.c; g.fillRect(d.x, d.y, d.r, d.r); }
    g.globalAlpha = 1;

    // saw: working, moving to the next cut, arriving or leaving
    if (!still) {
      if (cur >= 0) drawSaw(pose(cur, p[cur], t), 1, 0);
      else for (let i = 0; i < 4; i++) {
        const a = (t - (T0[i] - MOVE)) / MOVE, z = (t - T0[i] - SAW[i]) / MOVE;
        if (a >= 0 && a < 1) { drawSaw(pose(i, 0, 0), ez((a - .3) / .5), (1 - ez(a)) * 170); }
        if (z >= 0 && z < .55) { drawSaw(pose(i, 1, 0), 1 - ez(z / .5), ez(z) * 170); }
      }
    }
    g.restore(); return cur;
  };
  const puff = (i, dt) => { // spray at the teeth
    const p = cl((clock % LOOP - T0[i]) / SAW[i]), c = CUTS[i], x = mix(c.a[0], c.b[0], p), y = mix(c.a[1], c.b[1], p); if (x < X0 || x > X1 || y < Y0 || y > Y1) return;
    for (let n = 0; n < 5; n++) if (Math.random() < dt * 40) dust.push({ x, y, vx: (Math.random() - .5) * 420 + c.o[0] * 130, vy: -Math.random() * 330 + c.o[1] * 60, r: 3 + Math.random() * 6, l: .55 + Math.random() * .55, c: ['#E2B981', '#C9955A', '#F0D3A4', '#A9713B'][Math.random() * 4 | 0] });
  };
  const say = (d) => root.dispatchEvent(new CustomEvent('snd', { detail: d })); let lastTurn = -1, lastCur = -1;
  const frame = (t) => {
    const dt = Math.min(.05, (t - last) / 1000); last = t; clock += dt; const cur = draw(); if (cur >= 0) puff(cur, dt);
    // sound.js: a stroke each time the saw turns round, a knock when an offcut comes away
    const turn = cur >= 0 ? Math.floor(clock % LOOP * 17 / Math.PI + .5) : -1; if (turn >= 0 && turn !== lastTurn) say(['stroke', turn % 2 === 0]); lastTurn = turn;
    if (lastCur >= 0 && cur !== lastCur) say('drop'); lastCur = cur;
    dust = dust.filter((d) => (d.l -= dt) > 0); for (const d of dust) { d.vy += 1300 * dt; d.x += d.vx * dt; d.y += d.vy * dt; }
    raf = on && !document.hidden ? requestAnimationFrame(frame) : 0;
  };
  const go = () => { if (!raf && on && ready && !document.hidden) { if (still) draw(); else { last = performance.now(); raf = requestAnimationFrame(frame); } } };
  const ld = (im, f) => new Promise((ok, no) => { im.onload = ok; im.onerror = no; im.src = url(f); });
  Promise.all([ld(board, 'wood.webp'), ld(saw, 'saw.webp')]).then(() => { ready = true; clock = IN; host.appendChild(cv); root.classList.add('on'); draw(); go(); }, () => {});
  document.addEventListener('visibilitychange', go); addEventListener('resize', () => { if (!raf) draw(); });
  return { play(v) { on = v; go(); }, seek(s) { clock = s; draw(); }, stop() { on = false; cancelAnimationFrame(raf); raf = 0; }, T0, LOOP };
}
