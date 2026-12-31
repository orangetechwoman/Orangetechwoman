// Sounds: the AFRIKA talking drum and the Koma Wa Ooo bus conductor on the Work page, the generator in the Naija Nostalgia case study.
// The animations announce their moments with a "snd" event; a speaker button turns the sound on. One plays at a time, and only while it is on screen.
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
// recordings are fetched on the first tap only
const clips = {}, load = (c, f) => clips[f] || (clips[f] = fetch(new URL(f, import.meta.url)).then((r) => { if (!r.ok) throw r; return r.arrayBuffer(); }).then((b) => new Promise((ok, no) => c.decodeAudioData(b, ok, no))).catch(() => { delete clips[f]; return null; }));
const play = (c, out, b, t, from = 0, len = b.duration - from, g = 1) => { const s = c.createBufferSource(), e = c.createGain(); e.gain.value = g; s.buffer = b; s.connect(e); e.connect(out); s.start(t, from, len); };
export { hiss, tone }; // also used by assets/extras.js
const rnd = (a, b) => a + Math.random() * (b - a);

// how loud each card plays, so none of them jumps out
export const LOUD = { gen: 1.5, drum: 1.05, bus: 1.2 };

// each card's sounds, by event name. `start` plays when the sound is switched on, `loop` runs for as long as the card is on screen
export const KITS = {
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
  // AFRIKA: a gangan. talking-drum.mp3 holds an opening roll and four phrases in low, mid and high tones, 3 s apart; the strokes fall where the 3D stick lands
  drum: {
    start(c, o) { this.b = null; this.n = 0; this.on = false; load(c, 'talking-drum.mp3').then((b) => { if (!b) return; this.b = b; this.free = c.currentTime + .95; play(c, o, b, c.currentTime + .01, 0, 2.9); }); },
    hit(c, o, t, i) {
      if (!this.b || t < this.free || (this.on && i)) return; // a phrase starts on the first beat; the very first one may join in half way
      const at = [0, .32, .64, 1.28, 1.6][i]; play(c, o, this.b, t, 3 + this.n++ % 4 * 3 + at, 2.95 - at); this.on = true;
    },
  },
  // Koma Wa Ooo: the conductor shouts for passengers, and the bus roars past under him. koma-wa-ooo.mp3: "Koma! Koma! Koma wa ooo!", the last call starts at 1.27 s
  bus: {
    call(c, o, short) { const t = c.currentTime; if (!this.b || t < this.till) return; const from = short ? 1.27 : 0; play(c, o, this.b, t + .02, from); this.till = t + this.b.duration - from - .7; },
    start(c, o) { this.b = null; this.till = 0; this.n = 0; load(c, 'koma-wa-ooo.mp3').then((b) => { this.b = b; this.call(c, o); }); },
    voom(c, out, t) {
      this.call(c, out, this.n++ % 2 === 0);
      const L = 2.3, o = c.createGain(), lp = c.createBiquadFilter(), pan = c.createStereoPanner ? c.createStereoPanner() : null;
      lp.type = 'lowpass'; lp.Q.value = 4; lp.frequency.setValueAtTime(260, t); lp.frequency.exponentialRampToValueAtTime(1500, t + .75); lp.frequency.exponentialRampToValueAtTime(180, t + L);
      o.gain.setValueAtTime(.0001, t); o.gain.exponentialRampToValueAtTime(.15, t + .5); o.gain.setValueAtTime(.15, t + .8); o.gain.exponentialRampToValueAtTime(.0001, t + L);
      [[1, 'sawtooth', .5], [1.012, 'sawtooth', .4], [.5, 'square', .35]].forEach(([m, w, v]) => { const s = c.createOscillator(), g = c.createGain(); s.type = w; g.gain.value = v; s.frequency.setValueAtTime(58 * m, t); s.frequency.exponentialRampToValueAtTime(168 * m, t + .8); s.frequency.exponentialRampToValueAtTime(74 * m, t + L); s.connect(g); g.connect(lp); s.start(t); s.stop(t + L); });
      const lfo = c.createOscillator(), lg = c.createGain(), am = c.createGain(); lfo.frequency.setValueAtTime(17, t); lfo.frequency.linearRampToValueAtTime(34, t + .8); lg.gain.value = .3; am.gain.value = .7; lfo.connect(lg); lg.connect(am.gain); lfo.start(t); lfo.stop(t + L); lp.connect(am); am.connect(o); // engine flutter
      if (pan) { pan.pan.setValueAtTime(.2, t); pan.pan.linearRampToValueAtTime(-.9, t + 1.3); o.connect(pan); pan.connect(out); } else o.connect(out);
    },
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
