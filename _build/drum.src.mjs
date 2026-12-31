// AFRIKA: a 3D talking drum. Bundled to assets/drum.js by _build/bundle.sh
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, Object3D, Color, Vector2, Vector3, Quaternion, CanvasTexture, SRGBColorSpace, RepeatWrapping,
  MeshStandardMaterial, MeshBasicMaterial, LatheGeometry, CircleGeometry, TorusGeometry, SphereGeometry, TubeGeometry, CylinderGeometry, RingGeometry, BufferGeometry, Float32BufferAttribute,
  QuadraticBezierCurve3, CatmullRomCurve3, HemisphereLight, DirectionalLight, PointLight, DoubleSide,
} from 'three';

const C = { burg: '#3C0016', burg2: '#5B1226', red: '#F92424', sand: '#D1C0A5', white: '#FFFFFF', lemon: '#F7E94A', orange: '#FF8A2B', cream: '#FFF6E2', ink: '#1A0A0C', brass: '#D9A441' };
const TAU = Math.PI * 2, HALF = 1.12, R = 1;

const tex = (c) => { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

// Ojuju (Google Fonts, open licence), extra bold, only the letters of the title
const OJUJU = 'data:font/woff2;base64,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';

// plain white skin with the title curved around it: STUDY OF over the top, AFRIKA along the bottom
function skin() {
  const S = 1024, [c, g] = canvas(S, S), t = tex(c);
  const arc = (str, size, rad, top) => {
    g.font = `800 ${size}px Ojuju, Onest, sans-serif`;
    const gap = size * .05, w = [...str].map((ch) => g.measureText(ch).width + gap), sum = w.reduce((x, y) => x + y, 0), dir = top ? 1 : -1;
    let ang = -dir * sum / rad / 2;
    [...str].forEach((ch, i) => { ang += dir * w[i] / rad / 2; g.save(); g.rotate(ang); g.translate(0, top ? -rad : rad); g.fillText(ch, 0, 0); g.restore(); ang += dir * w[i] / rad / 2; });
  };
  const paint = () => {
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, S, S); g.translate(S / 2, S / 2);
    g.fillStyle = C.burg; g.textAlign = 'center'; g.textBaseline = 'middle';
    arc('STUDY OF', 168, 352, true); arc('AFRIKA', 168, 352, false);
    t.needsUpdate = true;
  };
  paint();
  if (window.FontFace) new FontFace('Ojuju', `url(${OJUJU})`, { weight: '800' }).load().then((f) => { document.fonts.add(f); paint(); }, () => {});
  return t;
}

// dark gradient strap/belt/rim (ink > burgundy > deep red > back) with two rows of stitching
function band(rep) {
  const [c, g] = canvas(512, 256);
  const lg = g.createLinearGradient(0, 0, 512, 0); [[0, '#14020A'], [.25, C.burg], [.5, '#C20F1E'], [.75, C.burg], [1, '#14020A']].forEach((v) => lg.addColorStop(v[0], v[1])); g.fillStyle = lg; g.fillRect(0, 0, 512, 256); g.fillStyle = C.sand;
  for (let x = 8; x < 512; x += 64) for (const y of [34, 212]) g.fillRect(x, y, 40, 10);
  const t = tex(c); t.wrapS = RepeatWrapping; t.wrapT = RepeatWrapping; t.repeat.set(rep, 1); return t;
}

const mat = (o) => new MeshStandardMaterial({ roughness: .62, metalness: 0, ...o });

export default function drum(root, host) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!window.__drumShot });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  host.appendChild(renderer.domElement);
  const scene = new Scene(), cam = new PerspectiveCamera(27, 1, .1, 50);
  cam.position.set(0, .15, 11.2); cam.lookAt(0, .12, 0);
  scene.add(new HemisphereLight('#FFFFFF', '#6b4a3c', 2.1));
  const key = new DirectionalLight('#FFFFFF', 2.5); key.position.set(-3, 5, 7); scene.add(key);
  const rim = new DirectionalLight('#FFD9B0', 1.3); rim.position.set(5, 1, -4); scene.add(rim);
  const warm = new PointLight('#FFB98A', 5, 14); warm.position.set(-3, -3, 3); scene.add(warm);

  const tilt = new Group(), spin = new Group(), d = new Group(); scene.add(tilt); tilt.add(spin); spin.add(d);
  tilt.rotation.z = -.2; tilt.position.y = -.28;
  const add = (geo, m, p = d) => { const x = new Mesh(geo, m); p.add(x); return x; };
  const lathe = (pts, seg = 72) => { const g = new LatheGeometry(pts.map((p) => new Vector2(p[0], p[1])), seg); g.rotateX(Math.PI / 2); return g; };

  // hourglass wooden body behind the cords
  const body = []; for (let i = 0; i <= 28; i++) { const z = -1 + i / 14; body.push([.44 + .44 * Math.pow(Math.abs(z), 1.7), z * HALF]); }
  add(lathe(body), mat({ color: C.burg, side: DoubleSide }));

  // tension cords, pulled in at the waist
  const cord = new TubeGeometry(new QuadraticBezierCurve3(new Vector3(0, .97, HALF - .1), new Vector3(0, .56, 0), new Vector3(0, .97, -HALF + .1)), 26, .032, 7);
  const N = 52, cords = new InstancedMesh(cord, mat({ color: '#ffffff', roughness: .8 }), N), o = new Object3D(), pal = [C.sand, '#E2D4BA', C.sand, '#BFAC8E'].map((x) => new Color(x));
  for (let i = 0; i < N; i++) { o.rotation.z = i / N * TAU; o.updateMatrix(); cords.setMatrixAt(i, o.matrix); cords.setColorAt(i, pal[i % 4]); }
  d.add(cords);

  // patterned belt around the waist
  const belt = lathe([[.79, -.2], [.812, -.18], [.8, 0], [.812, .18], [.79, .2]], 96);
  add(belt, mat({ map: (() => { const t = band(1); t.repeat.set(3, 1); return t; })(), side: DoubleSide }));

  // rims, beads, skins
  const bead = new SphereGeometry(.052, 14, 10), heads = [];
  for (const s of [1, -1]) {
    add(lathe([[.9, s * (HALF - .2)], [1.03, s * (HALF - .19)], [1.055, s * (HALF - .08)], [1.03, s * HALF], [.93, s * (HALF + .03)]]), mat({ map: (() => { const t = band(1); t.repeat.set(3, 1); return t; })(), side: DoubleSide }));
    const h = add(new CircleGeometry(.955, 72), mat({ map: skin(), roughness: .55 })); h.position.z = s * (HALF + .025); if (s < 0) h.rotation.y = Math.PI; heads.push(h);
    const t = add(new TorusGeometry(.965, .042, 12, 96), mat({ color: '#5B0618' })); t.position.z = s * (HALF + .03);
    const M = 40, b = new InstancedMesh(bead, mat({ color: '#ffffff', roughness: .3 }), M), bp = [C.cream, C.sand, C.cream].map((x) => new Color(x));
    for (let i = 0; i < M; i++) { const a = i / M * TAU; o.rotation.set(0, 0, 0); o.position.set(Math.cos(a) * 1.05, Math.sin(a) * 1.05, s * (HALF - .01)); o.updateMatrix(); b.setMatrixAt(i, o.matrix); b.setColorAt(i, bp[i % 3]); }
    o.position.set(0, 0, 0); d.add(b);
  }

  // brass bells hanging from the lower half of each rim
  const bellGeo = new LatheGeometry([[0, 0], [.035, -.005], [.05, -.06], [.075, -.15], [.12, -.24], [.125, -.262], [.1, -.255]].map((p) => new Vector2(p[0], p[1])), 20);
  const brass = mat({ color: C.brass, metalness: .45, roughness: .28, emissive: '#6b3a00', emissiveIntensity: .35, side: DoubleSide }), dark = mat({ color: C.burg });
  const bells = [], clap = new SphereGeometry(.035, 10, 8), loop = new TorusGeometry(.036, .012, 6, 14);
  for (const s of [1, -1]) for (let i = 0; i < 9; i++) {
    const a = Math.PI * (1.03 + .94 * i / 8), b = new Group(); b.position.set(Math.cos(a) * 1.07, Math.sin(a) * 1.07, s * (HALF - .12));
    add(bellGeo, brass, b).position.y = -.05; add(clap, dark, b).position.y = -.3; add(loop, brass, b).position.y = -.02;
    b.scale.setScalar(1.12); b.userData = { p: i * 1.7 + (s > 0 ? 0 : 2), q: i % 2 ? 1 : -1 }; d.add(b); bells.push(b);
  }

  // shoulder strap: a flat patterned ribbon arching from rim to rim
  {
    const crv = new CatmullRomCurve3([[.98, .98], [1.55, .78], [2.02, .3], [2.06, -.28], [1.6, -.76], [.98, -.98]].map(([y, z]) => new Vector3(0, y, z))), n = 60, w = .23, th = .028, pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, p = crv.getPoint(t), k = crv.getTangent(t), ny = -k.z, nz = k.y; // normal in the YZ plane
      for (const [x, e, v] of [[-w, 1, 0], [w, 1, 1], [w, -1, 1], [-w, -1, 0]]) { pos.push(x, p.y - ny * th * e * -1, p.z - nz * th * e * -1); uv.push(t * 2, v); }
      if (i < n) for (let j = 0; j < 4; j++) { const A = i * 4 + j, B = i * 4 + (j + 1) % 4; idx.push(A, B, A + 4, B, B + 4, A + 4); }
    }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    add(g, mat({ map: band(1), side: DoubleSide, roughness: .7 }));
    for (const z of [.96, -.96]) { const q = add(new CylinderGeometry(.075, .075, .56, 16), brass); q.rotation.z = Math.PI / 2; q.position.set(0, 1.04, z); }
  }

  // curved beater
  const tip = new Vector3(.04, 0, HALF + .1), piv = new Vector3(1.42, .1, HALF + .62), v = tip.clone().sub(piv);
  const stick = new Group(); stick.position.copy(piv); d.add(stick);
  const sc = new CatmullRomCurve3([new Vector3(0, 0, 0), v.clone().multiplyScalar(.45).add(new Vector3(0, .05, .1)), v.clone().multiplyScalar(.82).add(new Vector3(0, .02, .16)), v.clone()]);
  add(new TubeGeometry(sc, 30, .042, 10), mat({ color: '#A60F1C' }), stick);
  add(new SphereGeometry(.1, 20, 14), mat({ color: C.burg2 }), stick).position.copy(v); add(new SphereGeometry(.075, 16, 12), mat({ color: C.burg2 }), stick);
  for (const [t, c] of [[.14, C.sand], [.2, C.sand]]) { const m = add(new SphereGeometry(.058, 14, 10), mat({ color: c }), stick); m.position.copy(sc.getPoint(t)); m.scale.set(1, .8, 1); }
  const axis = new Vector3().crossVectors(v, new Vector3(0, 0, 1)).normalize();

  // sound rings
  const waves = [C.white, C.white, C.white].map((c) => { const m = add(new RingGeometry(.93, 1, 72), new MeshBasicMaterial({ color: c, transparent: true, side: DoubleSide, depthWrite: false })); m.visible = false; return m; });

  const HITS = [0, .32, .64, 1.28, 1.6], BAR = 2.24, qz = new Quaternion(), down = new Vector3(), UP = new Vector3(0, 1, 0);
  let W = 0;
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (w && w !== W) { W = w; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); } };
  const t0 = performance.now(); let said = -1;
  return (ry, rx, still) => {
    size();
    const t = still ? 1.1 : (performance.now() - t0) / 1000, b = t % BAR;
    let since = 9, next = 9;
    for (const h of HITS) { if (b >= h) since = Math.min(since, b - h); else since = Math.min(since, b - h + BAR); next = Math.min(next, h >= b ? h - b : h - b + BAR); }
    const n = HITS.reduce((m, h, i) => b >= h ? i : m, -1); if (!still && n >= 0 && n !== said) root.dispatchEvent(new CustomEvent('snd', { detail: ['hit', n] })); said = n; // heard by sound.js
    const up = Math.min(1, since / .13), dn = Math.min(1, next / .11), lift = still ? .5 : Math.min(up * (2 - up), dn * dn) * .5;
    stick.quaternion.setFromAxisAngle(axis, lift);
    const k = still ? 0 : Math.exp(-since * 9), wob = still ? 0 : Math.exp(-since * 3.2);
    d.scale.set(1 + .035 * k, 1 + .035 * k, 1 - .06 * k);
    heads[0].position.z = HALF + .025 - .05 * k;
    spin.rotation.set(-rx * Math.PI / 180 + .1, ry * Math.PI / 180, 0);
    // bells always hang towards the ground, then jingle after each hit
    d.getWorldQuaternion(qz).invert(); down.copy(UP).applyQuaternion(qz);
    for (const x of bells) { x.quaternion.setFromUnitVectors(UP, down); x.rotateZ(Math.sin(t * 24 + x.userData.p) * .42 * wob * x.userData.q); x.rotateX(Math.cos(t * 21 + x.userData.p) * .3 * wob); }
    waves.forEach((m, i) => { const a = (b - i * .13) / 1.05; m.visible = !still && a > 0 && a < 1; if (m.visible) { m.position.z = HALF + .12 + a * 1.25; m.scale.setScalar(.45 + a * .85); m.material.opacity = (1 - a) * .4; } });
    renderer.render(scene, cam);
  };
}
