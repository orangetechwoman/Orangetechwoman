// The Platter TV: plays the campaign designs on Adedoyin's illustrated TV with old-CRT effects (WebGL) and lights the set with the picture
// Each design: [image, start view, end view]; a view is [centre x %, centre y %, width %] of the poster, so the camera glides across it
const SHOWS = [
  ['1', [40, 29, 74], [51, 73, 80]],
  ['2', [44, 30, 82], [53, 59, 82]],
  ['3', [37, 32, 72], [47, 78, 84]],
  ['4', [50, 32, 80], [50, 74, 88]],
  ['5', [50, 27, 74], [50, 55, 76]],
];
const HOLD = 3.6, CUT = .95, ASPECT = 1.2147;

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
  u.x+=.0012*sin(u.y*46.+t*7.);                        // tiny signal wobble
  float bump=sin(3.14159*clamp(p,0.,1.)),n=h(floor(v*px/2.)+floor(t*24.));
  vec3 col;float s=.0022,lum=1.;
  if(p<=0.){col=vec3(a(u+vec2(s,0.)).r,a(u).g,a(u-vec2(s,0.)).b);}
  else if(kind==0){                                    // channel change: static
    float k=smoothstep(0.,.25,p)*(1.-smoothstep(.7,1.,p));
    vec2 w=u;w.x+=(h(vec2(floor(u.y*60.),floor(t*20.)))-.5)*.10*bump;
    col=mix(p<.5?a(w):b(w),vec3(n*.72+.06),k*.93);
  }else if(kind==1){                                   // vertical hold slipping
    float e=p*p*(3.-2.*p),y=u.y+e*3.;float cell=floor(y),f=fract(y);
    vec2 w=vec2(u.x+.03*sin(f*9.+t*30.)*bump,f);
    col=cell>=2.?b(w):cell<1.?a(w):(e<.5?a(w):b(w));
    col*=smoothstep(0.,.05,f)*smoothstep(1.,.95,f);col+=n*.10*bump;
  }else if(kind==2){                                   // tracking tear + colour split
    float row=floor(u.y*22.),r=h(vec2(row,floor(t*14.)));float d=(r-.5)*.55*bump*step(.35,r);
    float o=.03*bump;vec2 w=vec2(fract(u.x+d),u.y);bool nx=h(vec2(row,7.))<p*1.15-.05;
    col=nx?vec3(b(w+vec2(o,0.)).r,b(w).g,b(w-vec2(o,0.)).b):vec3(a(w+vec2(o,0.)).r,a(w).g,a(w-vec2(o,0.)).b);
    float band=smoothstep(.09,0.,abs(fract(u.y+t*.9)-.5));col=mix(col,vec3(n),band*.6*bump);
  }else if(kind==3){                                   // switched off and on: picture collapses to a line, then a dot
    bool off=p<.5;float q=off?p*2.:2.-p*2.;
    float sy=mix(1.,.006,smoothstep(0.,.55,q)),sx=mix(1.,.012,smoothstep(.55,.95,q));
    vec2 w=.5+(u-.5)/vec2(sx,sy);float in_=step(0.,w.x)*step(w.x,1.)*step(0.,w.y)*step(w.y,1.);
    w=clamp(w,0.,1.);col=(off?a(w):b(w));col=mix(col,vec3(1.,.96,.88),smoothstep(.1,.6,q)*.9)*in_;
    float g=exp(-abs(u.y-.5)*42./(1.+3.*(1.-q)))*exp(-max(0.,abs(u.x-.5)-sx*.5)*30.);col+=vec3(1.,.85,.7)*g*.55*smoothstep(.2,.6,q);
    col*=1.-smoothstep(.93,1.,q);
  }else{                                               // weak signal: ghosting, grey, then snaps in
    vec2 w=u;w.x+=.05*bump*sin(u.y*12.+t*18.);vec3 x=mix(a(w),b(w),smoothstep(.35,.75,p));
    vec3 gh=mix(a(w+vec2(.07*bump,0.)),b(w-vec2(.09*bump,0.)),p);x=mix(x,gh,.45*bump);
    x=mix(x,vec3(dot(x,vec3(.3,.59,.11))),bump*.85);col=mix(x,vec3(n),.30*bump);
  }
  // boot: glow line opening into the picture
  if(boot<1.){float o=smoothstep(.15,.8,boot),m=step(abs(u.y-.5),.5*o+.004)*step(abs(u.x-.5),.5*smoothstep(0.,.25,boot));col=mix(vec3(1.,.95,.86),col,smoothstep(.45,1.,boot))*m;}
  float ln=.86+.14*sin(v.y*px.y*1.35);col*=ln;           // scanlines
  col*=1.+.05*sin(v.x*px.x*2.1);
  col*=1.-.10*smoothstep(.16,0.,abs(fract(v.y*.9-t*.16)-.5)); // slow hum bar
  col+=(n-.5)*.045;col=pow(max(col,0.),vec3(.92))*1.13*(.985+.015*sin(t*61.));
  float vg=1.-1.35*dot(c,c);col*=clamp(vg*1.12,0.,1.);
  col+=vec3(.035,.03,.032);                             // glass never goes fully black
  float gl=smoothstep(.36,.0,length((v-vec2(.22,.86))*vec2(1.,2.1)));col+=vec3(1.,.96,.9)*gl*.10;
  gl_FragColor=vec4(col,1.);
}`;

export default function tv(root) {
  const host = root.querySelector('.tv-screen'), cv = document.createElement('canvas');
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['A', 'B', 'ra', 'rb', 't', 'p', 'boot', 'kind', 'px'].forEach((n) => { U[n] = gl.getUniformLocation(pr, n); });
  gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const base = new URL('./platter/', import.meta.url).href, ease = (x) => x * x * x * (x * (x * 6 - 15) + 10);
  const small = document.createElement('canvas'); small.width = small.height = 8; const sg = small.getContext('2d', { willReadFrequently: true });
  let shows = [], raf = 0, clock = 0, last = 0, on = false, W = 0, tick = 0;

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
  const draw = () => {
    const w = Math.round(host.clientWidth * Math.min(2, devicePixelRatio || 1)); if (!w || !shows.length) return;
    if (w !== W) { W = w; cv.width = w; cv.height = Math.round(w / ASPECT); gl.viewport(0, 0, cv.width, cv.height); }
    const BOOT = 1.1, T = Math.max(0, clock - BOOT), i = Math.floor(T / HOLD), x = T / HOLD - i, n = shows.length, A = shows[i % n], B = shows[(i + 1) % n], cut = 1 - CUT / HOLD;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.tex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.tex);
    gl.uniform4fv(U.ra, view(A, x)); gl.uniform4fv(U.rb, view(B, 0)); gl.uniform1f(U.t, still ? 1 : clock % 1000);
    gl.uniform1f(U.p, still ? 0 : Math.max(0, (x - cut) / (1 - cut))); gl.uniform1f(U.boot, still ? 1 : clock / BOOT); gl.uniform1i(U.kind, i % 5); gl.uniform2f(U.px, host.clientWidth, host.clientHeight);
    gl.drawArrays(gl.TRIANGLES, 0, 3); if (!raf || tick++ % 4 === 0) light(); // sampling the picture is slow, so not every frame
  };
  const frame = (t) => { clock += Math.min(.05, (t - last) / 1000); last = t; draw(); raf = on && !document.hidden ? requestAnimationFrame(frame) : 0; };
  const go = () => { if (!raf && on && !document.hidden && shows.length) { last = performance.now(); if (still) draw(); else raf = requestAnimationFrame(frame); } };

  Promise.all(SHOWS.map(([f, a, b]) => new Promise((ok) => {
    const im = new Image(); im.onload = () => {
      const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach((q) => gl.texParameteri(gl.TEXTURE_2D, q[0], q[1]));
      ok({ tex, a, b, iw: im.width, ih: im.height });
    }; im.onerror = () => ok(null); im.src = base + f + '.jpg';
  }))).then((r) => { shows = r.filter(Boolean); if (!shows.length) return; host.appendChild(cv); root.classList.add('on'); go(); });

  document.addEventListener('visibilitychange', go); addEventListener('resize', () => { if (still) draw(); });
  return { play(v) { on = v; go(); }, seek(s) { clock = s; draw(); }, stop() { on = false; cancelAnimationFrame(raf); raf = 0; } };
}
