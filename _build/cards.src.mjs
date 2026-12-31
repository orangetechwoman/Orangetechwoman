// Stemma Events: her two-sided business card, dealt onto red velvet under a spotlight. Real card stock: thickness, painted edges, paper that flexes, raised ink, real shadows.
// Before the cards land, the light throws the crest on the cloth, the way monogram lights do at events. Bundled with drum, box: see _build/bundle.sh
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, TextureLoader, CanvasTexture, SRGBColorSpace, RepeatWrapping, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, BoxGeometry, PlaneGeometry,
  SpotLight, DirectionalLight, HemisphereLight, PMREMGenerator, PCFShadowMap, NeutralToneMapping, Color, Vector3,
} from 'three';

const W = 1.8, H = 1.2, TH = .02, LOOP = 10.5;
const cl = (x) => Math.max(0, Math.min(1, x)), out = (x) => 1 - Math.pow(1 - cl(x), 3), inn = (x) => Math.pow(cl(x), 2.4), io = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;

const canvas = (w, h, paint) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d', { willReadFrequently: true }), w, h); return c; };
// velvet pile: fine noise brushed in one direction, over a few soft waves
const velvet = () => canvas(512, 512, (g, w, h) => {
  const d = g.createImageData(w, h), n = new Float32Array(w * h).map(() => Math.random());
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0; for (let k = 0; k < 5; k++) s += n[((y + k) % h) * w + ((x + (k >> 1)) % w)]; const v = 70 + s / 5 * 150, i = (y * w + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  g.putImageData(d, 0, 0);
});
const brushed = () => canvas(512, 512, (g, w, h) => { // where hands have passed over the pile
  g.fillStyle = '#b9b9b9'; g.fillRect(0, 0, w, h); g.filter = 'blur(26px)';
  for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.34)' : 'rgba(40,40,40,.3)'; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 40 + Math.random() * 120, 12 + Math.random() * 26, -.5 + Math.random() * .5, 0, 7); g.fill(); }
});

export default function cards(root) {
  const host = root.querySelector('.stc-host'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(2, Math.max(1.5, devicePixelRatio || 1)));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.toneMapping = NeutralToneMapping; // keeps the brand colours true
  const scene = new Scene(), cam = new PerspectiveCamera(27, 1, .1, 40);

  // soft boxes, only seen as reflections in the ink and along the edges
  const studio = new Scene(), glow = (w, h, x, y, z, i) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(i, i * .98, i * .95), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
  studio.background = new Color('#0b0405'); glow(3, 5, -5, 3, 4, 7); glow(6, 1, 2, 6, 3, 5); glow(1.500, 4, 6, -1, 3, 2.500); const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(studio, .03).texture; scene.environmentIntensity = .3;
  const key = new SpotLight('#FFFCF7', 142, 0, .368, .6, 2); key.position.set(-2.300, 3.100, 5.400); key.target.position.set(.02, -.05, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 2; key.shadow.camera.far = 11; key.shadow.bias = -.0004; key.shadow.normalBias = .012; key.shadow.radius = 5; scene.add(key, key.target);
  const rim = new DirectionalLight('#FF5A6E', .55); rim.position.set(4, -2, 2.200); scene.add(rim, new HemisphereLight('#FFD9D2', '#2a0008', .12));

  const L = new TextureLoader(), jobs = [], url = (f) => new URL('./stemma/' + f, import.meta.url).href;
  const T = (f, fn) => { let t; jobs.push(new Promise((ok, no) => { t = L.load(url(f), (x) => { if (fn) fn(x.image); ok(); }, undefined, no); })); t.colorSpace = SRGBColorSpace; t.anisotropy = 16; return t; };

  // the cloth. The crest lives in its glow, so the pile shows through the light
  const pile = new CanvasTexture(velvet()); pile.wrapS = pile.wrapT = RepeatWrapping; pile.repeat.set(9, 9); const hand = new CanvasTexture(brushed());
  const light = new CanvasTexture(canvas(1024, 1024, () => {})); light.colorSpace = SRGBColorSpace; light.anisotropy = 8;
  jobs.push(new Promise((ok) => { const i = new Image(); i.onload = () => { const g = light.image.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); g.filter = 'blur(2.2px)'; const h = 400, w = h * 286 / 382; g.drawImage(i, 512 - w / 2, 512 - h / 2, w, h); g.filter = 'none';
    const v = canvas(512, 512, (c) => c.drawImage(pile.image, 0, 0)); g.globalCompositeOperation = 'multiply'; for (let y = 0; y < 1024; y += 128) for (let x = 0; x < 1024; x += 128) g.drawImage(v, x, y, 128, 128); light.needsUpdate = true; ok(); }; i.onerror = ok; i.src = url('crest.svg'); }));
  const cloth = new MeshPhysicalMaterial({ color: '#960A20', roughness: .95, bumpMap: pile, bumpScale: 3, map: hand, sheen: 1, sheenRoughness: .42, sheenColor: new Color('#E0213A'), emissive: new Color('#FFD9B8'), emissiveMap: light, emissiveIntensity: 0, envMapIntensity: .3 });
  const lay = new PlaneGeometry(7, 7, 150, 150), lp = lay.attributes.position; // the cloth is not ironed: low creases, calmer in the middle where the cards sit
  for (let i = 0; i < lp.count; i++) { const x = lp.getX(i), y = lp.getY(i), r = Math.min(1, Math.hypot(x * .85, y) / 1.75), w = Math.sin(x * 1.700 + y * 2.900 + Math.sin(y * 1.300) * 1.400) + .6 * Math.sin(x * 3.700 - y * 1.900 + 1) + .35 * Math.sin(x * 6.100 + y * 5.300); lp.setZ(i, -.012 + (w - 1.950) * mix(.013, .15, r * r * r)); } lay.computeVertexNormals();
  const table = new Mesh(lay, cloth); table.receiveShadow = true; scene.add(table);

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
  // one deal: flies in from `from`, turns `flip`, touches down at `to`, the flex dies away
  const deal = (c, t, o) => {
    const k = cl((t - o.in) / o.dur), land = t - o.in - o.dur, up = inn((t - o.out) / .85), e = out(k), air = Math.sin(Math.min(1, k) * Math.PI);
    c.s.visible = t > o.in && up < 1; if (!c.s.visible) return;
    const drop = 1 - Math.pow(k, 2.200), x = mix(o.from[0], o.to[0], e) + (o.off[0] - o.to[0]) * up, y = mix(o.from[1], o.to[1], e) + (o.off[1] - o.to[1]) * up;
    const f = mix(o.flip, 0, io(k * 1.08)) + o.face, sgn = Math.cos(f) >= 0 ? 1 : -1, ring = land > 0 ? Math.exp(-land * 5.500) * (.55 + .45 * Math.cos(land * 19)) : 1;
    c.s.position.set(x, y, o.rest + o.from[2] * drop * (1 - k * .15) + (land > 0 ? .035 * Math.exp(-land * 6) * Math.abs(Math.sin(land * 11)) : 0) + up * 2.600);
    c.s.rotation.set(o.tilt[0] * (k < 1 ? 1 + air * 9 : 1) - up * .5, o.tilt[1], mix(o.spin[0], o.spin[1], e) + up * .35);
    c.m.rotation.set(0, f + up * -.5, 0); c.m.userData.bend(sgn * (o.flex * (k < 1 ? .35 + air * .75 : .35 * ring) + up * .4), o.curl);
  };

  let raf = 0, on = false, ready = false, clock = 0, last = 0, Wd = 0, said = 0; const look = new Vector3();
  const draw = () => {
    if (!ready) return; const w = host.clientWidth, h = host.clientHeight; if (w && w !== Wd) { Wd = w; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    const t = still ? 5 : clock % LOOP, q = clock * .35;
    deal(A, t, { in: 1.500, dur: .78, out: 8.750, from: [-3.200, 1.600, 1.700], to: [.08, .56], off: [-2.600, 2.200], rest: TH / 2 + .002, flip: -.55, face: 0, flex: .55, curl: .35, spin: [-.9, .015], tilt: [0, 0] });
    deal(B, t, { in: 2.150, dur: .98, out: 8.400, from: [3.500, -1.700, 2.300], to: [-.08, -.53], off: [2.900, -1.800], rest: TH * 1.5 + .011, flip: Math.PI, face: Math.PI, flex: .85, curl: -.3, spin: [1.15, .075], tilt: [.011, 0] });
    const crest = still ? 0 : io((t - .1) / .7) * (1 - io((t - 1.950) / .6)); cloth.emissiveIntensity = crest * 1.350;
    key.intensity = 142 * (.8 + .2 * io((t - 1.700) / 1)); key.position.x = -2.300 + Math.sin(q * 1.700) * .8 + io((t - 3.400) / 3) * 1.300 - io((t - 8.300) / 1.800) * 1.300; // the lamp drifts, so the ink catches it
    const near = io((t - 2.600) / 5) - io((t - 8.300) / 2); cam.position.set(Math.sin(q) * .22, -2.350 + near * .25, 6.900 - near * .55); look.set(0, -.06, .05); cam.lookAt(look);
    renderer.render(scene, cam);
  };
  const cue = [[2.180, 'tap', 0], [3.020, 'tap', 1], [8.350, 'lift', 0]];
  const frame = (n) => { clock += Math.min(.05, (n - last) / 1000); last = n; const c = clock % LOOP; if (c < 1) said = 0; while (said < cue.length && c >= cue[said][0]) { if (c - cue[said][0] < .4) root.dispatchEvent(new CustomEvent('snd', { detail: cue[said].slice(1) })); said++; } draw(); raf = on && !document.hidden ? requestAnimationFrame(frame) : 0; };
  const go = () => { if (!raf && on && ready && !document.hidden) { if (still) draw(); else { last = performance.now(); raf = requestAnimationFrame(frame); } } };
  Promise.all(jobs).then(() => { ready = true; host.appendChild(renderer.domElement); root.classList.add('on'); draw(); go(); }, () => {});
  document.addEventListener('visibilitychange', go); addEventListener('resize', () => { if (!raf) draw(); });
  return { play(v) { on = v; go(); }, seek(s) { clock = s; draw(); }, stop() { on = false; cancelAnimationFrame(raf); raf = 0; } };
}
