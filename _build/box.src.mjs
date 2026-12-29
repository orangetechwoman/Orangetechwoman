// Fresh Cookie Lab: the Essential Kit mailer box opens in 3D. Panels are cut from Adedoyin's real dieline and mock-up (assets/cookie/).
// Bundled together with drum.src.mjs, see _build/bundle.sh
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, TextureLoader, CanvasTexture, SRGBColorSpace, MeshStandardMaterial, BoxGeometry, PlaneGeometry, ShapeGeometry, Shape, Path,
  LatheGeometry, CylinderGeometry, SphereGeometry, Vector2, HemisphereLight, DirectionalLight, DoubleSide,
} from 'three';

const W = 2.26, H = .5, D = 1.52, TH = .03, IN = '#FF8F86';
const cl = (x) => Math.max(0, Math.min(1, x)), ez = (x) => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }, back = (x) => { x = cl(x) - 1; return 1 + 2.2 * x * x * x + 1.2 * x * x; };
const mat = (o) => new MeshStandardMaterial({ roughness: .62, ...o });

// four bottles, as on the lid
const KIT = [
  { n: 'RECHARGE', s: 'WOMEN’S MULTIVITAMIN', bg: '#F9C6D8', ink: '#D42C7E', fill: '#A3182E' },
  { n: 'SWEET COOKIE', s: 'VAGINAL PROBIOTIC', bg: '#CFC8EE', ink: '#4B3D92', fill: '#2B2350' },
  { n: 'Sweet Libido', s: 'GUMMIES', bg: '#FBD5DC', ink: '#C81E3A', fill: '#7E1420', script: 1 },
  { n: 'SLEEP WELL', s: 'MELATONIN GUMMIES', bg: '#BFE8D2', ink: '#1F7A5C', fill: '#135A57' },
];
function label(k) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 1024; c.height = 420; const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  const paint = () => {
    g.fillStyle = k.bg; g.fillRect(0, 0, 1024, 420); g.fillStyle = k.ink; g.textBaseline = 'middle';
    for (const o of [0, 512]) { // printed twice round the bottle
      g.save(); g.translate(o + 256, 210); g.rotate(-Math.PI / 2); g.textAlign = 'center';
      if (k.script) { g.font = 'italic 700 74px "Bodoni Moda", Georgia, serif'; g.fillText(k.n, 0, -26, 390); g.font = 'italic 700 58px "Bodoni Moda", Georgia, serif'; g.fillText('gummies', 0, 36); }
      else { g.font = '700 92px Onest, Arial, sans-serif'; g.fillText(k.n, 0, -42, 392); g.font = '600 25px Onest, Arial, sans-serif'; g.fillText(k.s, 0, 84, 380); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(-84 + i * 56, 38, 15, 0, 7); g.fill(); } }
      g.restore();
    }
    t.needsUpdate = true;
  };
  paint(); if (document.fonts) Promise.all(['700 92px Onest', 'italic 700 74px "Bodoni Moda"'].map((f) => document.fonts.load(f))).then(paint, () => {});
  return t;
}
function bottle(k) {
  const b = new Group(), add = (g, m, y = 0) => { const x = new Mesh(g, m); x.position.y = y; b.add(x); return x; }, R = .2;
  add(new LatheGeometry([[0, -.36], [R - .03, -.36], [R, -.33], [R, .17], [R - .02, .215], [.145, .255], [.145, .3]].map((p) => new Vector2(p[0], p[1])), 40), mat({ color: '#fff', transparent: true, opacity: .42, roughness: .12, side: DoubleSide }));
  add(new CylinderGeometry(R - .012, R - .02, .5, 32), mat({ color: k.fill, roughness: .8 }), -.09);
  const l = add(new CylinderGeometry(R + .003, R + .003, .4, 48, 1, true), mat({ map: label(k), roughness: .45 }), -.09); l.rotation.y = -Math.PI / 2;
  add(new CylinderGeometry(.168, .172, .16, 40), mat({ color: '#FBF9F6', roughness: .4 }), .37);
  for (let i = 0; i < 26; i++) { const r = add(new BoxGeometry(.012, .13, .008), mat({ color: '#E9E4DE' }), .365), a = i / 26 * Math.PI * 2; r.position.x = Math.cos(a) * .172; r.position.z = Math.sin(a) * .172; r.rotation.y = -a + Math.PI / 2; }
  return b;
}

export default function box(root) {
  const host = root.querySelector('.box-host'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  const scene = new Scene(), cam = new PerspectiveCamera(27, 1.25, .1, 40); 
  scene.add(new HemisphereLight('#FFFFFF', '#FFC4B4', 1.95)); const key = new DirectionalLight('#FFFFFF', 1.5); key.position.set(-2.5, 5, 3.5); scene.add(key);
  const spin = new Group(); scene.add(spin);

  const L = new TextureLoader(), jobs = [], T = (f, rot) => { let t; jobs.push(new Promise((ok, no) => { t = L.load(new URL('./cookie/' + f, import.meta.url).href, ok, undefined, no); })); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; if (rot) { t.center.set(.5, .5); t.rotation = rot; } return t; };
  const inside = mat({ color: IN }), edge = mat({ color: '#FFB4A2' });
  // panel(size, which box side carries the print, texture)
  const panel = (w, h, d, side, t, p) => { const m = Array.from({ length: 6 }, (_, i) => (i === side ? mat({ map: t }) : (i ^ 1) === side ? inside : edge)); const x = new Mesh(new BoxGeometry(w, h, d), m); p.add(x); return x; };

  const base = panel(W, TH, D, 3, null, spin); base.material[3] = inside; base.material[2] = mat({ color: '#D9485A' });
  panel(W, H, TH, 4, T('front.jpg'), spin).position.set(0, H / 2, D / 2);
  panel(W, H, TH, 5, T('back.jpg'), spin).position.set(0, H / 2, -D / 2);
  panel(TH, H, D, 0, T('sidel.jpg'), spin).position.set(W / 2, H / 2, 0);
  panel(TH, H, D, 1, T('sider.jpg'), spin).position.set(-W / 2, H / 2, 0);

  // product tray with four windows
  const sh = new Shape(); const iw = W - TH, id = D - TH; sh.moveTo(-iw / 2, -id / 2); sh.lineTo(iw / 2, -id / 2); sh.lineTo(iw / 2, id / 2); sh.lineTo(-iw / 2, id / 2);
  const X = [[27, 172], [190, 333]], Y = [[27, 111], [130, 212]], holes = [], ux = (v) => (v / 360 - .5) * iw, uy = (v) => (.5 - v / 241) * id; // window edges in tray artwork px
  for (const y of Y) for (const x of X) { const h = new Path(); h.moveTo(ux(x[0]), uy(y[0])); h.lineTo(ux(x[1]), uy(y[0])); h.lineTo(ux(x[1]), uy(y[1])); h.lineTo(ux(x[0]), uy(y[1])); sh.holes.push(h); holes.push([(ux(x[0]) + ux(x[1])) / 2, -(uy(y[0]) + uy(y[1])) / 2]); }
  const tg = new ShapeGeometry(sh), uv = tg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / iw + .5, uv.getY(i) / id + .5);
  const tray = new Mesh(tg, mat({ map: T('tray.jpg'), side: DoubleSide })); tray.rotation.x = -Math.PI / 2; tray.position.y = H - .1; spin.add(tray);

  const bottles = KIT.map((k, i) => { const p = new Group(), b = bottle(k); b.rotation.order = 'YXZ'; p.rotation.order = 'YXZ'; p.add(b); p.position.set(holes[i][0], .24, holes[i][1]); p.userData = { b, x: holes[i][0], z: holes[i][1] }; spin.add(p); return p; });

  // lid, hinged on the logo wall; tuck flap and rounded ears hinged on the lid
  const lid = new Group(); lid.position.set(0, H + TH / 2, -D / 2); spin.add(lid);
  panel(W, TH, D, 2, T('lid.jpg', Math.PI), lid).position.set(0, 0, D / 2);
  const tuck = new Group(); tuck.position.set(0, 0, D); lid.add(tuck); panel(W - .08, TH * .7, .44, 2, T('tuck.jpg', Math.PI), tuck).position.z = .22;
  const ears = [['earl.webp', 1], ['earr.webp', -1]].map(([f, s]) => { const e = new Group(); e.position.set(s * (W / 2 - .02), 0, D / 2); lid.add(e); const t = T(f, Math.PI), q = .46, a = new Mesh(new PlaneGeometry(q, D - .06), mat({ map: t, transparent: true, alphaTest: .5 })), b = new Mesh(new PlaneGeometry(q, D - .06), mat({ color: IN, alphaMap: null, map: null, transparent: true, side: DoubleSide })); a.material.side = DoubleSide; a.rotation.x = -Math.PI / 2; a.position.x = s * q / 2; e.add(a); b.visible = false; e.userData.s = s; return e; });

  let raf = 0, on = false, ready = false, clock = 0, last = 0, Wd = 0; const LOOP = 9;
  const draw = () => {
    if (!ready) return; const w = host.clientWidth, h = host.clientHeight; if (w && w !== Wd) { Wd = w; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    const t = still ? 5 : clock % LOOP, turn = ez((t - 1.4) / 1.7) + ez((t - 7.1) / 1.7), op = ez((t - 2.3) / 1.5) - ez((t - 6.3) / 1.3), up = (i) => back((t - 3.3 - i * .12) / .8) - ez((t - 5.7 - i * .07) / .6);
    spin.rotation.y = Math.PI - .5 + turn * Math.PI + (t < 1.4 || t > 8.8 ? 0 : 0) + Math.sin(clock * .8) * .05; spin.position.y = Math.sin(clock * 1.4) * .02 - .12 * op;
    const far = 1 + .17 * op; cam.position.set(0, .42 + 4.18 * far, 5.7 * far); cam.lookAt(0, .42 + .42 * op, 0); // step back so the open lid fits
    lid.rotation.x = -op * 1.92; tuck.rotation.x = Math.PI / 2 - op * .75; tuck.visible = op > .02; ears.forEach((e) => { e.visible = op > .02; e.rotation.z = -e.userData.s * (Math.PI / 2 - op * .55); });
    bottles.forEach((p, i) => { const u = Math.max(0, up(i)); p.position.set(p.userData.x * (1 + .04 * u), .24 + u * (.44 + .05 * Math.sin(clock * 2 + i * 1.3)), p.userData.z); p.rotation.y = u * .5; p.rotation.x = -u * .42; p.userData.b.rotation.set(-Math.PI / 2 * (1 - Math.min(1, u)), 0, -Math.PI / 2 * (1 - u) + u * (i % 2 ? -.12 : .12)); // lying label-up in the tray, then standing to face the viewer
      p.visible = op > .01; });
    renderer.render(scene, cam);
  };
  const frame = (n) => { clock += Math.min(.05, (n - last) / 1000); last = n; draw(); raf = on && !document.hidden ? requestAnimationFrame(frame) : 0; };
  const go = () => { if (!raf && on && ready && !document.hidden) { if (still) draw(); else { last = performance.now(); raf = requestAnimationFrame(frame); } } };
  Promise.all(jobs).then(() => { ready = true; host.appendChild(renderer.domElement); root.classList.add('on'); draw(); go(); }, () => {});
  document.addEventListener('visibilitychange', go); addEventListener('resize', () => { if (!raf) draw(); });
  return { play(v) { on = v; go(); }, seek(s) { clock = s; draw(); }, stop() { on = false; cancelAnimationFrame(raf); raf = 0; } };
}
