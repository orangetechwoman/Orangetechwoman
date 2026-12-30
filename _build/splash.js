// Opening splash (Home only: on every arrival and every refresh, not when coming back from another page of the site). Drawn on one canvas, no downloads.
// Logo geometry comes from the header's own <symbol id="lg">.
(function () {
  var d = document, H = d.documentElement; if (!H.classList.contains('splash')) return;
  var end = function () { H.classList.remove('splash', 'splash-out'); if (cv && cv.parentNode) cv.remove(); removeEventListener('keydown', skip); };
  var cv = d.createElement('canvas'), g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!g || !window.Path2D) return end();
  cv.className = 'splash-cv'; cv.setAttribute('aria-hidden', 'true'); d.body.appendChild(cv);
  var MARK = d.getElementById('lgm').getAttribute('d'), WORD = d.getElementById('lgw').getAttribute('d'), mark = new Path2D(MARK), word = new Path2D(WORD), LC = 21.787, LW = 174, LH = 44;
  var OR = '#DF4E17', INK = '#0C0A09', LEM = '#F7E94A', RED = '#F92424', BUR = '#3C0016', CREAM = '#FFE9C9', PI = Math.PI, T2 = PI * 2;
  var W, Hh, D, U, cx, cy, R;
  var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, seg = function (t, a, b) { return cl((t - a) / (b - a)); }, mix = function (a, b, k) { return a + (b - a) * k; };
  var io = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }, out = function (x) { return 1 - Math.pow(1 - x, 3); }, back = function (x) { var c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  var rnd = function (i) { var s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  var cap = 2;
  function size() { D = Math.min(cap, devicePixelRatio || 1); W = innerWidth; Hh = innerHeight; if (W * Hh * D * D > 5e6) D = Math.max(1, Math.sqrt(5e6 / (W * Hh))); cv.width = W * D; cv.height = Hh * D; cx = W / 2; cy = Hh / 2; U = Math.min(W * 1.3, Hh); R = U * .19; }
  size(); addEventListener('resize', size);

  // ---- citrus slices, painted once per colourway
  function slice(rind, pith, a, b, line) {
    var c = d.createElement('canvas'), s = 560, q = c.getContext('2d'), n = 10; c.width = c.height = s; q.translate(s / 2, s / 2); var r = s / 2 - 2;
    q.fillStyle = rind; q.beginPath(); q.arc(0, 0, r, 0, T2); q.fill(); q.fillStyle = pith; q.beginPath(); q.arc(0, 0, r * .915, 0, T2); q.fill();
    for (var i = 0; i < n; i++) {
      q.save(); q.rotate(i / n * T2); var h = PI / n * .88, r1 = r * .83, r0 = r * .1, k = r * .05;
      q.beginPath(); q.moveTo(r0 + k, 0); q.lineTo(Math.cos(-h) * (r1 - k * 1.6), Math.sin(-h) * (r1 - k * 1.6)); q.quadraticCurveTo(Math.cos(-h) * r1, Math.sin(-h) * r1, Math.cos(-h * .72) * r1, Math.sin(-h * .72) * r1); q.arc(0, 0, r1, -h * .72, h * .72); q.quadraticCurveTo(Math.cos(h) * r1, Math.sin(h) * r1, Math.cos(h) * (r1 - k * 1.6), Math.sin(h) * (r1 - k * 1.6)); q.closePath();
      var G = q.createRadialGradient(0, 0, r0, 0, 0, r1); G.addColorStop(0, b); G.addColorStop(1, a); q.fillStyle = G; q.fill(); q.clip();
      q.strokeStyle = line; q.lineCap = 'round';
      for (var j = 0; j < 15; j++) { var an = (rnd(i * 31 + j) - .5) * 2 * h * .85, l0 = r * (.2 + rnd(i * 17 + j * 3) * .4), l1 = l0 + r * (.08 + rnd(j * 7 + i) * .17); q.lineWidth = r * (.008 + rnd(j + i * 5) * .014); q.globalAlpha = .28 + rnd(i + j * 9) * .4; q.beginPath(); q.moveTo(Math.cos(an) * l0, Math.sin(an) * l0); q.lineTo(Math.cos(an) * l1, Math.sin(an) * l1); q.stroke(); }
      q.restore();
    }
    return c;
  }
  var S = [slice(OR, CREAM, '#F47A1C', '#FFB03A', '#FFE08A')];

  // ---- juice
  function juice(t, x, y, n, pow, seed, cols, up) {
    if (t <= 0 || t > 1.5) return;
    for (var i = 0; i < n; i++) {
      var a = up ? -PI * (.06 + .88 * rnd(i + seed)) : rnd(i + seed) * T2, v = U * pow * (.35 + rnd(i * 3 + seed) * 1.15), k = (1 - Math.exp(-3.2 * t)) / 3.2, px = x + Math.cos(a) * v * k * 2.2, py = y + Math.sin(a) * v * k * 2.2 - U * .12 * t + U * 1.25 * t * t, vx = Math.cos(a) * v * 2.2 * Math.exp(-3.2 * t), vy = Math.sin(a) * v * 2.2 * Math.exp(-3.2 * t) - U * .12 + U * 2.5 * t, r = U * (.005 + Math.pow(rnd(i * 7 + seed), 3) * .028) * cl(1.6 - t), sp = Math.min(2.4, 1 + Math.hypot(vx, vy) / (U * 1.6));
      g.save(); g.translate(px, py); g.rotate(Math.atan2(vy, vx)); g.fillStyle = cols[i % cols.length]; g.beginPath(); g.moveTo(-r * sp * 1.5, 0); g.quadraticCurveTo(-r * .3, -r, r * .2, -r); g.arc(r * .2, 0, r, -PI / 2, PI / 2); g.quadraticCurveTo(-r * .3, r, -r * sp * 1.5, 0); g.fill(); g.restore();
    }
  }
  function fill(c) { g.fillStyle = c; g.fillRect(0, 0, W, Hh); }

  // ---- the show (seconds)
  var WEDGE = .55, WORDS = .85, OUT = 1.75, DONE = 2.75; // orange pops in, bite comes off, name slides in, juice curtain lifts
  function lock() { var s = Math.min(W * (W < 700 ? .6 : .8), 620) / LW; return { s: s, x: cx - LW * s / 2, y: cy - LH * s / 2 }; }
  function target() { var e = d.querySelector('.site-header .logo svg').getBoundingClientRect(); return { s: e.width / LW, x: e.left, y: e.top }; }

  function word2(k1, k2, col) { [[k1, 0, 25], [k2, 24.4, 45]].forEach(function (l) { if (l[0] <= 0) return; g.save(); g.beginPath(); g.rect(50, l[1] - .4, 126, l[2] - l[1]); g.clip(); g.translate(0, mix(24, 0, back(l[0]))); if (l[1]) { g.beginPath(); g.rect(50, 24.4, 126, 21); g.clip(); } else { g.beginPath(); g.rect(50, 0, 126, 25); g.clip(); } g.fillStyle = col; g.fill(word); g.restore(); }); }
  function wavy(y, amp, ph, c) { // curtain whose lower edge drips
    if (y < -amp * 3) return; g.fillStyle = c; g.beginPath(); g.moveTo(0, -5); g.lineTo(W, -5); g.lineTo(W, y); var n = Math.max(5, Math.round(W / 130)), s = W / n; for (var i = n; i > 0; i--) { var x = i * s, dr = amp * (.35 + rnd(i + ph) * 1.9); g.bezierCurveTo(x - s * .12, y + dr, x - s * .38, y + dr, x - s * .5, y + dr * .25); g.bezierCurveTo(x - s * .62, y - amp * .3, x - s * .86, y - amp * .25, x - s, y); } g.closePath(); g.fill();
  }
  function sceneE(t) { // logo
    var e2 = function (dl) { return mix(Hh * 1.234, -Hh * .27, io(seg(t, OUT + dl, DONE - .28 + dl))); };
    var L = lock(), big = R * (W < 700 ? .95 : 1.25) / LC * (still ? 1 : Math.max(0, back(seg(t, 0, .38)))), k = io(seg(t, WEDGE + .1, WORDS + .16)), o = io(seg(t, OUT, DONE - .12)), Tt = o > 0 ? target() : L, s = mix(mix(big, L.s, k), Tt.s, o), x = mix(mix(cx - LC * big, L.x, k), Tt.x, o), y = mix(mix(cy - LC * big, L.y, k), Tt.y, o);
    if (o <= 0) fill(INK); else { // curtain lifts in juicy layers
      var LY = [e2(0), e2(.08), e2(.17), e2(.26)]; g.clearRect(0, 0, W, Hh); H.classList.add('splash-out'); var A = Hh * .09;
      wavy(LY[3], A, 3, LEM); wavy(LY[2], A, 21, OR); wavy(LY[1], A, 47, RED); wavy(LY[0], A, 65, INK);
    }
    if (o <= 0) juice(t - WEDGE, cx + R * .6, cy - R * .6, 26, .55, 80, [OR, '#FF9A2E', LEM]);
    // the logo swaps colour with whatever is behind it
    var mc = OR, col = '#fff'; if (LY) { var ly = y + LH * s / 2 - Hh * .05; if (ly > LY[3]) { if (H.dataset.theme === 'light') col = BUR; } else if (ly > LY[2]) col = INK; else if (ly > LY[1]) mc = INK; else if (ly > LY[0]) mc = LEM; }
    g.save(); g.translate(x, y); g.scale(s, s);
    var sq = 1 + .1 * Math.sin(seg(t, WEDGE - .16, WEDGE + .2) * T2) * (1 - seg(t, WEDGE - .16, WEDGE + .2)), wd = seg(t, WEDGE, WEDGE + .75); g.save(); g.translate(LC, LC); g.scale(sq, 2 - sq); g.translate(-LC, -LC);
    g.fillStyle = mc; g.fill(mark); if (t < WEDGE) { g.beginPath(); g.arc(LC, LC, LC, 0, T2); g.fill(); } g.restore();
    if (wd > 0 && wd < 1) { var c = new Path2D(); c.arc(LC, LC, LC, 0, T2); c.addPath(mark); g.save(); g.translate(out(wd) * 34, -out(wd) * 30 + wd * wd * 95); g.translate(33, 12); g.rotate(wd * 5); g.scale(1 + .25 * out(wd), 1 + .25 * out(wd)); g.translate(-33, -12); g.clip(c, 'evenodd'); g.drawImage(S[0], 0, 0, LC * 2, LC * 2); g.restore(); }
    word2(seg(t, WORDS, WORDS + .42), seg(t, WORDS + .1, WORDS + .52), col); g.restore();
  }
  function frame(t) { g.setTransform(D, 0, 0, D, 0, 0); sceneE(t); }
  var t = 0, last = 0, slow = 0;
  function skip(e) { if (e && e.type === 'keydown' && /^(Shift|Control|Alt|Meta|Tab)$/.test(e.key)) return; if (t < OUT) t = OUT; }
  cv.addEventListener('pointerdown', skip); addEventListener('keydown', skip);
  if (still) { t = WORDS + 1; frame(t); setTimeout(end, 900); return; }
  function tick(now) { try { if (last) { var ms = now - last; t += Math.min(.09, ms / 1000); if (ms > 30 && ++slow === 6 && cap > 1) { cap = 1; size(); } else if (ms > 30 && slow === 16) { cap = .7; size(); } } last = now; if (t >= DONE) return end(); frame(t); requestAnimationFrame(tick); } catch (e) { end(); } }
  if (H.dataset.splashTest) { window.__splash = { seek: function (s) { t = s; frame(s); }, end: end }; return; }
  requestAnimationFrame(tick);
})();
