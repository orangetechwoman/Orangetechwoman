// Orange Wrapped 2026: unwrap, then tap, swipe or use the arrow keys. Page: _build/wrapped.mjs, look: assets/wrapped.css
(() => {
  const wz = document.querySelector('.wz'); if (!wz) return;
  const $ = (s, r = wz) => r.querySelector(s), $$ = (s, r = wz) => [...r.querySelectorAll(s)];
  const shut = $('.wz-shut'), sweet = $('.wz-sweet'), body = $('.wz-body'), faces = $$('.wf'), dots = $$('.wz-dots button'), say = $('[data-say]'), ends = $$('.we > svg'), [back, next] = $$('.wz-nav button');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, tall = matchMedia('(max-width: 760px)'); let i = 0, busy = false, roll = 0;
  const near = (n) => faces.slice(n, n + 2).forEach((f) => $$('img', f).forEach((m) => { m.loading = 'eager'; })); // the next sweet's pictures are ready before it rolls in
  $$('img[data-alt]').forEach((m) => { const bad = () => { if (m.dataset.alt) { m.src = m.dataset.alt; delete m.dataset.alt; } }; m.complete && m.src && !m.naturalWidth && m.loading !== 'lazy' ? bad() : m.addEventListener('error', bad, { once: true }); });

  // sound: one short clip for each sweet (assets/wrapped/s, made by the same script as the film), started by the visitor's own tap. The speaker button mutes it and the choice is remembered
  const snd = (() => {
    const btn = $('.wz-snd'), AC = window.AudioContext || window.webkitAudioContext, clip = {}; let ctx, out, cur, off = false; try { off = localStorage.getItem('wz-snd') === '0'; } catch (x) {}
    const show = () => btn.setAttribute('aria-pressed', !off); show(); if (calm || !AC || !window.fetch) { btn.remove(); return { play() {}, load() {} }; }
    const make = () => { if (!ctx) { ctx = new AC(); out = ctx.createGain(); out.gain.value = .85; out.connect(ctx.destination); } return ctx; };
    const load = (k) => clip[k] || (clip[k] = fetch(`assets/wrapped/s/${k}.mp3`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).catch(() => { delete clip[k]; return null; }));
    const hush = () => { if (!cur) return; const { s, g } = cur, t = ctx.currentTime; g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + .09); try { s.stop(t + .1); } catch (x) {} cur = null; };
    async function play(k) { if (off) return; const c = make(), t0 = performance.now(); if (c.state !== 'running') c.resume(); hush(); const me = play.n = (play.n || 0) + 1; let b = await load(k); if (!b) return; if (b instanceof ArrayBuffer) { b = await new Promise((y, n) => { const p = c.decodeAudioData(b.slice(0), y, n); if (p && p.catch) p.catch(n); }).catch(() => null); if (!b) return; clip[k] = Promise.resolve(b); }
      if (me !== play.n || off) return; const late = (performance.now() - t0) / 1000; if (late > b.duration * .6) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.connect(g); g.connect(out); s.start(0, late > .06 ? late : 0); cur = { s, g }; }
    btn.addEventListener('click', (e) => { e.stopPropagation(); off = !off; show(); try { localStorage.setItem('wz-snd', off ? '0' : '1'); } catch (x) {} if (off) hush(); else play('roll'); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && cur) hush(); }); return { play, load };
  })();

  const paint = (f) => { ['--a', '--l', '--d', '--p'].forEach((k) => wz.style.setProperty(k, f.style.getPropertyValue(k))); };
  const count = (f) => $$('[data-to]', f).forEach((b) => { const to = +b.dataset.to; if (calm) return; const t0 = performance.now(); b.textContent = '0'; (function tick(t) { const k = Math.min(1, Math.max(0, (t - t0 - 200) / 900)), v = Math.round(to * (1 - (1 - k) ** 3)); b.textContent = v.toLocaleString('en'); if (k < 1) requestAnimationFrame(tick); })(t0); });
  const guess = (f) => { const r = $('.wroll', f); if (!r || calm) return; clearInterval(roll); let n = 0; r.textContent = '12?'; roll = setInterval(() => { r.textContent = ++n > 13 ? '' : `${12 + Math.round(Math.random() * 87)}?`; if (n > 13) { clearInterval(roll); $('.wsay', f).animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.3,1.6,.5,1)' }); } }, 95); };
  const enter = (f) => { f.classList.add('in'); count(f); guess(f); };
  const mark = () => { dots.forEach((d, n) => { d.classList.toggle('now', n === i); d.classList.toggle('had', n < i); d.toggleAttribute('aria-current', n === i); }); back.disabled = i === 0; next.disabled = i === faces.length - 1; faces.forEach((f, n) => { f.inert = n !== i; }); };

  // the sweet rolls: the old flavour leaves over the edge, the new one follows, and the twisted ends spin with it
  function go(n, quick) {
    if (n === i || n < 0 || n >= faces.length || busy) return; const a = faces[i], b = faces[n], d = n > i ? 1 : -1, up = !tall.matches, T = (v) => (up ? `translateY(${v}%)` : `translateX(${v}%)`); near(n + 1); i = n; mark(); snd.play(n ? String(n) : 'roll'); if (n + 1 < faces.length) snd.load(n + 1);
    say.textContent = b.innerText.replace(/\s+/g, ' ').slice(0, 220); clearInterval(roll); $$('.wroll').forEach((r) => { r.textContent = ''; });
    const done = () => { a.classList.remove('on', 'go', 'in'); b.classList.add('on'); b.classList.remove('go'); busy = false; };
    if (calm || quick || !a.animate) { paint(b); done(); enter(b); return; }
    busy = true; b.classList.add('go'); enter(b); const o = { duration: 520, easing: 'cubic-bezier(.5,.05,.2,1)' };
    a.animate([{ transform: T(0) }, { transform: T(-100 * d) }], o); b.animate([{ transform: T(100 * d) }, { transform: T(0) }], o).finished.then(done, done);
    const S = (v) => (up ? `scaleY(${v})` : `scaleX(${v})`); ends.forEach((e) => e.animate([{ transform: S(1) }, { transform: S(.12), offset: .25 }, { transform: S(1), offset: .5 }, { transform: S(.12), offset: .75 }, { transform: S(1) }], { duration: 560, easing: 'ease-in-out' }));
    sweet.animate([{ transform: 'none' }, { transform: `scale(.965) rotate(${-1.2 * d}deg)` }, { transform: 'none' }], { duration: 560, easing: 'ease-in-out' }); setTimeout(() => paint(b), 170); if ('party' in b.dataset) setTimeout(() => burst(22), 620);
  }

  // a handful of small sweets
  function burst(n) {
    if (calm) return; const C = dots.map((d) => [d.style.getPropertyValue('--a'), d.style.getPropertyValue('--l')]), W = wz.clientWidth, H = wz.clientHeight;
    for (let k = 0; k < n; k++) { const e = document.createElement('i'), [a, l] = C[k % C.length], x = (Math.random() - .5) * W * .95, up = -(.18 + Math.random() * .36) * H, r = (Math.random() - .5) * 1200; e.className = 'wz-bit'; e.style.setProperty('--a', a); e.style.setProperty('--l', l); e.append($('svg', dots[0]).cloneNode(true)); wz.append(e);
      const y0 = wz.clientHeight / 2; e.style.top = `${Math.min(y0, innerHeight * .46)}px`; e.animate([{ transform: 'translate(-50%,-50%) scale(.3)' }, { transform: `translate(calc(-50% + ${x * .6}px),${up}px) rotate(${r * .5}deg) scale(1)`, offset: .36, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(calc(-50% + ${x}px),${H * .8}px) rotate(${r}deg)` }], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = () => e.remove(); }
  }

  function open() {
    if (busy) return; busy = true; const f = faces[0], tag = $('.wz-tag'), show = () => { delete wz.dataset.shut; f.classList.remove('in'); void f.offsetWidth; enter(f); mark(); near(1); busy = false; next.focus({ preventScroll: true }); };
    if (calm || !tag.animate) return show(); snd.play('open'); snd.load(1);
    $('.wz-tip').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
    $$('.wte svg', tag).forEach((e) => e.animate([1, .1, 1, .1, 1, .1, 1].map((v, n) => ({ transform: `translateX(${-n * 3}%) scaleY(${v})` })).concat({ transform: 'translateX(-190%) scaleY(1)', opacity: 0 }), { duration: 820, easing: 'ease-in', fill: 'forwards' }));
    $('b', tag).animate([{ transform: 'scale(1)' }, { transform: 'scale(.92,1.05)', offset: .3 }, { transform: 'scale(.9,1.06)', offset: .72 }, { transform: 'scale(1.35)', opacity: 0 }], { duration: 860, easing: 'ease-in', fill: 'forwards' });
    setTimeout(() => burst(26), 700); setTimeout(() => { show(); sweet.animate([{ transform: 'scale(.42)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 640, easing: 'cubic-bezier(.3,1.35,.45,1)' }); }, 780);
  }

  shut.addEventListener('click', open); wz.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'), s = e.target.closest('[data-step]'); if (g) go(+g.dataset.go); else if (s) go(i + +s.dataset.step); });
  let sx = null, sy, moved = false; sweet.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; moved = false; });
  addEventListener('pointerup', (e) => { if (sx === null) return; const x = e.clientX - sx, y = e.clientY - sy; sx = null; if (Math.abs(x) > 36 && Math.abs(x) > Math.abs(y) * 1.2) { moved = true; go(i + (x < 0 ? 1 : -1)); } }); addEventListener('pointercancel', () => { sx = null; });
  sweet.addEventListener('dragstart', (e) => e.preventDefault());
  sweet.addEventListener('click', (e) => { if (moved) { moved = false; e.preventDefault(); return; } if (e.target.closest('a, button')) return; const r = sweet.getBoundingClientRect(); go(i + (e.clientX - r.left < r.width * .28 ? -1 : 1)); });
  addEventListener('keydown', (e) => { if ('shut' in wz.dataset || e.metaKey || e.ctrlKey || e.altKey) return; const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(i + d); } });

  const share = $('[data-share]'); share.addEventListener('click', async () => { const url = location.origin + '/wrapped', text = 'Orange Wrapped 2026', old = 'Share', tell = (t) => { share.textContent = t; setTimeout(() => { share.textContent = old; }, 1800); }; try { if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: text, url }); else { await navigator.clipboard.writeText(url); tell('Link copied'); } } catch (x) { if (x.name !== 'AbortError') tell('orangetechwoman.com/wrapped'); } });
  mark(); near(0); addEventListener('load', () => setTimeout(() => { near(1); snd.load('open'); }, 300));
})();
