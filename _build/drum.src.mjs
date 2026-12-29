// Sound of Afrika: a 3D talking drum. Bundled to assets/drum.js with: npx esbuild _build/drum.src.mjs --bundle --minify --format=esm --outfile=assets/drum.js
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, Object3D, Color, Vector2, Vector3, Quaternion, CanvasTexture, SRGBColorSpace, RepeatWrapping,
  MeshStandardMaterial, MeshBasicMaterial, LatheGeometry, CircleGeometry, TorusGeometry, SphereGeometry, TubeGeometry, CylinderGeometry, RingGeometry, BufferGeometry, Float32BufferAttribute,
  QuadraticBezierCurve3, CatmullRomCurve3, HemisphereLight, DirectionalLight, PointLight, DoubleSide,
} from 'three';

const C = { burg: '#3C0016', burg2: '#5B1226', red: '#F92424', sand: '#D1C0A5', lemon: '#F7E94A', orange: '#FF8A2B', cream: '#FFF6E2', ink: '#1A0A0C', brass: '#F2B632' };
const TAU = Math.PI * 2, HALF = 1.12, R = 1;

const tex = (c) => { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

// painted drum skin: rings of Ankara-style petals, triangles, zigzags and cowries around a sun
function skin(back) {
  const S = 1024, [c, g] = canvas(S, S);
  g.translate(S / 2, S / 2);
  const disc = (r, f) => { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = f; g.fill(); };
  const ring = (r, w, s) => { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.lineWidth = w; g.strokeStyle = s; g.stroke(); };
  const around = (n, fn, off = 0) => { for (let i = 0; i < n; i++) { g.save(); g.rotate((i + off) / n * TAU); fn(i); g.restore(); } };
  const cowrie = (y, s) => {
    g.save(); g.translate(0, y); g.scale(s, s);
    g.beginPath(); g.ellipse(0, 0, 20, 29, 0, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5; g.strokeStyle = C.burg; g.stroke();
    g.beginPath(); g.moveTo(0, -19); g.lineTo(0, 19); g.lineWidth = 6; g.stroke(); g.lineWidth = 3.5;
    for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(-8, k * 7); g.lineTo(8, k * 7); g.stroke(); }
    g.restore();
  };
  disc(512, C.cream);
  // outer triangles
  const cols = back ? [C.burg, C.orange] : [C.red, C.burg, C.orange];
  around(36, (i) => { g.beginPath(); g.moveTo(-41, -492); g.lineTo(41, -492); g.lineTo(0, -418); g.closePath(); g.fillStyle = cols[i % cols.length]; g.fill(); });
  ring(492, 10, C.burg); ring(405, 9, C.burg);
  // zigzag
  g.beginPath(); const Z = 48;
  for (let i = 0; i <= Z; i++) { const r = i % 2 ? 392 : 352, a = i / Z * TAU; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.lineJoin = 'round'; g.lineWidth = 13; g.strokeStyle = C.red; g.stroke();
  ring(338, 7, C.burg);
  if (back) {
    around(12, (i) => { g.beginPath(); g.moveTo(0, -326); g.lineTo(46, -262); g.lineTo(0, -198); g.lineTo(-46, -262); g.closePath(); g.fillStyle = i % 2 ? C.red : C.lemon; g.fill(); g.lineWidth = 8; g.strokeStyle = C.burg; g.stroke(); g.beginPath(); g.arc(0, -262, 13, 0, TAU); g.fillStyle = C.burg; g.fill(); });
  } else {
    around(16, (i) => cowrie(-294, 1.06));
    around(16, () => { g.beginPath(); g.arc(0, -294, 11, 0, TAU); g.fillStyle = C.orange; g.fill(); }, .5);
  }
  ring(246, 7, C.burg);
  // petals
  if (!back) around(12, (i) => {
    g.beginPath(); g.moveTo(0, -96); g.quadraticCurveTo(56, -178, 0, -238); g.quadraticCurveTo(-56, -178, 0, -96); g.fillStyle = [C.orange, C.lemon, C.red][i % 3]; g.fill(); g.lineWidth = 7; g.strokeStyle = C.burg; g.stroke();
    g.beginPath(); g.ellipse(0, -180, 7, 20, 0, 0, TAU); g.fillStyle = C.burg; g.fill();
  });
  // sun
  const n = 20, r0 = back ? 178 : 98;
  around(n, () => { g.beginPath(); g.moveTo(-14, -r0 * .68); g.lineTo(14, -r0 * .68); g.lineTo(0, -r0 * 1.02); g.closePath(); g.fillStyle = C.burg; g.fill(); });
  disc(r0 * .68, C.burg); disc(r0 * .56, C.orange); disc(r0 * .36, C.lemon); disc(r0 * .17, C.red);
  const t = tex(c); t.center.set(.5, .5); return t;
}

// woven band: triangles + diamonds
function band(rep, base = C.burg) {
  const [c, g] = canvas(512, 256);
  g.fillStyle = base; g.fillRect(0, 0, 512, 256);
  g.fillStyle = C.lemon; g.fillRect(0, 22, 512, 10); g.fillRect(0, 224, 512, 10);
  for (let i = 0; i < 4; i++) {
    const x = i * 128 + 64;
    g.fillStyle = i % 2 ? C.orange : C.red; g.beginPath(); g.moveTo(x, 46); g.lineTo(x + 52, 128); g.lineTo(x, 210); g.lineTo(x - 52, 128); g.closePath(); g.fill();
    g.fillStyle = C.cream; g.beginPath(); g.moveTo(x, 90); g.lineTo(x + 24, 128); g.lineTo(x, 166); g.lineTo(x - 24, 128); g.closePath(); g.fill();
    g.fillStyle = C.sand; for (const y of [58, 198]) { g.beginPath(); g.arc(x + 64, y, 10, 0, TAU); g.fill(); g.beginPath(); g.arc((x + 64) % 512, y, 10, 0, TAU); g.fill(); }
  }
  const t = tex(c); t.wrapS = RepeatWrapping; t.wrapT = RepeatWrapping; t.repeat.set(rep, 1); return t;
}

const mat = (o) => new MeshStandardMaterial({ roughness: .62, metalness: 0, ...o });

export default function drum(root, host) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!window.__drumShot });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  host.appendChild(renderer.domElement);
  const scene = new Scene(), cam = new PerspectiveCamera(27, 1, .1, 50);
  cam.position.set(0, .15, 11.2); cam.lookAt(0, .12, 0);
  scene.add(new HemisphereLight('#FFF3DC', '#5B1226', 1.9));
  const key = new DirectionalLight('#FFF1D6', 2.7); key.position.set(-3, 5, 7); scene.add(key);
  const rim = new DirectionalLight('#FF8A2B', 1.8); rim.position.set(5, 1, -4); scene.add(rim);
  const warm = new PointLight('#F92424', 14, 14); warm.position.set(-3, -3, 3); scene.add(warm);

  const tilt = new Group(), spin = new Group(), d = new Group(); scene.add(tilt); tilt.add(spin); spin.add(d);
  tilt.rotation.z = -.2; tilt.position.y = -.28;
  const add = (geo, m, p = d) => { const x = new Mesh(geo, m); p.add(x); return x; };
  const lathe = (pts, seg = 72) => { const g = new LatheGeometry(pts.map((p) => new Vector2(p[0], p[1])), seg); g.rotateX(Math.PI / 2); return g; };

  // hourglass wooden body behind the cords
  const body = []; for (let i = 0; i <= 28; i++) { const z = -1 + i / 14; body.push([.44 + .44 * Math.pow(Math.abs(z), 1.7), z * HALF]); }
  add(lathe(body), mat({ color: C.burg2, side: DoubleSide }));

  // tension cords, pulled in at the waist
  const cord = new TubeGeometry(new QuadraticBezierCurve3(new Vector3(0, .97, HALF - .1), new Vector3(0, .56, 0), new Vector3(0, .97, -HALF + .1)), 26, .032, 7);
  const N = 52, cords = new InstancedMesh(cord, mat({ color: '#ffffff', roughness: .8 }), N), o = new Object3D(), pal = [C.sand, '#F0E2C6', C.sand, C.orange].map((x) => new Color(x));
  for (let i = 0; i < N; i++) { o.rotation.z = i / N * TAU; o.updateMatrix(); cords.setMatrixAt(i, o.matrix); cords.setColorAt(i, pal[i % 4]); }
  d.add(cords);

  // patterned belt around the waist
  const belt = lathe([[.79, -.2], [.812, -.18], [.8, 0], [.812, .18], [.79, .2]], 96);
  add(belt, mat({ map: (() => { const t = band(1); t.repeat.set(5, 1); return t; })(), side: DoubleSide }));

  // rims, beads, skins
  const bead = new SphereGeometry(.052, 14, 10), heads = [];
  for (const s of [1, -1]) {
    add(lathe([[.9, s * (HALF - .2)], [1.03, s * (HALF - .19)], [1.055, s * (HALF - .08)], [1.03, s * HALF], [.93, s * (HALF + .03)]]), mat({ map: (() => { const t = band(1, C.burg2); t.repeat.set(7, 1); return t; })(), side: DoubleSide }));
    const h = add(new CircleGeometry(.955, 72), mat({ map: skin(s < 0), roughness: .5 })); h.position.z = s * (HALF + .025); if (s < 0) h.rotation.y = Math.PI; heads.push(h);
    const t = add(new TorusGeometry(.965, .042, 12, 96), mat({ color: C.orange })); t.position.z = s * (HALF + .03);
    const M = 40, b = new InstancedMesh(bead, mat({ color: '#ffffff', roughness: .3 }), M), bp = [C.lemon, C.red, C.cream].map((x) => new Color(x));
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
      for (const [x, e, v] of [[-w, 1, 0], [w, 1, 1], [w, -1, 1], [-w, -1, 0]]) { pos.push(x, p.y - ny * th * e * -1, p.z - nz * th * e * -1); uv.push(t * 5, v); }
      if (i < n) for (let j = 0; j < 4; j++) { const A = i * 4 + j, B = i * 4 + (j + 1) % 4; idx.push(A, B, A + 4, B, B + 4, A + 4); }
    }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    add(g, mat({ map: band(1), side: DoubleSide, roughness: .7 }));
    for (const z of [.96, -.96]) { const q = add(new CylinderGeometry(.075, .075, .56, 16), brass); q.rotation.z = Math.PI / 2; q.position.set(0, 1.04, z); }
  }

  // curved beater
  const tip = new Vector3(.3, -.12, HALF + .1), piv = new Vector3(1.32, .62, HALF + .72), v = tip.clone().sub(piv);
  const stick = new Group(); stick.position.copy(piv); d.add(stick);
  const sc = new CatmullRomCurve3([new Vector3(0, 0, 0), v.clone().multiplyScalar(.45).add(new Vector3(0, .05, .1)), v.clone().multiplyScalar(.82).add(new Vector3(0, .02, .16)), v.clone()]);
  add(new TubeGeometry(sc, 30, .042, 10), mat({ color: '#B4552A' }), stick);
  add(new SphereGeometry(.1, 20, 14), mat({ color: C.red }), stick).position.copy(v); add(new SphereGeometry(.075, 16, 12), mat({ color: C.lemon }), stick);
  for (const [t, c] of [[.12, C.lemon], [.18, C.red], [.24, C.lemon]]) { const m = add(new SphereGeometry(.058, 14, 10), mat({ color: c }), stick); m.position.copy(sc.getPoint(t)); m.scale.set(1, .8, 1); }
  const axis = new Vector3().crossVectors(v, new Vector3(0, 0, 1)).normalize();

  // sound rings
  const waves = [C.lemon, C.orange, C.red].map((c) => { const m = add(new RingGeometry(.93, 1, 72), new MeshBasicMaterial({ color: c, transparent: true, side: DoubleSide, depthWrite: false })); m.visible = false; return m; });

  const HITS = [0, .32, .64, 1.28, 1.6], BAR = 2.24, qz = new Quaternion(), down = new Vector3(), UP = new Vector3(0, 1, 0);
  let W = 0;
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (w && w !== W) { W = w; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); } };
  const t0 = performance.now();
  return (ry, rx, still) => {
    size();
    const t = still ? 1.1 : (performance.now() - t0) / 1000, b = t % BAR;
    let since = 9, next = 9;
    for (const h of HITS) { if (b >= h) since = Math.min(since, b - h); else since = Math.min(since, b - h + BAR); next = Math.min(next, h >= b ? h - b : h - b + BAR); }
    const up = Math.min(1, since / .13), dn = Math.min(1, next / .11), lift = still ? .5 : Math.min(up * (2 - up), dn * dn) * .5;
    stick.quaternion.setFromAxisAngle(axis, lift);
    const k = still ? 0 : Math.exp(-since * 9), wob = still ? 0 : Math.exp(-since * 3.2);
    d.scale.set(1 + .035 * k, 1 + .035 * k, 1 - .06 * k);
    heads[0].position.z = HALF + .025 - .05 * k;
    spin.rotation.set(-rx * Math.PI / 180 + .1, ry * Math.PI / 180, 0);
    // bells always hang towards the ground, then jingle after each hit
    d.getWorldQuaternion(qz).invert(); down.copy(UP).applyQuaternion(qz);
    for (const x of bells) { x.quaternion.setFromUnitVectors(UP, down); x.rotateZ(Math.sin(t * 24 + x.userData.p) * .42 * wob * x.userData.q); x.rotateX(Math.cos(t * 21 + x.userData.p) * .3 * wob); }
    waves.forEach((m, i) => { const a = (b - i * .13) / 1.05; m.visible = !still && a > 0 && a < 1; if (m.visible) { m.position.z = HALF + .12 + a * 1.25; m.scale.setScalar(.45 + a * .85); m.material.opacity = (1 - a) * .85; } });
    renderer.render(scene, cam);
  };
}
