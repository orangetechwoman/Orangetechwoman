(function () {
  'use strict';
  var d = document, root = d.documentElement;

  // theme toggle
  var tbtn = d.getElementById('theme');
  if (tbtn) tbtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // mobile menu
  var mb = d.getElementById('menuBtn'), menu = d.getElementById('menu');
  if (mb && menu) {
    mb.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      mb.setAttribute('aria-expanded', String(open));
      mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) { menu.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });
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

  // reveal on scroll
  var rev = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }); }, { threshold: .08 });
    rev.forEach(function (el) { ro.observe(el); });
  } else rev.forEach(function (el) { el.classList.add('in'); });


  // hero: one card at a time. Click / tap / swipe / arrows to flip to the next; tilt + holo shine follow the pointer
  (function () {
    var root = d.querySelector('.hero-stack');
    if (!root) return;
    var stage = root.querySelector('.dk-stage'), tilt = root.querySelector('.dk-tilt'), flip = root.querySelector('.dk-flip'), glare = root.querySelector('.dk-glare');
    var cards = [].slice.call(root.querySelectorAll('.scard')), cnt = root.querySelector('.dcount b');
    var cur = 0, busy = false, sx = 0, sy = 0, down = false, moved = false;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var swap = function (to) {
      cards[cur].classList.remove('on'); cards[cur].setAttribute('aria-hidden', 'true');
      cur = to; cards[cur].classList.add('on'); cards[cur].removeAttribute('aria-hidden');
      cnt.textContent = pad(cur + 1);
    };
    var go = function (dir) {
      if (busy) return;
      var to = (cur + dir + cards.length) % cards.length;
      if (still || !flip.animate) { swap(to); return; }
      busy = true;
      var a = flip.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(' + (-90 * dir) + 'deg)' }], { duration: 230, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards' });
      a.finished.then(function () {
        swap(to);
        var b = flip.animate([{ transform: 'rotateY(' + (90 * dir) + 'deg)' }, { transform: 'rotateY(0deg)' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
        a.cancel();
        return b.finished;
      }).then(function () { busy = false; }, function () { busy = false; });
    };
    var aim = function (e) {
      var r = stage.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      px = Math.max(0, Math.min(1, px)); py = Math.max(0, Math.min(1, py));
      if (!still) tilt.style.transform = 'rotateY(' + ((px - .5) * 22) + 'deg) rotateX(' + ((.5 - py) * 18) + 'deg)';
      glare.style.setProperty('--mx', (px * 100) + '%'); glare.style.setProperty('--my', (py * 100) + '%'); glare.style.setProperty('--hx', (px * 100) + '%');
    };
    var rest = function () { tilt.classList.remove('live'); tilt.style.transform = ''; };
    stage.addEventListener('pointerenter', function () { tilt.classList.add('live'); });
    stage.addEventListener('pointermove', aim);
    stage.addEventListener('pointerleave', function () { if (!down) rest(); });
    stage.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      down = true; moved = false; sx = e.clientX; sy = e.clientY; stage.classList.add('live');
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    });
    stage.addEventListener('pointerup', function (e) {
      if (!down) return; down = false; stage.classList.remove('live');
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) go(1);
      if (e.pointerType !== 'mouse') rest();
    });
    stage.addEventListener('pointercancel', function () { down = false; stage.classList.remove('live'); rest(); });
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    root.querySelector('.dnext').addEventListener('click', function () { go(1); });
    root.querySelector('.dprev').addEventListener('click', function () { go(-1); });
  })();

  // work filters
  var grid = d.getElementById('grid');
  if (grid) {
    var chips = d.querySelectorAll('.chip'), count = d.getElementById('count'), empty = d.getElementById('empty');
    var all = grid.querySelectorAll('.card');
    function stagger() { var v = 0; all.forEach(function (c) { c.classList.remove('off'); if (!c.hidden) { if (v % 2) c.classList.add('off'); v++; } }); }
    stagger();
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var f = c.getAttribute('data-filter'), n = 0;
        chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        grid.querySelectorAll('.card').forEach(function (card) {
          var show = f === 'All' || card.getAttribute('data-filters').split('|').indexOf(f) > -1;
          card.hidden = !show; if (show) { n++; card.classList.add('in'); }
        });
        stagger();
        if (count) count.textContent = '(' + String(n).padStart(2, '0') + ')';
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
    fromHash(true);
    window.addEventListener('hashchange', function () { fromHash(true); });
  }

  // card deck: fan on desktop, stack on mobile; click a card to bring it to the front
  var deck = d.getElementById('deck');
  if (deck) {
    var cards = Array.prototype.slice.call(deck.children), order = cards.slice();
    var tilt = [-6, -2, 2, 6], tiltM = [-3, 2, -2, 3], offY = [30, 12, 18, 6];
    function layout() {
      var mobile = window.innerWidth <= 760, w = cards[0].offsetWidth, h = cards[0].offsetHeight, W = deck.clientWidth;
      var step = mobile ? 0 : Math.max(60, Math.min(w * .88, (W - w) / (cards.length - 1)));
      order.forEach(function (c, i) {
        c.style.zIndex = i + 1;
        c.style.left = (mobile ? Math.max(0, (W - w) / 2) + (i % 2 ? 8 : -8) : i * step) + 'px';
        c.style.top = (mobile ? i * 84 : offY[i]) + 'px';
        c.style.transform = 'rotate(' + (mobile ? tiltM[i] : tilt[i]) + 'deg)';
      });
      deck.style.height = (mobile ? (cards.length - 1) * 84 + h + 30 : h + 110) + 'px';
    }
    cards.forEach(function (c) {
      var shuffle = function () {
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
    var next = function () {
      var a = facts[cur]; cur = (cur + 1) % facts.length; var b = facts[cur];
      a.classList.remove('on'); a.classList.add('out'); a.setAttribute('aria-hidden', 'true');
      b.classList.remove('out'); b.classList.add('on'); b.removeAttribute('aria-hidden');
      setTimeout(function () { a.classList.remove('out'); }, 950);
    };
    var start = function () { if (!timer && facts.length > 1 && !calm) timer = setInterval(next, 2600); };
    var stop = function () { clearInterval(timer); timer = null; };
    start();
    d.addEventListener('visibilitychange', function () { d.hidden ? stop() : start(); });
  }

  // contact form -> mailto (static site, no backend)
  var form = d.getElementById('form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, note = d.getElementById('formNote');
    if (!f.name.value.trim() || !/^\S+@\S+\.\S+$/.test(f.email.value) || !f.msg.value.trim()) { note.textContent = 'Please fill in your name, a valid email and a message.'; return; }
    var to = d.querySelector('.mail a').textContent.trim();
    var body = f.msg.value + '\n\n— ' + f.name.value + ' (' + f.email.value + ')';
    location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Hello from ' + f.name.value) + '&body=' + encodeURIComponent(body);
    note.textContent = 'Opening your email app… if nothing opens, write to ' + to + ' directly.';
  });
})();
