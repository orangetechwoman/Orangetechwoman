// Work page sounds, all made in code (no audio files). The animations announce their moments with a "snd" event; each card's speaker button turns its own sound on.
// One card plays at a time, and only while it is on screen.
let noiseBuf = null;
const noise = (c) => { if (!noiseBuf || noiseBuf.sampleRate !== c.sampleRate) { noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return noiseBuf; };

// building blocks: a filtered hiss and a gliding tone, each with a quick attack and a fade
const hiss = (c, out, t, { type = 'bandpass', f = 1000, f2 = f, q = 1, g = .2, a = .005, d = .1 }) => {
  const s = c.createBufferSource(), b = c.createBiquadFilter(), e = c.createGain(); s.buffer = noise(c); s.loop = true;
  b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f2, t + a + d);
  e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(g, t + a); e.gain.exponentialRampToValueAtTime(.0001, t + a + d);
  s.connect(b); b.connect(e); e.connect(out); s.start(t, Math.random() * 1.5); s.stop(t + a + d + .02); return e;
};
const tone = (c, out, t, { type = 'sine', f = 200, f2 = f, g = .2, a = .004, d = .2 }) => {
  const o = c.createOscillator(), e = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + a + d);
  e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(g, t + a); e.gain.exponentialRampToValueAtTime(.0001, t + a + d);
  o.connect(e); e.connect(out); o.start(t); o.stop(t + a + d + .02);
};
const side = (c, out, x) => { if (!c.createStereoPanner) return out; const p = c.createStereoPanner(); p.pan.value = x; p.connect(out); return p; };
export { hiss, tone }; // also used by assets/extras.js
const rnd = (a, b) => a + Math.random() * (b - a);

// how loud each card plays, so none of them jumps out
export const LOUD = { tv: 2.3, board: 2.4, box: 2.2, gen: 1.5, pop: 1.5, stage: 1.6, drum: .72, bus: 1.35, saw: 3.2 };

// each card's sounds, by event name. `start` plays when the sound is switched on, `loop` runs for as long as the card is on screen
export const KITS = {
  // 100 Days: an old television. Channel click, a wash of static, a little tuning whistle
  tv: {
    start(c, o, t) { tone(c, o, t, { type: 'square', f: 1500, f2: 300, g: .1, d: .03 }); hiss(c, o, t + .03, { f: 3200, f2: 1800, q: .5, g: .2, a: .05, d: .55 }); tone(c, o, t + .05, { f: 180, f2: 900, g: .04, a: .2, d: .4 }); },
    cut(c, o, t) { tone(c, o, t, { type: 'square', f: 1300, f2: 260, g: .11, d: .025 }); hiss(c, o, t + .02, { f: 2600, f2: 3600, q: .4, g: .24, a: .03, d: .42 }); hiss(c, o, t + .05, { f: 7000, q: .6, g: .08, a: .02, d: .3 }); },
    roll(c, o, t) { tone(c, o, t, { type: 'square', f: 1300, f2: 260, g: .11, d: .025 }); hiss(c, o, t + .02, { f: 3400, f2: 1100, q: .5, g: .2, a: .04, d: .45 }); tone(c, o, t + .03, { type: 'triangle', f: 760, f2: 150, g: .12, a: .02, d: .4 }); },
  },
  // Platter: fourteen slats clatter round one after another, then land
  board: {
    flip(c, out, t, k) {
      const o = side(c, out, [-.55, 0, .55][k] || 0);
      for (let i = 0; i < 14; i++) { hiss(c, o, t + .12 + i * .038 + rnd(-.006, .006), { f: rnd(1500, 2300), q: 3, g: rnd(.16, .26), a: .001, d: .022 }); hiss(c, o, t + .74 + i * .038 + rnd(-.006, .006), { f: rnd(900, 1400), q: 3, g: rnd(.26, .4), a: .001, d: .034 }); }
      tone(c, o, t, { type: 'triangle', f: 82, f2: 96, g: .13, a: .15, d: 1.1 });
    },
  },
  // Fresh Cookie Lab kit: card lid creaks up, bottles clink, lid pats shut
  box: {
    open(c, o, t) { hiss(c, o, t, { f: 420, f2: 1300, q: 1.1, g: .3, a: .25, d: .6 }); for (let i = 0; i < 9; i++) hiss(c, o, t + rnd(.05, .8), { f: rnd(1400, 3000), q: 4, g: rnd(.06, .16), a: .001, d: .014 }); [[1, 2350], [1.09, 3120], [1.21, 2680]].forEach(([w, f]) => { tone(c, o, t + w, { f, g: .07, a: .001, d: .22 }); tone(c, o, t + w, { f: f * 2.7, g: .022, a: .001, d: .09 }); }); },
    close(c, o, t) { hiss(c, o, t, { f: 1200, f2: 420, q: 1.1, g: .24, a: .3, d: .75 }); hiss(c, o, t + 1.1, { type: 'lowpass', f: 520, f2: 160, g: .6, a: .002, d: .13 }); tone(c, o, t + 1.1, { f: 150, f2: 70, g: .4, a: .002, d: .12 }); },
  },
  // Naija Nostalgia: "I better pass my neighbour". Two pulls of the cord, then the small generator putters along
  gen: {
    start(c, o, t) { [0, .5].forEach((w, n) => { hiss(c, o, t + w, { f: 380, f2: 1500, q: 1.4, g: .26, a: .06, d: .2 }); for (let i = 0; i < 3 + n * 3; i++) tone(c, o, t + w + .16 + i * .075, { type: 'triangle', f: 88, f2: 48, g: .34, a: .002, d: .06 }); }); return 1.05; },
    loop(c, o, t) {
      // two seconds of uneven putt-putt, baked once and looped
      const R = c.sampleRate, L = 2, b = c.createBuffer(1, R * L, R), d = b.getChannelData(0), n = 44;
      for (let i = 0; i < n; i++) {
        const at = Math.floor((i / n * L + (i ? rnd(-.003, .003) : 0)) * R), loud = (i % 2 ? .72 : 1) * rnd(.85, 1.05);
        for (let j = 0; j < R * .06; j++) { const x = j / R, p = (at + j) % d.length; d[p] += loud * (Math.sin(TAU * (96 - 420 * x) * x) * Math.exp(-x * 60) * .7 + Math.sin(TAU * 210 * x) * Math.exp(-x * 85) * .3 + (Math.random() * 2 - 1) * Math.exp(-x * 110) * .4); }
      }
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), w = c.createOscillator(), wg = c.createGain(); s.buffer = b; s.loop = true; f.type = 'lowpass'; f.frequency.value = 1500; f.Q.value = .8;
      w.frequency.value = .37; wg.gain.value = .035; w.connect(wg); wg.connect(s.playbackRate); // the engine hunts a little
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.34, t + .5); s.connect(f); f.connect(g); g.connect(o); s.start(t); w.start(t);
      return () => { s.stop(); w.stop(); };
    },
  },
  // Shoplamy: a bubble pops for every piece that jumps out of the ad, each one a note higher
  pop: {
    start(c, o, t) { this.pop(c, o, t, 0); this.pop(c, o, t + .12, 4); },
    pop(c, o, t, i) { const f = 300 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16, 19, 21][i] / 12); tone(c, o, t, { f: f, f2: f * 2.3, g: .34, a: .003, d: .085 }); tone(c, o, t + .01, { type: 'triangle', f: f * 2, f2: f * 3.4, g: .08, a: .002, d: .05 }); hiss(c, o, t, { f: 3800, q: 2, g: .07, a: .001, d: .012 }); },
  },
  // Stemma Events: velvet slides, curtain rings tick along the rail, four soft notes when the crest is complete
  stage: {
    start(c, o, t) { [659, 880].forEach((f, i) => { tone(c, o, t + i * .13, { f, g: .1, a: .004, d: .7 }); tone(c, o, t + i * .13, { f: f * 3, g: .015, a: .002, d: .3 }); }); },
    swish(c, o, t, up) { hiss(c, o, t, { f: up ? 420 : 900, f2: up ? 1100 : 380, q: .7, g: .3, a: .55, d: 1.15 }); hiss(c, o, t, { type: 'highpass', f: 5200, q: .4, g: .035, a: .5, d: 1 }); for (let i = 0; i < 14; i++) hiss(c, o, t + .1 + i * .1 + rnd(-.025, .025), { f: rnd(3200, 5600), q: 9, g: rnd(.06, .16), a: .001, d: .03 }); },
    open(c, o, t) { this.swish(c, o, t, true); [440, 554, 659, 880].forEach((f, i) => { const w = t + 1.55 + i * .15; tone(c, o, w, { f, g: .13, a: .006, d: 1.5 }); tone(c, o, w, { type: 'triangle', f: f * 2, g: .03, a: .004, d: .7 }); }); },
    close(c, o, t) { this.swish(c, o, t, false); tone(c, o, t + 1.35, { f: 120, f2: 70, g: .22, a: .01, d: .18 }); },
  },
  // AFRIKA: talking drum. Every beat bends its pitch the way the squeezed cords do, and the brass bells shiver
  drum: {
    hit(c, o, t, i) {
      const p = [1, 1.22, .92, 1.42, 1.08][i] || 1, bend = [.72, 1.28, .7, .66, 1.3][i] || .8;
      tone(c, o, t, { f: 196 * p, f2: 196 * p * bend, g: .62, a: .003, d: .34 }); tone(c, o, t, { type: 'triangle', f: 392 * p, f2: 392 * p * bend, g: .14, a: .002, d: .16 }); hiss(c, o, t, { f: 1700, f2: 700, q: .8, g: .3, a: .001, d: .035 });
      for (let k = 0; k < 5; k++) tone(c, o, t + .02 + k * .035 + rnd(0, .02), { f: rnd(4200, 6800), g: .02, a: .001, d: .09 });
    },
  },
  // Koma Wa Ooo: the bus roars past
  bus: {
    voom(c, out, t) {
      const L = 2.3, o = c.createGain(), lp = c.createBiquadFilter(), pan = c.createStereoPanner ? c.createStereoPanner() : null;
      lp.type = 'lowpass'; lp.Q.value = 4; lp.frequency.setValueAtTime(260, t); lp.frequency.exponentialRampToValueAtTime(1500, t + .75); lp.frequency.exponentialRampToValueAtTime(180, t + L);
      o.gain.setValueAtTime(.0001, t); o.gain.exponentialRampToValueAtTime(.34, t + .5); o.gain.setValueAtTime(.34, t + .8); o.gain.exponentialRampToValueAtTime(.0001, t + L);
      [[1, 'sawtooth', .5], [1.012, 'sawtooth', .4], [.5, 'square', .35]].forEach(([m, w, v]) => { const s = c.createOscillator(), g = c.createGain(); s.type = w; g.gain.value = v; s.frequency.setValueAtTime(58 * m, t); s.frequency.exponentialRampToValueAtTime(168 * m, t + .8); s.frequency.exponentialRampToValueAtTime(74 * m, t + L); s.connect(g); g.connect(lp); s.start(t); s.stop(t + L); });
      const lfo = c.createOscillator(), lg = c.createGain(), am = c.createGain(); lfo.frequency.setValueAtTime(17, t); lfo.frequency.linearRampToValueAtTime(34, t + .8); lg.gain.value = .3; am.gain.value = .7; lfo.connect(lg); lg.connect(am.gain); lfo.start(t); lfo.stop(t + L); lp.connect(am); am.connect(o); // engine flutter
      if (pan) { pan.pan.setValueAtTime(.2, t); pan.pan.linearRampToValueAtTime(-.9, t + 1.3); o.connect(pan); pan.connect(out); } else o.connect(out);
    },
  },
  // PAKO: teeth rasping back and forth, then the offcut knocks on the floor
  saw: {
    stroke(c, o, t, push) {
      const D = .17, s = c.createBufferSource(), b = c.createBiquadFilter(), am = c.createGain(), l = c.createOscillator(), lg = c.createGain(), e = c.createGain(); s.buffer = noise(c); s.loop = true;
      b.type = 'bandpass'; b.Q.value = 1.1; b.frequency.setValueAtTime(push ? 900 : 1500, t); b.frequency.linearRampToValueAtTime(push ? 1900 : 1050, t + D);
      l.type = 'sawtooth'; l.frequency.setValueAtTime(push ? 95 : 130, t); l.frequency.linearRampToValueAtTime(push ? 150 : 90, t + D); lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain);
      e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(push ? .5 : .32, t + .05); e.gain.linearRampToValueAtTime(.0001, t + D);
      s.connect(b); b.connect(am); am.connect(e); e.connect(o); s.start(t, Math.random()); l.start(t); s.stop(t + D); l.stop(t + D);
    },
    drop(c, o, t) { [[.42, 1], [.55, .45], [.63, .2]].forEach(([w, v]) => { tone(c, o, t + w, { type: 'triangle', f: 230, f2: 120, g: .2 * v, a: .002, d: .09 }); hiss(c, o, t + w, { f: 700, q: 1.5, g: .15 * v, a: .001, d: .04 }); }); },
  },
};
const TAU = Math.PI * 2;

// one player per card. ctx is made in script.js, inside the tap, because browsers only allow sound after one
export default function player(ctx, root, kit) {
  const K = KITS[kit], V = LOUD[kit] || 1, out = ctx.createGain(); out.gain.value = .0001; out.connect(ctx.master);
  let vis = true, end = null, timer = 0;
  const level = (v) => { const t = ctx.currentTime; out.gain.cancelScheduledValues(t); out.gain.setTargetAtTime(v, t, .05); };
  const hear = (e) => { const [name, arg] = [].concat(e.detail); if (vis && !document.hidden && K[name]) K[name](ctx, out, ctx.currentTime + .005, arg); };
  const io = new IntersectionObserver((es) => { vis = es[es.length - 1].isIntersecting; level(vis ? V : .0001); }, { threshold: .15 });
  out.gain.setValueAtTime(V, ctx.currentTime); root.addEventListener('snd', hear); io.observe(root);
  const wait = K.start ? K.start(ctx, out, ctx.currentTime + .03) || 0 : 0; if (K.loop) timer = setTimeout(() => { end = K.loop(ctx, out, ctx.currentTime + .02); }, wait * 1000);
  return () => { clearTimeout(timer); io.disconnect(); root.removeEventListener('snd', hear); level(.0001); setTimeout(() => { if (end) end(); out.disconnect(); }, 400); };
}
