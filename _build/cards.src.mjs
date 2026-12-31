// Stemma Events: her two business cards floating, nothing else. Real card stock: thickness, painted edges, paper that flexes a little, raised ink, and one card shading the other.
// Bundled with drum, box: see _build/bundle.sh
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, TextureLoader, CanvasTexture, SRGBColorSpace, MeshStandardMaterial, MeshBasicMaterial, BoxGeometry, PlaneGeometry,
  SpotLight, DirectionalLight, HemisphereLight, PMREMGenerator, PCFShadowMap, NeutralToneMapping, Color,
} from 'three';

const W = 1.8, H = 1.2, TH = .024;
const cl = (x) => Math.max(0, Math.min(1, x)), mix = (a, b, t) => a + (b - a) * t;
const canvas = (w, h, paint) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d', { willReadFrequently: true }), w, h); return c; };

export default function cards(root) {
  const host = root.querySelector('.stc-host'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(2, Math.max(1.5, devicePixelRatio || 1)));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.toneMapping = NeutralToneMapping; // keeps the brand colours true
  const scene = new Scene(), cam = new PerspectiveCamera(27, 1, .1, 40);

  // soft boxes, only seen as reflections in the ink and along the edges
  const studio = new Scene(), glow = (w, h, x, y, z, i) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(i, i * .98, i * .95), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
  studio.background = new Color('#0b0405'); glow(3, 5, -5, 3, 4, 7); glow(6, 1, 2, 6, 3, 5); glow(1.500, 4, 6, -1, 3, 2.500); const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(studio, .03).texture; scene.environmentIntensity = .3;
  const key = new SpotLight('#FFFCF7', 150, 0, .5, .8, 2); key.position.set(-2.600, 3.200, 5.600); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.camera.near = 3; key.shadow.camera.far = 11; key.shadow.bias = -.0004; key.shadow.normalBias = .014; key.shadow.radius = 6; scene.add(key, key.target);
  const rim = new DirectionalLight('#FF8C9A', .4); rim.position.set(4, -1.500, 1.500); scene.add(rim, new HemisphereLight('#FFFFFF', '#8a6a62', .8));

  const L = new TextureLoader(), jobs = [], url = (f) => new URL('./stemma/' + f, import.meta.url).href;
  const T = (f, fn) => { let t; jobs.push(new Promise((ok, no) => { t = L.load(url(f), (x) => { if (fn) fn(x.image); ok(); }, undefined, no); })); t.colorSpace = SRGBColorSpace; t.anisotropy = 16; return t; };

  // card stock. Ink sits slightly proud of the paper and is a touch glossier
  const side = (f, ink) => { const b = new CanvasTexture(canvas(1024, 683, () => {})), r = new CanvasTexture(canvas(1024, 683, () => {}));
    const m = new MeshStandardMaterial({ roughness: 1, roughnessMap: r, bumpMap: b, bumpScale: .9 });
    m.map = T(f, (img) => { const w = 1024, h = 683, g = b.image.getContext('2d', { willReadFrequently: true }), q = r.image.getContext('2d'); g.drawImage(img, 0, 0, w, h); const a = g.getImageData(0, 0, w, h), z = q.createImageData(w, h);
      for (let i = 0; i < a.data.length; i += 4) { let v = a.data[i + 1] / 252; v = ink === 'light' ? v : 1 - v; v = cl((v - .15) / .7); const n = Math.random() * 16; a.data[i] = a.data[i + 1] = a.data[i + 2] = 96 + n + v * 70; z.data[i] = z.data[i + 1] = z.data[i + 2] = mix(205 + n, 78, v); z.data[i + 3] = 255; }
      g.putImageData(a, 0, 0); q.putImageData(z, 0, 0); b.needsUpdate = r.needsUpdate = true; }); return m; };
  const front = side('card-front.webp', 'light'), back = side('card-back.webp', 'dark'), edge = new MeshStandardMaterial({ color: '#A30D18', roughness: .55 });
  const card = () => {
    const g = new BoxGeometry(W, H, TH, 40, 28, 1), p0 = g.attributes.position.array.slice(), n0 = g.attributes.normal.array.slice(), m = new Mesh(g, [edge, edge, edge, edge, front, back]), s = new Group(); m.castShadow = m.receiveShadow = true; m.rotation.order = 'ZYX'; s.add(m); scene.add(s); let was = 9;
    // roll the sheet round a cylinder; ang is the direction it curls in
    m.userData.bend = (c, ang) => { if (Math.abs(c) < .004) c = .004 * (c < 0 ? -1 : 1); if (Math.abs(c - was) < 1e-4) return; was = c; const P = g.attributes.position, N = g.attributes.normal, ca = Math.cos(ang), sa = Math.sin(ang);
      for (let i = 0; i < P.count; i++) { const x = p0[i * 3], y = p0[i * 3 + 1], z = p0[i * 3 + 2], u = x * ca + y * sa, v = -x * sa + y * ca, t = c * u, st = Math.sin(t), ct = Math.cos(t), R = 1 / c, U = (R - z) * st, Z = R - (R - z) * ct;
        P.setXYZ(i, U * ca - v * sa, U * sa + v * ca, Z); const nx = n0[i * 3], ny = n0[i * 3 + 1], nz = n0[i * 3 + 2], nu = nx * ca + ny * sa, nv = -nx * sa + ny * ca, a = nu * ct - nz * st, b = nu * st + nz * ct; N.setXYZ(i, a * ca - nv * sa, a * sa + nv * ca, b); }
      P.needsUpdate = N.needsUpdate = true; g.computeBoundingSphere(); };
    return { s, m };
  };
  const A = card(), B = card();
  // slow, unmatched rhythms, so the drift never looks like a loop
  const wave = (t, s, p) => Math.sin(t * Math.PI * 2 / s + p);
  const float = (c, t, o) => {
    c.s.position.set(o.at[0] + wave(t, 9, o.p) * .13, o.at[1] + wave(t, 6.200, o.p * 1.700) * .09, o.at[2] + wave(t, 11, o.p + 1) * .1);
    c.s.rotation.set(wave(t, 7.500, o.p + .6) * .13 + o.turn[0], wave(t, 10, o.p) * .24 + o.turn[1], o.turn[2] + wave(t, 12, o.p + 2) * .06);
    c.m.rotation.y = o.back ? Math.PI : 0; c.m.userData.bend((o.back ? -1 : 1) * (.1 + wave(t, 5.400, o.p) * .07), .3);
  };

  let raf = 0, on = false, ready = false, clock = 0, last = 0, Wd = 0;
  const draw = () => {
    if (!ready) return; const w = host.clientWidth, h = host.clientHeight; if (w && w !== Wd) { Wd = w; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    const t = still ? 1 : clock;
    float(A, t, { at: [-.26, .52, -.52], turn: [0, .1, .07], p: 0 }); float(B, t, { at: [.24, -.42, .5], turn: [0, -.12, -.09], p: 2.300, back: 1 });
    cam.position.set(0, 0, 7.100); cam.lookAt(0, 0, 0); renderer.render(scene, cam);
  };
  const frame = (n) => { const b = Math.floor(clock / 5); clock += Math.min(.05, (n - last) / 1000); last = n; if (Math.floor(clock / 5) !== b) root.dispatchEvent(new CustomEvent('snd', { detail: 'drift' })); draw(); raf = on && !document.hidden ? requestAnimationFrame(frame) : 0; };
  const go = () => { if (!raf && on && ready && !document.hidden) { if (still) draw(); else { last = performance.now(); raf = requestAnimationFrame(frame); } } };
  Promise.all(jobs).then(() => { ready = true; host.appendChild(renderer.domElement); root.classList.add('on'); draw(); go(); }, () => {});
  document.addEventListener('visibilitychange', go); addEventListener('resize', () => { if (!raf) draw(); });
  return { play(v) { on = v; go(); }, seek(s) { clock = s; draw(); }, stop() { on = false; cancelAnimationFrame(raf); raf = 0; } };
}
