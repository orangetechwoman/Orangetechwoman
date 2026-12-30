// Opening splash (Home only, once per visit; add ?splash to the address to replay). Drawn on one canvas, no downloads.
// Logo geometry comes from the header's own <symbol id="lg">.
(function () {
  var d = document, H = d.documentElement; if (!H.classList.contains('splash')) return;
  var end = function () { H.classList.remove('splash', 'splash-out'); if (cv && cv.parentNode) cv.remove(); removeEventListener('keydown', skip); };
  var cv = d.createElement('canvas'), g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!g || !window.Path2D) return end();
  cv.className = 'splash-cv'; cv.setAttribute('aria-hidden', 'true'); d.body.appendChild(cv);
  var MARK = d.getElementById('lgm').getAttribute('d'), WORD = d.getElementById('lgw').getAttribute('d'), mark = new Path2D(MARK), word = new Path2D(WORD), LC = 21.787, LW = 174, LH = 44;
  var OR = '#DF4E17', INK = '#0C0A09', LEM = '#F7E94A', RED = '#F92424', BUR = '#3C0016', SAND = '#D1C0A5', CREAM = '#FFE9C9', PI = Math.PI, T2 = PI * 2;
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
  var S = [slice(OR, CREAM, '#F47A1C', '#FFB03A', '#FFE08A'), slice(OR, '#FFF3E0', '#E8401B', '#FF7A3C', '#FFC2A0'), slice('#F2B90C', '#FFFBE0', '#F7D92C', '#FFF07A', '#FFFFFF'), slice(BUR, '#FFD9CF', '#C20F2B', '#F9524A', '#FFB6A8')];
  function put(s, x, y, r, a, sx) { g.save(); g.translate(x, y); g.rotate(a); if (sx) g.scale(sx, 1); g.drawImage(S[s], -r, -r, r * 2, r * 2); g.restore(); }

  // ---- the whole fruit: a real sphere of pores that turns in 3D
  var P = []; for (var i = 0; i < 230; i++) { var y = 1 - (i + .5) / 115, q = Math.sqrt(1 - y * y), a = i * 2.39996; P.push([Math.cos(a) * q, y, Math.sin(a) * q]); }
  function turn(p, ax, az) { var c = Math.cos(ax), s = Math.sin(ax), y = p[1] * c - p[2] * s, z = p[1] * s + p[2] * c, c2 = Math.cos(az), s2 = Math.sin(az); return [p[0] * c2 - y * s2, p[0] * s2 + y * c2, z]; }
  function leaf(n, r) {
    var L = Math.hypot(n[0], n[1]), a = L > .05 ? Math.atan2(n[1], n[0]) : -PI / 2; g.save(); g.translate(n[0] * r * .98, n[1] * r * .98); g.rotate(a);
    g.strokeStyle = '#5B3A16'; g.lineWidth = r * .07; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * .12, 0, r * .2, r * .05); g.stroke();
    g.translate(r * .1, 0); g.rotate(.75); g.fillStyle = '#2F7D3B'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(r * .2, -r * .34, r * .62, -r * .3, r * .82, 0); g.bezierCurveTo(r * .6, r * .2, r * .24, r * .22, 0, 0); g.fill();
    g.fillStyle = '#4FA64C'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(r * .2, -r * .34, r * .62, -r * .3, r * .82, 0); g.quadraticCurveTo(r * .4, -r * .06, 0, 0); g.fill(); g.restore();
  }
  function fruit(x, y, r, ax, az, sx, sy, rot) {
    var n = turn([0, -1, 0], ax, az), i, p, e; g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(sx || 1, sy || 1);
    if (n[2] < 0) leaf(n, r);
    var G = g.createRadialGradient(-r * .38, -r * .45, r * .05, -r * .1, -r * .1, r * 1.15); G.addColorStop(0, '#FF9A4A'); G.addColorStop(.35, '#F0641F'); G.addColorStop(.68, OR); G.addColorStop(1, '#8E2407');
    g.fillStyle = G; g.beginPath(); g.arc(0, 0, r, 0, T2); g.fill();
    for (i = 0; i < P.length; i++) { p = turn(P[i], ax, az); if (p[2] < .06) continue; e = Math.sqrt(p[2]); g.save(); g.translate(p[0] * r, p[1] * r); g.rotate(Math.atan2(p[1], p[0])); g.fillStyle = 'rgba(120,28,4,' + .42 * e + ')'; g.beginPath(); g.ellipse(0, 0, r * .021 * p[2], r * .021, 0, 0, T2); g.fill(); g.fillStyle = 'rgba(255,196,130,' + .4 * e + ')'; g.beginPath(); g.ellipse(r * .012, r * .014, r * .012 * p[2], r * .012, 0, 0, T2); g.fill(); g.restore(); }
    g.fillStyle = 'rgba(255,240,215,.5)'; g.beginPath(); g.ellipse(-r * .42, -r * .5, r * .2, r * .1, -.75, 0, T2); g.fill();
    if (n[2] >= 0) leaf(n, r); g.restore();
  }
  // ---- juice
  function juice(t, x, y, n, pow, seed, cols, up) {
    if (t <= 0 || t > 1.5) return;
    for (var i = 0; i < n; i++) {
      var a = up ? -PI * (.06 + .88 * rnd(i + seed)) : rnd(i + seed) * T2, v = U * pow * (.35 + rnd(i * 3 + seed) * 1.15), k = (1 - Math.exp(-3.2 * t)) / 3.2, px = x + Math.cos(a) * v * k * 2.2, py = y + Math.sin(a) * v * k * 2.2 - U * .12 * t + U * 1.25 * t * t, vx = Math.cos(a) * v * 2.2 * Math.exp(-3.2 * t), vy = Math.sin(a) * v * 2.2 * Math.exp(-3.2 * t) - U * .12 + U * 2.5 * t, r = U * (.005 + Math.pow(rnd(i * 7 + seed), 3) * .028) * cl(1.6 - t), sp = Math.min(2.4, 1 + Math.hypot(vx, vy) / (U * 1.6));
      g.save(); g.translate(px, py); g.rotate(Math.atan2(vy, vx)); g.fillStyle = cols[i % cols.length]; g.beginPath(); g.moveTo(-r * sp * 1.5, 0); g.quadraticCurveTo(-r * .3, -r, r * .2, -r); g.arc(r * .2, 0, r, -PI / 2, PI / 2); g.quadraticCurveTo(-r * .3, r, -r * sp * 1.5, 0); g.fill(); g.restore();
    }
  }
  function fill(c) { g.fillStyle = c; g.fillRect(0, 0, W, Hh); }
  function hole(x, y, r, f) { if (r <= 0) return; g.save(); g.beginPath(); g.arc(x, y, r, 0, T2); g.clip(); f(); g.restore(); }
  function rays(c, a, n, x, y) { g.fillStyle = c; var L = Math.hypot(W, Hh); g.beginPath(); for (var i = 0; i < n; i++) { var b = a + i / n * T2; g.moveTo(x, y); g.lineTo(x + Math.cos(b) * L, y + Math.sin(b) * L); g.lineTo(x + Math.cos(b + PI / n) * L, y + Math.sin(b + PI / n) * L); } g.fill(); }

  // ---- the show (seconds)
  var LAND = .44, HOP = .6, CUT = 1.24, POP = 1.36, GRID = 2.05, TUN = 2.72, IRIS = 3.38, WEDGE = 3.72, WORDS = 4.02, OUT = 4.95, DONE = 5.95, ANG = -.42;
  var floor = function () { return cy + Hh * .24; };
  function lock() { var s = Math.min(W * .8, 620) / LW; return { s: s, x: cx - LW * s / 2, y: cy - LH * s / 2 }; }
  function target() { var e = d.querySelector('.site-header .logo svg').getBoundingClientRect(); return { s: e.width / LW, x: e.left, y: e.top }; }

  function sceneA(t) { // drop, squash, hop
    fill(INK); var fy = floor(), L = Math.hypot(W, Hh) * 1.05;
    if (t > LAND) hole(cx, fy, out(seg(t, LAND, LAND + .5)) * L, function () { fill(LEM); rays('#F9D92E', t * .5, 14, cx, cy); });
    var x = cx, y, sx = 1, sy = 1, ax = -.35, az = .3;
    if (t < LAND) { var k = t / LAND; y = mix(-R * 2.5, fy - R, k * k); sy = 1 + .28 * k; sx = 1 - .16 * k; az = .3 - 2.2 * (1 - k); }
    else if (t < HOP) { var q = Math.sin(seg(t, LAND, HOP) * PI); sy = 1 - .42 * q; sx = 1 + .34 * q; y = fy - R * sy; }
    else { var h = seg(t, HOP, CUT), e = out(h); y = mix(fy - R, cy, e); sy = 1 + .2 * (1 - e) * cl(h * 8); sx = 1 - .12 * (1 - e) * cl(h * 8); ax = -.35 + io(h) * T2 * 1.5; az = .3 + io(h) * T2; }
    var sh = cl((y - cy * .3) / (fy - cy * .3)); g.fillStyle = t < LAND ? 'rgba(223,78,23,' + .22 * sh + ')' : 'rgba(60,0,22,' + .28 * sh * sh + ')'; g.beginPath(); g.ellipse(cx, fy + R * .06, R * mix(1.5, .95, sh) * sx, R * .13, 0, 0, T2); g.fill();
    juice(t - LAND, cx, fy, 34, .62, 9, [OR, RED, INK], true);
    fruit(x, y, R * mix(1, 1.18, seg(t, HOP, CUT)), ax, az, sx, sy);
  }
  function sceneB(t) { // slash and burst
    fill(LEM); rays('#F9D92E', t * .5, 14, cx, cy);
    var k = out(seg(t, CUT + .04, POP + .42)), r = R * 1.18, L = Math.hypot(W, Hh) * 1.05;
    hole(cx, cy, io(seg(t, POP, POP + .5)) * L, function () { fill(BUR); rays('#5B1226', -t * .9, 16, cx, cy); });
    juice(t - CUT - .05, cx, cy, 120, 1.05, 40, [OR, '#FF9A2E', RED, LEM, CREAM]);
    if (t < POP + .42) [-1, 1].forEach(function (s) { // two halves slide apart along the cut
      g.save(); g.translate(cx, cy); g.rotate(ANG); g.translate(s * k * W * .34, s * (r * .02 + k * k * Hh * .75)); g.rotate(s * k * 1.7); g.beginPath(); g.rect(-r * 3, s > 0 ? 0 : -r * 3, r * 6, r * 3); g.clip(); g.rotate(-ANG); fruit(0, 0, r, -.35 + PI, .3); g.restore();
    });
    var p = seg(t, POP - .06, POP + .34); if (p > 0) { var b = seg(t, POP + .3, GRID + .3), rr = r * back(p) * mix(1.35, 3.1, io(b)); put(0, cx, cy, rr, t * 2.4 + b * 2.2); }
    var f = seg(t, CUT - .03, CUT + .15); if (f > 0 && f < 1) { var len = Math.hypot(W, Hh); g.save(); g.translate(cx, cy); g.rotate(ANG); g.fillStyle = '#fff'; var x0 = mix(-len, len * .9, io(cl(f * 1.5 - .5))), x1 = mix(-len, len, io(cl(f * 1.6))), w = U * .016 * (1 - f * .6); g.beginPath(); g.moveTo(x0, 0); g.lineTo((x0 + x1) / 2, -w); g.lineTo(x1, 0); g.lineTo((x0 + x1) / 2, w); g.fill(); g.restore(); }
  }
  function sceneC(t) { // wall of slices
    fill(OR); var u = t - GRID, z = mix(1.9, .82, out(cl(u / .95))), c = U * .34, n = Math.ceil(Math.hypot(W, Hh) / c / .82 / 2) + 2; g.save(); g.translate(cx, cy); g.rotate(-.25 + u * .35); g.scale(z, z); g.translate(-u * c * .7, 0);
    for (var i = -n; i <= n; i++) for (var j = -n; j <= n; j++) { var x = (i + (j & 1) * .5) * c * 1.08, y = j * c * .94, k = ((i * 2 + j * 3) % 4 + 4) % 4, dl = back(cl((u + .12 - Math.hypot(x, y) / (U * 5)) / .3)); put(k, x, y, c * .47 * dl, (i + j & 1 ? 1 : -1) * t * 3.4 + i); }
    g.restore();
  }
  function sceneD(t) { // tunnel of slices
    fill(RED); var u = t - TUN, n = 9, m = Math.hypot(W, Hh) * .75; for (var i = n; i >= 0; i--) { var f = i - (u * 4.2 % 1) , k = i + Math.floor(u * 4.2) * 1, r = m * Math.pow(.62, n - f - 1) * 1.6; if (r < 3) continue; put(((n - k) % 4 + 400) % 4, cx, cy, r, (k & 1 ? 1 : -1) * t * 2 + k); }
  }
  function word2(k1, k2, col) { [[k1, 0, 25], [k2, 24.4, 45]].forEach(function (l) { if (l[0] <= 0) return; g.save(); g.beginPath(); g.rect(50, l[1] - .4, 126, l[2] - l[1]); g.clip(); g.translate(0, mix(24, 0, back(l[0]))); if (l[1]) { g.beginPath(); g.rect(50, 24.4, 126, 21); g.clip(); } else { g.beginPath(); g.rect(50, 0, 126, 25); g.clip(); } g.fillStyle = col; g.fill(word); g.restore(); }); }
  function wavy(y, amp, ph, c) { // curtain whose lower edge drips
    if (y < -amp * 3) return; g.fillStyle = c; g.beginPath(); g.moveTo(0, -5); g.lineTo(W, -5); g.lineTo(W, y); var n = Math.max(5, Math.round(W / 130)), s = W / n; for (var i = n; i > 0; i--) { var x = i * s, dr = amp * (.35 + rnd(i + ph) * 1.9); g.bezierCurveTo(x - s * .12, y + dr, x - s * .38, y + dr, x - s * .5, y + dr * .25); g.bezierCurveTo(x - s * .62, y - amp * .3, x - s * .86, y - amp * .25, x - s, y); } g.closePath(); g.fill();
  }
  function sceneE(t) { // logo
    var e2 = function (dl) { return mix(Hh * 1.234, -Hh * .27, io(seg(t, OUT + dl, DONE - .28 + dl))); };
    var L = lock(), big = R * 1.25 / LC, k = io(seg(t, WEDGE + .1, WORDS + .16)), o = io(seg(t, OUT, DONE - .12)), Tt = o > 0 ? target() : L, s = mix(mix(big, L.s, k), Tt.s, o), x = mix(mix(cx - LC * big, L.x, k), Tt.x, o), y = mix(mix(cy - LC * big, L.y, k), Tt.y, o);
    if (o <= 0) fill(INK); else { // curtain lifts in juicy layers
      var LY = [e2(0), e2(.08), e2(.17), e2(.26)]; g.clearRect(0, 0, W, Hh); H.classList.add('splash-out'); var A = Hh * .09;
      wavy(LY[3], A, 3, LEM); wavy(LY[2], A, 21, OR); wavy(LY[1], A, 47, RED); wavy(LY[0], A, 65, INK);
    }
    if (o <= 0) juice(t - WEDGE, cx + R * .6, cy - R * .6, 34, .6, 80, [OR, '#FF9A2E', LEM]);
    // the logo swaps colour with whatever is behind it
    var mc = OR, col = '#fff'; if (LY) { var ly = y + LH * s / 2 - Hh * .05; if (ly > LY[3]) { if (H.dataset.theme === 'light') col = BUR; } else if (ly > LY[2]) col = INK; else if (ly > LY[1]) mc = INK; else if (ly > LY[0]) mc = LEM; }
    g.save(); g.translate(x, y); g.scale(s, s);
    var sq = 1 + .12 * Math.sin(seg(t, IRIS + .3, IRIS + .62) * PI * 2) * (1 - seg(t, IRIS + .3, IRIS + .62)), wd = seg(t, WEDGE, WEDGE + .75); g.save(); g.translate(LC, LC); g.scale(sq, 2 - sq); g.translate(-LC, -LC);
    g.fillStyle = mc; g.fill(mark); if (t < WEDGE) { g.beginPath(); g.arc(LC, LC, LC, 0, T2); g.fill(); } g.restore();
    if (wd > 0 && wd < 1) { var c = new Path2D(); c.arc(LC, LC, LC, 0, T2); c.addPath(mark); g.save(); g.translate(out(wd) * 34, -out(wd) * 30 + wd * wd * 95); g.translate(33, 12); g.rotate(wd * 5); g.scale(1 + .25 * out(wd), 1 + .25 * out(wd)); g.translate(-33, -12); g.clip(c, 'evenodd'); g.drawImage(S[0], 0, 0, LC * 2, LC * 2); g.restore(); }
    word2(seg(t, WORDS, WORDS + .42), seg(t, WORDS + .1, WORDS + .52), col); g.restore();
  }
  function frame(t) {
    g.setTransform(D, 0, 0, D, 0, 0); var L = Math.hypot(W, Hh) * .52;
    if (t < CUT) sceneA(t); else if (t < TUN + .5 && t < GRID + .42) { sceneB(t); if (t > GRID) hole(cx, cy, io(seg(t, GRID, GRID + .42)) * L, function () { sceneC(t); }); }
    else if (t < IRIS) { sceneC(t); if (t > TUN) hole(cx, cy, io(seg(t, TUN, TUN + .4)) * L, function () { sceneD(t); }); }
    else if (t < IRIS + .34) { var k = io(seg(t, IRIS, IRIS + .34)), r = mix(L, R * 1.25, k); fill(INK); hole(cx, cy, r, function () { sceneD(t); g.globalAlpha = k * k; fill(OR); g.globalAlpha = 1; }); }
    else sceneE(t);
  }
  var t = 0, last = 0, slow = 0;
  function skip(e) { if (e && e.type === 'keydown' && /^(Shift|Control|Alt|Meta|Tab)$/.test(e.key)) return; if (t < OUT) t = OUT; }
  cv.addEventListener('pointerdown', skip); addEventListener('keydown', skip);
  if (still) { t = WORDS + 1; frame(t); setTimeout(end, 900); return; }
  function tick(now) { try { if (last) { var ms = now - last; t += Math.min(.09, ms / 1000); if (ms > 30 && ++slow === 6 && cap > 1) { cap = 1; size(); } else if (ms > 30 && slow === 16) { cap = .7; size(); } } last = now; if (t >= DONE) return end(); frame(t); requestAnimationFrame(tick); } catch (e) { end(); } }
  if (H.dataset.splashTest) { window.__splash = { seek: function (s) { t = s; frame(s); }, end: end }; return; }
  requestAnimationFrame(tick);
})();
