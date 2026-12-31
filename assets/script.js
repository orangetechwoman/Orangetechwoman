(function () {
  'use strict';
  var d = document, root = d.documentElement;

  // theme toggle
  var tbtn = d.getElementById('theme'), bar = d.querySelector('meta[name="theme-color"]');
  function paintBar() { if (bar) bar.content = root.dataset.theme === 'light' ? '#FFFFFF' : '#0C0A09'; }
  paintBar();
  if (tbtn) tbtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next; paintBar();
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // between pages: show the pulsing orange, then let the next page finish the beat (half a second at most when the page is ready: it never holds a page back)
  (function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.remove('pt'); return; }
    var ptt; if (window.__pt) ptt = setTimeout(function () { root.classList.remove('pt'); }, Math.max(40, 420 - (Date.now() - window.__pt)));
    var clean = function (p) { return p.replace(/index\.html$/, '').replace(/\.html$/, ''); };
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
      var u = new URL(a.href, location.href);
      if (u.origin !== location.origin || clean(u.pathname) === clean(location.pathname) || /\.(?!html$)\w+$/.test(u.pathname)) return;
      e.preventDefault(); clearTimeout(ptt); root.style.setProperty('--pt', '0ms');
      d.querySelectorAll('.pt-veil > *').forEach(function (n) { n.style.animationName = 'none'; void n.offsetWidth; n.style.animationName = ''; });
      root.classList.add('pt'); try { sessionStorage.setItem('pt', Date.now()); } catch (x) {}
      setTimeout(function () { location.href = u.href; }, 40);
      setTimeout(function () { root.classList.remove('pt'); }, 15000);
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) root.classList.remove('pt'); });
  })();

  // mobile menu
  var mb = d.getElementById('menuBtn'), menu = d.getElementById('menu');
  if (mb && menu) {
    var setMenu = function (open) { menu.classList.toggle('open', open); mb.setAttribute('aria-expanded', String(open)); mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
    mb.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    // tap anywhere else, or press Esc, to close
    d.addEventListener('pointerdown', function (e) { if (menu.classList.contains('open') && !menu.contains(e.target) && !mb.contains(e.target)) setMenu(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); mb.focus(); } });
  }

  // images: try .jpg, .webp, .png, .jpeg, keep the labelled placeholder if none exist
  var exts = ['.jpg', '.webp', '.png', '.jpeg'];
  function loadImg(img) {
    var base = img.getAttribute('data-img'), i = 0;
    (function next() {
      if (i >= exts.length) return;
      var probe = new Image();
      probe.onload = function () { img.src = probe.src; img.classList.add('loaded'); };
      probe.onerror = function () { i++; next(); };
      probe.src = base + exts[i];
    })();
  }
  var imgs = d.querySelectorAll('img[data-img]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { loadImg(e.target); io.unobserve(e.target); } }); }, { rootMargin: '400px' });
    imgs.forEach(function (im) { io.observe(im); });
  } else imgs.forEach(loadImg);

  // small moving parts wait for the covers: they load when near the screen, or once everything else is in
  var late = [].slice.call(d.querySelectorAll('img[data-late]')), fill = function (im) { var so = im.previousElementSibling; if (so && so.dataset.srcset) { so.srcset = so.dataset.srcset; so.removeAttribute('data-srcset'); } if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); } };
  if (late.length && 'IntersectionObserver' in window) {
    var lio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { fill(e.target); lio.unobserve(e.target); } }); }, { rootMargin: '500px' });
    late.forEach(function (im) { lio.observe(im); }); window.addEventListener('load', function () { late.forEach(fill); });
  } else late.forEach(fill);

  // once the page itself is up, fetch the remaining pictures so none are blank when you scroll fast
  window.addEventListener('load', function () { d.querySelectorAll('.slot img.loaded:not([data-swipe] img), .pw-base, .box-host img, .cd-print img, .stc img, .drum-host img, .wood-host img, .board img, .tv img').forEach(function (im) { im.fetchPriority = 'low'; im.loading = 'eager'; }); });

  // case studies: click a picture to preview it on the same page (arrows, swipe, Esc)
  (function () {
    var slots = [].slice.call(d.querySelectorAll('.case .slot')).filter(function (s) { return s.querySelector('img.loaded'); });
    if (!slots.length || !window.HTMLDialogElement) return;
    var list = [], now = 0, sx = null, moved = false, box = d.createElement('dialog'), ic = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + p + '"/></svg>'; };
    var base = function (im) { return im.getAttribute('src').replace(/-800\.webp$/, ''); };
    // the gallery comes first, repeats count once
    slots.sort(function (a, b) { return (b.closest('.gal') ? 1 : 0) - (a.closest('.gal') ? 1 : 0); }).forEach(function (s) {
      var im = s.querySelector('img'), k = base(im), i = list.findIndex(function (x) { return x.k === k; });
      if (i < 0) { i = list.length; var set = im.getAttribute('srcset') || '', big = (set.split(',').pop() || '').trim().split(' ')[0]; var so = im.previousElementSibling; list.push({ k: k, im: im, av: so && so.nodeName === 'SOURCE' ? so.srcset.split(',').pop().trim().split(' ')[0] : '', t: s.dataset.t || '', l: s.dataset.l || '', mid: im.getAttribute('src'), big: big || im.getAttribute('src') }); }
      s.classList.add('zoomable'); s.tabIndex = 0; s.setAttribute('role', 'button'); s.setAttribute('aria-label', 'Preview: ' + im.alt);
      s.addEventListener('click', function () { show(i, im); box.showModal(); d.documentElement.style.overflow = 'hidden'; });
      s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); s.click(); } });
    });
    box.className = 'lb'; box.setAttribute('aria-label', 'Picture preview');
    box.innerHTML = '<img alt="" draggable="false"><p class="lb-c" aria-live="polite"></p><button type="button" class="lb-x" aria-label="Close preview">' + ic('M6 6l12 12M18 6 6 18') + '</button><button type="button" class="lb-p" aria-label="Previous picture">' + ic('M15 5l-7 7 7 7') + '</button><button type="button" class="lb-n" aria-label="Next picture">' + ic('M9 5l7 7-7 7') + '</button>';
    d.body.appendChild(box); var pic = box.querySelector('img'), cap = box.querySelector('.lb-c');
    if (list.length < 2) box.querySelectorAll('.lb-p, .lb-n').forEach(function (b) { b.hidden = true; });
    function size() { var r = +pic.dataset.r || .8, small = innerWidth <= 760, w = Math.min(innerWidth * (small ? .92 : .8), (innerHeight - (small ? 170 : 64)) * r, 1100); pic.style.width = w + 'px'; pic.style.height = w / r + 'px'; return w; }
    function show(i, from) {
      now = (i + list.length) % list.length; var it = list[now], im = from || it.im, me = now, av = it.av && /\.avif$/.test(slots[0].querySelector('img').currentSrc), mid = av ? it.mid.replace(/\.webp$/, '.avif') : it.mid, tag = function (x) { if (x.naturalWidth) { pic.dataset.r = x.naturalWidth / x.naturalHeight; size(); } };
      // the small picture is already here, so it shows at once and the sharp one replaces it
      pic.alt = it.im.alt; cap.innerHTML = '<b></b><span></span>'; cap.firstChild.textContent = it.t; cap.lastChild.textContent = it.l; tag(im); if (!im.naturalWidth) size(); pic.style.background = it.im.style.background; pic.src = im.currentSrc || mid;
      var url = size() * (devicePixelRatio || 1) > 860 ? (av ? it.av : it.big) : mid, hi = new Image(); hi.onload = function () { if (me === now) { tag(hi); pic.src = hi.src; } }; hi.src = url;
      if (list.length > 1) { var nx = list[(now + 1) % list.length]; new Image().src = av && nx.av ? nx.mid.replace(/\.webp$/, '.avif') : nx.mid; }
    }
    var shut = function () { box.close(); };
    box.addEventListener('close', function () { d.documentElement.style.overflow = ''; });
    box.querySelector('.lb-x').addEventListener('click', shut);
    box.querySelector('.lb-p').addEventListener('click', function () { show(now - 1); });
    box.querySelector('.lb-n').addEventListener('click', function () { show(now + 1); });
    box.addEventListener('click', function (e) { if (e.target === box && !moved) shut(); });
    box.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(now - 1); if (e.key === 'ArrowRight') show(now + 1); });
    box.addEventListener('pointerdown', function (e) { moved = false; sx = e.target.closest('button') ? null : e.clientX; });
    box.addEventListener('pointerup', function (e) { if (sx === null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 45 && list.length > 1) { moved = true; show(now + (dx < 0 ? 1 : -1)); } });
    window.addEventListener('resize', function () { if (box.open) size(); });
  })();

  // brand books: tap a colour to copy it, point at one to find it on the Pako chair
  d.querySelectorAll('.hex').forEach(function (b) {
    var code = b.querySelector('b'), hex = b.dataset.hex, part = d.querySelector('.chair [data-c="' + hex + '"]'), t;
    b.addEventListener('click', function () { if (!navigator.clipboard) return; navigator.clipboard.writeText(hex).then(function () { code.textContent = 'Copied'; clearTimeout(t); t = setTimeout(function () { code.textContent = hex; }, 1300); }, function () {}); });
    if (part) { ['mouseenter', 'focus'].forEach(function (e) { b.addEventListener(e, function () { part.classList.add('on'); }); }); ['mouseleave', 'blur'].forEach(function (e) { b.addEventListener(e, function () { part.classList.remove('on'); }); }); }
  });

  // case studies: drag between two versions of a design, and pins that light up their note
  d.querySelectorAll('.cmp').forEach(function (c) { var r = c.querySelector('input'), set = function () { c.style.setProperty('--x', r.value + '%'); c.classList.toggle('at-l', r.value < 38); c.classList.toggle('at-r', r.value > 62); }; r.addEventListener('input', set); set();
    var to = function (e) { var b = c.getBoundingClientRect(); r.value = Math.max(0, Math.min(100, (e.clientX - b.left) / b.width * 100)); set(); };
    c.addEventListener('pointerdown', function (e) { c.setPointerCapture(e.pointerId); to(e); }); c.addEventListener('pointermove', function (e) { if (c.hasPointerCapture(e.pointerId)) to(e); }); });
  d.querySelectorAll('.pins').forEach(function (box) {
    var all = box.querySelectorAll('[data-pin]'), light = function (n) { all.forEach(function (x) { x.classList.toggle('on', x.dataset.pin === n); }); };
    all.forEach(function (x) { ['pointerenter', 'focus', 'click'].forEach(function (ev) { x.addEventListener(ev, function () { light(x.dataset.pin); }); }); });
  });

  // the page rises in. What is on screen when a page opens floats up by itself (.rise in styles.css).
  // Everything further down follows the scroll: it rises and brightens as you pull it up, and sinks again when you go back
  (function () {
    d.querySelectorAll('.reveal').forEach(function (el) { el.classList.remove('reveal'); });
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var SPAN = .46, FAR = .17, RIPPLE = .1, EASE = 6.5; // share of the screen a block needs to settle, how far it travels, how much later the right side starts, how tightly it follows the finger
    var html = d.documentElement, covered = function () { return html.classList.contains('splash') || html.classList.contains('pt'); };
    var list = [].slice.call(d.querySelectorAll('.hero-intro, .hero-poster, .sec-head, .page-head .big, .page-head .lede, .filters, .card, .proj-row, .more-link, .fact-tag, .hero-title, .go-play, .about-hero > *, .about-body > *, .deck-sec .eyebrow, .deck-sec .big, .deck, .index li, .contact > *, .case-hero .hero-grid > *, .mcard, .cs-head, .peel-text > p, .slip-wrap, .xt, .cmp, .cmp-sec > div > p, .pin-pic, .pin-notes li, .decision > *, .swatch, .sw-note, .pips li, .gal > *, .three > *, .team li, .band, .next, .book .r, .p-grid .pic'));
    // one rise at a time: skip anything sitting inside a block that already rises
    list = list.filter(function (el) { return !list.some(function (o) { return o !== el && o.contains(el); }); });
    var y0 = window.pageYOffset, h0 = window.innerHeight, first = [], items = [];
    list.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top + y0 < h0 * .97) first.push(el); else items.push({ el: el, v: -1, off: 0 }); });

    // 1. the opening screen slides in only from behind the splash or the orange between pages. Opened directly, it is simply there
    if (covered() && y0 < 40) {
      first.forEach(function (el) { el.classList.add('rise'); });
      var open = function () {
        first.forEach(function (el, n) {
          var late = Math.min(n, 5) * 45; el.style.setProperty('--late', late + 'ms'); void el.offsetWidth; el.classList.add('up');
          setTimeout(function () { el.classList.remove('rise', 'up'); el.style.removeProperty('--late'); }, late + 800);
        });
      };
      if (covered() && window.MutationObserver) { var mo = new MutationObserver(function () { if (!covered()) { mo.disconnect(); open(); } }); mo.observe(html, { attributes: true, attributeFilter: ['class'] }); } else open();
    }

    // 2. the rest follows the scroll, with a little weight so it glides instead of jerking
    var raf = 0, last = 0;
    var step = function (now) {
      raf = 0; var dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      var y = window.pageYOffset, h = window.innerHeight, w = html.clientWidth, end = html.scrollHeight - h, k = 1 - Math.exp(-dt * EASE), busy = false;
      var seen = items.map(function (it) { return it.el.offsetWidth ? it.el.getBoundingClientRect() : null; });
      items.forEach(function (it, n) {
        var r = seen[n]; if (!r) return;
        var top = r.top - it.off + y, from = top - h + h * RIPPLE * Math.max(0, r.left / w), to = Math.min(from + h * SPAN, end - 8), t;
        if (top < h * .97 || to <= from) t = top < h * .97 ? 1 : +(y >= to); else t = Math.max(0, Math.min(1, (y - from) / (to - from)));
        if (it.v < 0 || r.bottom - it.off < 0) it.v = t; else { it.v += (t - it.v) * k; if (Math.abs(t - it.v) < .002) it.v = t; else busy = true; }
        if (it.v === it.was) return; it.was = it.v;
        if (it.v === 1) { it.off = 0; it.el.style.opacity = it.el.style.translate = it.el.style.willChange = ''; return; }
        it.off = Math.round(Math.pow(1 - it.v, 1.6) * h * FAR * 10) / 10;
        it.el.style.opacity = (it.v * it.v * (3 - 2 * it.v)).toFixed(3); it.el.style.translate = '0 ' + it.off + 'px'; it.el.style.willChange = 'translate, opacity';
      });
      if (busy) raf = requestAnimationFrame(step); else last = 0;
    };
    var wake = function () { if (!raf) raf = requestAnimationFrame(step); };
    window.addEventListener('scroll', wake, { passive: true }); window.addEventListener('resize', wake); window.addEventListener('load', wake);
    if (window.ResizeObserver) new ResizeObserver(wake).observe(d.body);
    step(0);
  })();

  // the footer waits underneath and the page slides up off it, like a curtain. Only when the whole footer fits on the screen, or its top could never be seen
  (function () {
    var main = d.querySelector('main'), foot = d.querySelector('.site-footer'), bar = foot && foot.querySelector('.bar'), html = d.documentElement; if (!main || !foot) return;
    var fits = false, wait = 0;
    var look = function () {
      wait = 0; var h = window.innerHeight, b = main.getBoundingClientRect().bottom;
      html.classList.toggle('curtain', fits && b < h * 1.6); // only near the end, so nothing hides under the page the rest of the time
      // iPhone Safari: the colour behind its floating address bar follows the footer (see .at-end in styles.css)
      html.classList.toggle('at-end', fits ? b < h - 2 : bar.getBoundingClientRect().top < h);
    };
    var go = function () { if (!wait) wait = requestAnimationFrame(look); };
    var size = function () { fits = foot.offsetHeight <= window.innerHeight - 64; go(); };
    window.addEventListener('scroll', go, { passive: true }); window.addEventListener('resize', size); window.addEventListener('load', size);
    if (window.ResizeObserver) new ResizeObserver(size).observe(foot);
    size();
  })();

  // 3D slabs (Home hero + Work cards): spin by themselves, drag to spin. With data-items (hero) the hidden side swaps to the next illustration
  d.querySelectorAll('.dk-root').forEach(function (root, idx) {
    var stage = root.querySelector('.dk-stage'), slab = root.querySelector('.dk-slab');
    var faces = [root.querySelector('.dk-front'), root.querySelector('.dk-back')];
    var items = []; try { items = JSON.parse(root.getAttribute('data-items')) || []; } catch (_) {}
    var N = items.length, isLink = root.tagName === 'A', dist = 0;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ry = N ? -55 : -40 - (idx % 4) * 38, rx = -3, trx = -3, vel = 0, last = 0, raf = 0, drag = false, lx = 0, lt = 0, vis = 0, fi = [0, 1], onscreen = !('IntersectionObserver' in window);
    if (!N) ry = still ? -22 : +(root.getAttribute('data-ry') || ry);
    var drumHost = root.querySelector('.drum-host'), draw = null;
    var D = Math.PI / 180;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var n180 = function (a) { return ((a + 180) % 360 + 360) % 360 - 180; };
    // pictures are fetched four at a time as the case turns, the smaller file on slow lines, and a side only ever gets one that has arrived
    var net = navigator.connection || {}, slow = net.saveData || /2g|3g/.test(net.effectiveType || '') || (net.downlink && net.downlink < 1.5);
    if (N) items.forEach(function (it) { if (it.m && (slow || root.clientWidth * (window.devicePixelRatio || 1) < 560)) it.s = it.m; });
    if (N && /\.avif$/.test(faces[0].querySelector('img').currentSrc)) items.forEach(function (it) { if (it.a) it.s = it.s.replace(/\.webp$/, '.avif'); });
    var fetchAhead = function (from) { for (var a = 0; a < 5; a++) { var it = items[(from + a) % N]; if (!it.img) { it.img = new Image(); it.img.decoding = 'async'; it.img.src = it.s; } } };
    var arrived = function (n) { var im = items[n].img; return im && im.complete && im.naturalWidth > 0; };
    var nextUp = function (from) { fetchAhead(from + 1); for (var a = 1; a < 6; a++) if (arrived((from + a) % N)) return (from + a) % N; return (from + 1) % N; };
    var paint = function (k) {
      var f = faces[k], it = items[fi[k]], im = f.querySelector('img');
      if (im.parentNode.nodeName === 'PICTURE') im.parentNode.replaceWith(im); im.removeAttribute('srcset'); // free the first picture from its list of sizes
      im.src = it.s; im.alt = it.l;
      f.querySelector('.dk-t').textContent = it.l; f.querySelector('.dk-n').textContent = pad(fi[k] + 1);
    };
    var render = function () {
      slab.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      var th = n180(ry), front = Math.abs(th) < 90;
      if (N && front !== (vis === 0)) { vis = front ? 0 : 1; var hid = vis ^ 1; fi[hid] = nextUp(fi[vis]); paint(hid); }
      if (draw) { draw(ry, rx, still); return; }
      slab.style.setProperty('--th', th.toFixed(1) + 'deg');
      slab.style.setProperty('--e', Math.abs(Math.sin(th * D)).toFixed(3));
      slab.style.setProperty('--shf', (50 + th * .5).toFixed(1) + '%');
      slab.style.setProperty('--shb', (50 + n180(ry - 180) * .5).toFixed(1) + '%');
    };
    var frame = function (t) {
      var dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
      if (!drag) {
        var sp = still ? 0 : (N ? 118 : 85) * (.45 + .55 * Math.abs(Math.sin(ry * D)));
        ry += (sp + vel) * dt; vel *= Math.exp(-2.4 * dt);
        if (ry > 720 || ry < -720) ry %= 360;
      }
      rx += (trx - rx) * Math.min(1, dt * 6);
      render();
      raf = onscreen && !d.hidden ? requestAnimationFrame(frame) : 0;
    };
    var start = function () { if (!raf && onscreen && !d.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onscreen = es[es.length - 1].isIntersecting; if (onscreen) start(); }, { threshold: .05 }).observe(stage);
    d.addEventListener('visibilitychange', start);
    stage.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      drag = true; dist = 0; lx = e.clientX; lt = performance.now(); vel = 0;
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    });
    stage.addEventListener('pointermove', function (e) {
      if (drag) {
        var now = performance.now(), dx = e.clientX - lx;
        dist += Math.abs(dx);
        ry += dx * .55; vel = dx * .55 / Math.max(.008, (now - lt) / 1000) * .5; lx = e.clientX; lt = now;
        if (still) render();
      } else if (e.pointerType === 'mouse') {
        var r = stage.getBoundingClientRect();
        trx = -3 + ((e.clientY - r.top) / r.height - .5) * 14;
      }
    });
    var up = function () { if (!drag) return; drag = false; if (performance.now() - lt > 120) vel = 0; vel = Math.max(-500, Math.min(500, vel)); if (still) vel = 0; start(); };
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    stage.addEventListener('pointerleave', function () { trx = -3; });
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); vel += 260; if (still) { ry += 30; render(); } else start(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); vel -= 260; if (still) { ry -= 30; render(); } else start(); }
    });
    // on Work cards a tap opens the case study, a drag only spins
    if (isLink) {
      root.addEventListener('click', function (e) { if (dist > 8) e.preventDefault(); dist = 0; });
      root.addEventListener('dragstart', function (e) { e.preventDefault(); });
    }
    // the talking drum is a WebGL scene: load it only when its card is near the screen
    if (drumHost) {
      var load = function () {
        if (d.readyState !== 'complete') { window.addEventListener('load', load, { once: true }); return; }
        in3d(function () { return import('./drum.js').then(function (m) {
          draw = m.default(root, drumHost); drumHost.classList.add('ready'); render();
          window.addEventListener('resize', render);
        }); });
      };
      if ('IntersectionObserver' in window) { var near = new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) { near.disconnect(); load(); } }, { rootMargin: '120px' }); near.observe(root); } else load();
    }
    render();
    if (!still) start();
  });

  // the 3D covers take turns, when the page is quiet and they are really about to be seen, so the page never freezes while they get ready (a still picture shows until then)
  var queue = [], busy3d = false, calm3d = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 2500 }); } : function (f) { setTimeout(f, 350); };
  function next3d() { if (busy3d || !queue.length) return; busy3d = true; var go = queue.shift(); calm3d(function () { go().catch(function () {}).then(function () { setTimeout(function () { busy3d = false; next3d(); }, 250); }); }); }
  function in3d(f) { queue.push(f); next3d(); }

  // Home: the wall of designs
  var wall = d.querySelector('.pool'); if (wall) import('./pool.js').then(function (m) { m.default(wall); }).catch(function () { wall.hidden = true; });

  // The 100 Days TV, the Platter billboard, the PAKO saw, the Fresh Cookie Lab box and the Stemma cards: load near the screen, play only while visible
  d.querySelectorAll('.tv, .wood, .box3d, .board, .stc').forEach(function (set) {
    var ctl = null, vis = false;
    var load = function () { if (d.readyState !== 'complete' && !set.classList.contains('tv')) { window.addEventListener('load', load, { once: true }); return; } var three = set.classList.contains('box3d') || set.classList.contains('stc'), up = function (m) { ctl = m.default(set); set.tvCtl = ctl; if (ctl) ctl.play(vis); };
      if (three) return in3d(function () { return (set.classList.contains('box3d') ? import('./box.js') : import('./cards.js')).then(up); });
      (set.classList.contains('wood') ? import('./wood.js') : set.classList.contains('board') ? import('./billboard.js') : import('./tv.js')).then(up).catch(function () {}); };
    if (!('IntersectionObserver' in window)) { vis = true; load(); return; }
    var near = new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) { near.disconnect(); load(); } }, { rootMargin: set.classList.contains('box3d') || set.classList.contains('stc') ? '120px' : '600px' }); near.observe(set);
    new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; if (ctl) ctl.play(vis); }, { threshold: .2 }).observe(set);
  });

  // Fresh Cookie Lab Ads feed: scrolls only while visible
  d.querySelectorAll('.feed').forEach(function (f) {
    if (!('IntersectionObserver' in window)) { f.classList.add('go'); return; }
    new IntersectionObserver(function (es) { f.classList.toggle('go', es[es.length - 1].isIntersecting); }, { threshold: .05 }).observe(f);
  });

  // Shoplamy: the pieces hop out only while on screen
  d.querySelectorAll('.pop').forEach(function (p) {
    if (!('IntersectionObserver' in window)) { p.classList.add('go'); return; }
    new IntersectionObserver(function (es) { p.classList.toggle('go', es[es.length - 1].isIntersecting); }, { threshold: .15 }).observe(p);
  });

  // Stemma book: turn the business card, light up one part of the crest
  d.querySelectorAll('.st-flip').forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }); });
  d.querySelectorAll('.st-arms').forEach(function (a) {
    var big = a.querySelector('.st-big'), bs = a.querySelectorAll('[data-part]'), kept = '';
    var show = function (p) { big.classList.toggle('pick', !!p); big.querySelectorAll('[data-p]').forEach(function (g) { g.classList.toggle('on', g.dataset.p === p); }); };
    bs.forEach(function (b) { var p = b.dataset.part; b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(p); }); b.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') show(kept); });
      b.addEventListener('click', function () { kept = kept === p ? '' : p; bs.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.part === kept); }); show(kept); }); });
  });

  // Koma Wa Ooo bus: drives only while on screen
  d.querySelectorAll('.bus').forEach(function (bus) {
    var art = bus.querySelector('image[data-href]');
    var dress = function () { if (art) art.setAttribute('href', art.getAttribute('data-href')); art = null; }; // the posters on its side load when it is near
    if ('IntersectionObserver' in window) { var by = new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) { by.disconnect(); dress(); } }, { rootMargin: '900px' }); by.observe(bus); } else dress();
    var set = function (v) { bus.classList.toggle('go', v); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { set(es[es.length - 1].isIntersecting); }, { threshold: .15 }).observe(bus); else set(true);
  });

  // Work page speaker buttons: one card plays at a time (the sounds are in sound.js). Sound may only begin inside a tap, so the audio is opened here
  var talking = null, audio = null;
  d.querySelectorAll('.snd-btn[data-kit]').forEach(function (b) {
    var art = b.closest('.tile').querySelector('.dk-root'), stop = null;
    var off = function () { b.setAttribute('aria-pressed', 'false'); if (stop) stop(); stop = null; if (talking === off) talking = null; };
    b.addEventListener('click', function () {
      if (talking === off) { off(); return; }
      if (talking) talking();
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      if (!audio) { audio = new A(); audio.master = audio.createDynamicsCompressor(); audio.master.connect(audio.destination); }
      if (audio.resume) audio.resume();
      talking = off; b.setAttribute('aria-pressed', 'true');
      import('./sound.js').then(function (m) { if (talking === off) stop = m.default(audio, art, b.getAttribute('data-kit')); }).catch(off);
    });
  });
  d.addEventListener('visibilitychange', function () { if (audio) { if (d.hidden) audio.suspend(); else audio.resume(); } });

  // get the next page's cover ready: once a project has been on screen for a moment, or as soon as it is touched or pointed at
  var lean = (navigator.connection || {}).saveData, warm = function (el) {
    if (el.warm || lean) return; el.warm = 1; var a = JSON.parse(el.getAttribute('data-ahead')), p = d.createElement('picture'), so = d.createElement('source'), im = new Image();
    so.type = 'image/avif'; so.sizes = a.z; so.srcset = a.s; p.appendChild(so); p.appendChild(im); im.sizes = a.z; im.src = a.f;
  };
  var ahead = d.querySelectorAll('[data-ahead]');
  ahead.forEach(function (el) { ['pointerdown', 'pointerenter', 'focusin'].forEach(function (n) { el.addEventListener(n, function () { warm(el); }, { passive: true }); }); });
  if (ahead.length && 'IntersectionObserver' in window) window.addEventListener('load', function () {
    var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { clearTimeout(e.target.dwell); if (e.isIntersecting && !e.target.warm) e.target.dwell = setTimeout(function () { warm(e.target); io2.unobserve(e.target); }, 1200); }); }, { threshold: .5 });
    ahead.forEach(function (el) { io2.observe(el); });
  });

  // the next page itself: fetched the moment a link is touched or pointed at, so it is usually here before the finger lifts (browsers with speculation rules do this by themselves)
  if (!lean && !(HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules'))) {
    var got = {}, page = function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.origin !== location.origin || a.pathname === location.pathname || /\.(?!html$)\w+$/.test(a.pathname) || got[a.pathname]) return; got[a.pathname] = 1; fetch(a.href, { credentials: 'same-origin' }).catch(function () {}); };
    ['touchstart', 'pointerover', 'focusin'].forEach(function (n) { d.addEventListener(n, page, { passive: true }); });
  }

  // anything that moves for ever rests while it is off the screen, so scrolling stays smooth
  if ('IntersectionObserver' in window) { var rest = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('off', !e.isIntersecting); }); }, { rootMargin: '80px' }); d.querySelectorAll('.sc, .roll, .marquee, .bus, .lp-app, .wband, .d-seal, .mq').forEach(function (el) { rest.observe(el); }); }

  // work filters
  var grid = d.getElementById('grid');
  if (grid) {
    var chips = d.querySelectorAll('.chip'), empty = d.getElementById('empty');
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var f = c.getAttribute('data-filter'), n = 0;
        chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        grid.querySelectorAll('.card').forEach(function (card) {
          var show = f === 'All' || card.getAttribute('data-filters').split('|').indexOf(f) > -1;
          card.hidden = !show; if (show) n++;
        });
        if (empty) empty.hidden = n > 0;
      });
    });
    // arriving from a Home card: work.html#filter=Branding
    var fromHash = function (scroll) {
      var m = /^#filter=(.+)$/.exec(location.hash); if (!m) return;
      var want = decodeURIComponent(m[1]);
      chips.forEach(function (c) { if (c.getAttribute('data-filter') === want) c.click(); });
      var bar = d.querySelector('.filters');
      if (scroll && bar) setTimeout(function () { bar.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
    };
    fromHash(!window.__top); // a refresh always starts at the top (see <head>)
    window.addEventListener('hashchange', function () { fromHash(true); });
  }

  // card deck: a fan on desktop (click a card to bring it to the front), one straight row on phones (tap a card to open it)
  var deck = d.getElementById('deck');
  if (deck) {
    var cards = Array.prototype.slice.call(deck.children), order = cards.slice();
    var tilt = [-6, -2, 2, -3, 5], offY = [30, 12, 20, 8, 22];
    function layout() {
      if (window.innerWidth <= 760) { cards.forEach(function (c) { c.style.cssText = ''; }); deck.style.height = ''; return; }
      var w = cards[0].offsetWidth, h = cards[0].offsetHeight, W = deck.clientWidth, step = Math.max(60, Math.min(w * .94, (W - w) / (cards.length - 1)));
      order.forEach(function (c, i) { c.style.zIndex = i + 1; c.style.left = i * step + 'px'; c.style.top = offY[i] + 'px'; c.style.transform = 'rotate(' + tilt[i] + 'deg)'; });
      deck.style.height = h + 110 + 'px';
    }
    cards[0].classList.add('open');
    cards.forEach(function (c) {
      var shuffle = function () {
        if (window.innerWidth <= 760) { cards.forEach(function (x) { x.classList.toggle('open', x === c); }); return; }
        var top = order[order.length - 1];
        if (c === top) { order.unshift(order.pop()); } else { order.splice(order.indexOf(c), 1); order.push(c); }
        layout();
      };
      // the arrow is a real link to the matching Work filter, so it must not shuffle the deck
      c.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.go')) return; shuffle(); });
      c.addEventListener('keydown', function (e) { if (e.target === c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); shuffle(); } });
    });
    layout();
    window.addEventListener('resize', layout);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(layout);
  }

  // hero headline: cycle through a few facts, smooth cross-fade
  var title = d.getElementById('heroTitle');
  if (title) {
    var facts = title.querySelectorAll('.fact'), cur = 0, timer = null;
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var tag = d.querySelector('.fact-tag'), bite = function () { if (calm || !tag) return; tag.classList.remove('run'); void tag.offsetWidth; tag.classList.add('run'); }; // the orange fills up until the next fact
    var next = function () {
      if (timer) bite();
      var a = facts[cur]; cur = (cur + 1) % facts.length; var b = facts[cur];
      a.classList.remove('on'); a.classList.add('out'); a.setAttribute('aria-hidden', 'true');
      b.classList.remove('out'); b.classList.add('on'); b.removeAttribute('aria-hidden');
      setTimeout(function () { a.classList.remove('out'); }, 850);
    };
    var start = function () { if (!timer && facts.length > 1 && !calm) { timer = setInterval(next, 2800); bite(); } };
    var stop = function () { clearInterval(timer); timer = null; };
    if (tag) tag.addEventListener('click', function () { var on = timer; stop(); next(); if (on) start(); });
    // only runs while the section is on screen, so the first line is there when you arrive
    var seen = false, sync = function () { seen && !d.hidden ? start() : stop(); };
    d.addEventListener('visibilitychange', sync);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; sync(); }, { threshold: .35 }).observe(title);
    else { seen = true; sync(); }
  }

  // Home intro: the last sentence types itself out, once the splash has cleared. The space is kept, so nothing jumps.
  var typed = d.getElementById('typed');
  if (typed && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var words = typed.textContent, html = d.documentElement, n = 0;
    typed.innerHTML = '<span class="sr-only"></span><span aria-hidden="true"><span></span><i class="caret"></i><span class="ghost"></span></span>';
    typed.firstChild.textContent = words;
    var shown = typed.lastChild.firstChild, ghost = typed.lastChild.lastChild;
    var put = function () { shown.textContent = words.slice(0, n); ghost.textContent = words.slice(n); };
    var type = function () { n++; put(); if (n < words.length) setTimeout(type, 38); else typed.classList.add('done'); };
    var go = function () { setTimeout(type, 450); };
    put();
    if (html.classList.contains('splash') && window.MutationObserver) {
      var mo = new MutationObserver(function () { if (!html.classList.contains('splash')) { mo.disconnect(); go(); } });
      mo.observe(html, { attributes: true, attributeFilter: ['class'] });
    } else go();
  }

  // Play page
  var play = d.getElementById('game');
  if (play) import('./game.js').then(function (m) { m.default(play); });

  // Contact page: the brief that writes a letter
  var form = d.getElementById('form');
  if (form) import('./brief.js').then(function (m) { m.default(form); });
})();
