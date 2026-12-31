// Work page TV: plays a project's images (data-tv, set in _build/data.mjs) on Adedoyin's illustrated TV with old-CRT effects (WebGL) and lights the set with the picture
const HOLD = 4.4, CUT = .5, ASPECT = 1.2147;

const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;
uniform sampler2D A,B;uniform vec4 ra,rb;uniform float t,p,boot;uniform int kind;uniform vec2 px;
float h(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
vec3 pic(sampler2D s,vec4 r,vec2 u){return texture2D(s,r.xy+vec2(u.x,1.-u.y)*r.zw).rgb;}
vec3 a(vec2 u){return pic(A,ra,u);}
vec3 b(vec2 u){return pic(B,rb,u);}
void main(){
  vec2 u=v,c=v-.5;
  u=.5+c*(1.+.10*dot(c,c))*.985;                       // bulging glass
  float bump=sin(3.14159*clamp(p,0.,1.)),n=h(floor(v*px/2.)+floor(t*24.));
  vec3 col;float s=.0009;
  if(p<=0.){col=vec3(a(u+vec2(s,0.)).r,a(u).g,a(u-vec2(s,0.)).b);}
  else if(kind==0){                                    // soft change with a breath of static
    col=mix(a(u),b(u),smoothstep(.15,.85,p));col=mix(col,vec3(n*.7+.1),.22*bump);
  }else{                                               // one gentle roll of the picture
    float y=u.y+p*p*(3.-2.*p),f=fract(y);col=y>=1.?b(vec2(u.x,f)):a(vec2(u.x,f));
    col*=smoothstep(0.,.025,f)*smoothstep(1.,.975,f);
  }
  // boot: glow line opening into the picture
  if(boot<1.){float o=smoothstep(.15,.8,boot),m=step(abs(u.y-.5),.5*o+.004)*step(abs(u.x-.5),.5*smoothstep(0.,.25,boot));col=mix(vec3(1.,.95,.86),col,smoothstep(.45,1.,boot))*m;}
  col*=.96+.04*sin(v.y*px.y*1.35);                     // faint scanlines
  col+=(n-.5)*.014;col=pow(max(col,0.),vec3(.92))*1.06;
  float vg=1.-.95*dot(c,c);col*=clamp(vg*1.12,0.,1.);
  col+=vec3(.035,.03,.032);                             // glass never goes fully black
  float gl=smoothstep(.36,.0,length((v-vec2(.22,.86))*vec2(1.,2.1)));col+=vec3(1.,.96,.9)*gl*.10;
  gl_FragColor=vec4(col,1.);
}`;

export default function tv(root) {
  const cfg = JSON.parse(root.getAttribute('data-tv')), host = root.querySelector('.tv-screen'), cv = document.createElement('canvas');
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true });
  const c2 = gl ? null : cv.getContext('2d'); if (!gl && !c2) return null; // no WebGL: same pictures and timing, plain fades
  const U = {};
  if (gl) {
  const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  ['A', 'B', 'ra', 'rb', 't', 'p', 'boot', 'kind', 'px'].forEach((n) => { U[n] = gl.getUniformLocation(pr, n); });
  gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1);
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const base = new URL('./' + cfg.dir + '/', import.meta.url).href, ease = (x) => x * x * x * (x * (x * 6 - 15) + 10);
  const small = document.createElement('canvas'); small.width = small.height = 8; const sg = small.getContext('2d', { willReadFrequently: true });
  let shows = [], shift = 0, raf = 0, clock = 0, last = 0, on = false, W = 0, tick = 0;

  const view = (s, x) => { // camera window in texture space
    const e = ease(Math.max(0, Math.min(1, (x - .24) / .5))), k = s.a.map((v, i) => (v + (s.b[i] - v) * e) / 100), w = k[2], h = w * s.iw / s.ih / ASPECT;
    return [Math.max(0, Math.min(1 - w, k[0] - w / 2)), Math.max(0, Math.min(1 - h, k[1] - h / 2)), w, h];
  };
  const light = () => { // average picture colour drives the glow around and on the set
    sg.drawImage(cv, 0, 0, 8, 8); const d = sg.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    const f = 1 / 64, m = Math.max(r, g, b) * f, up = Math.min(1.9, 210 / Math.max(40, m));
    root.style.setProperty('--tv', `rgb(${r * f * up | 0},${g * f * up | 0},${b * f * up | 0})`); root.style.setProperty('--lit', Math.min(1, m / 150).toFixed(3));
  };
  const flat = (s, v, a) => { c2.globalAlpha = a; c2.drawImage(s.im, v[0] * s.iw, v[1] * s.ih, v[2] * s.iw, v[3] * s.ih, 0, 0, cv.width, cv.height); c2.globalAlpha = 1; };
  const draw = () => {
    const w = Math.round(host.clientWidth * Math.min(2, devicePixelRatio || 1)); if (!w || !shows.length) return;
    if (w !== W) { W = w; cv.width = w; cv.height = Math.round(w / ASPECT); if (gl) gl.viewport(0, 0, cv.width, cv.height); }
    const BOOT = 1.1, T = Math.max(0, clock - BOOT), i = Math.floor(T / HOLD), x = T / HOLD - i, n = shows.length, A = shows[(i + shift) % n], B = shows[(i + 1 + shift) % n], cut = 1 - CUT / HOLD;
    if (c2) { flat(A, view(A, x), 1); const f = still ? 0 : Math.max(0, (x - cut) / (1 - cut)); if (f) flat(B, view(B, 0), f); if (!still && clock < BOOT) { c2.fillStyle = `rgba(9,8,9,${1 - clock / BOOT})`; c2.fillRect(0, 0, cv.width, cv.height); } if (!raf || tick++ % 4 === 0) light(); return; }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.tex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.tex);
    gl.uniform4fv(U.ra, view(A, x)); gl.uniform4fv(U.rb, view(B, 0)); gl.uniform1f(U.t, still ? 1 : clock % 1000);
    gl.uniform1f(U.p, still ? 0 : Math.max(0, (x - cut) / (1 - cut))); gl.uniform1f(U.boot, still ? 1 : clock / BOOT); gl.uniform1i(U.kind, i % 2); gl.uniform2f(U.px, host.clientWidth, host.clientHeight);
    gl.drawArrays(gl.TRIANGLES, 0, 3); if (!raf || tick++ % 4 === 0) light(); // sampling the picture is slow, so not every frame
  };
  const say = (d) => root.dispatchEvent(new CustomEvent('snd', { detail: d })); // heard by sound.js
  let said = -1;
  const frame = (t) => { clock += Math.min(.05, (t - last) / 1000); last = t; const n = Math.floor((clock - 1.1 + CUT) / HOLD); if (n > said) { if (said >= 0 || n > 0) say(n % 2 ? 'cut' : 'roll'); said = n; } draw(); raf = on && !document.hidden ? requestAnimationFrame(frame) : 0; };
  const go = () => { if (!raf && on && !document.hidden && shows.length) { last = performance.now(); if (still) draw(); else raf = requestAnimationFrame(frame); } };

  const fetchShow = ([f, a, b]) => new Promise((ok) => {
    const im = new Image(); if (shows.length) im.fetchPriority = 'low'; im.onload = () => {
      const s = { im, a, b, iw: im.width, ih: im.height };
      if (gl) {
        s.tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
        [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach((q) => gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]));
      }
      ok(s);
    }; im.onerror = () => ok(null); im.src = base + 'tv' + f + '.webp';
  });
  // switch on as soon as two pictures are here, then slip the rest in without a jump
  (async () => {
    shows = (await Promise.all(cfg.shows.slice(0, 2).map(fetchShow))).filter(Boolean);
    const start = () => { host.appendChild(cv); root.classList.add('on'); go(); };
    if (shows.length) start();
    if (document.readyState !== 'complete') await new Promise((ok) => addEventListener('load', ok, { once: true })); // the other channels wait for the page's covers
    const rest = (await Promise.all(cfg.shows.slice(2).map(fetchShow))).filter(Boolean); if (!rest.length) return;
    const was = shows.length, i = Math.floor(Math.max(0, clock - 1.1) / HOLD), all = shows.concat(rest);
    if (was) { const cur = i % was, n = all.length; if (cur === was - 1 && was > 1 && (Math.max(0, clock - 1.1) / HOLD) % 1 > 1 - CUT / HOLD) await new Promise((r) => setTimeout(r, CUT * 1000 + 60)); const k = Math.floor(Math.max(0, clock - 1.1) / HOLD); shift = (((k % was) - k) % n + n) % n; }
    shows = all; if (!was) start(); else if (still) draw();
  })();

  document.addEventListener('visibilitychange', go); addEventListener('resize', () => { if (still) draw(); });
  return { play(v) { on = v; go(); }, seek(s) { clock = s; draw(); }, stop() { on = false; cancelAnimationFrame(raf); raf = 0; } };
}
