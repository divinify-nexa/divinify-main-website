(function () {
  var root = document.querySelector('[data-home="v2"]');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Floating glow: one slow light per engraved section. It writes --px/--py, the
        mask that reveals the line art. */
  var lights = [
    { sec: 'hero',  cx: 0.55, ax: 0.14, cy: 0.46, ay: 0.20, x: 0.55, y: 0.44 },
    { sec: 'build', cx: 0.10, ax: 0.05, cy: 0.50, ay: 0.20, x: 0.10, y: 0.50 },
    { sec: 'cta',   cx: 0.50, ax: 0.20, cy: 0.80, ay: 0.07, x: 0.50, y: 0.80 }
  ];
  /* 2. Dial: constant slow glide (0.8 deg per second), eased; hovering a hero button nudges it 36 deg. */
  var dial = { t: 90, s: 0 }, base = 90, sheen = null, sheenAt = -1e9, prevTs, nudgeAt = 0;
  /* 3. Thread ring: rolls in from the right as the section scrolls into view. */
  var rp;

  /* What makes this cheap:
     - Elements are looked up once, not on every frame. Their sizes are kept too, and taken again
       whenever one of them changes size (for example when the font arrives).
     - Values are written on the small elements that use them. Writing a CSS variable on a whole section
       makes the browser re-check every element inside it, on every frame.
     - A section is only animated while it is on screen, the thread ring rests once it has caught up
       with the scroll position, and nothing runs while the tab is hidden.
     - On phones and touch screens ("lite") the script does no per-frame work for the hero at all:
       the lights stay still and the dial turns with a plain CSS animation (see .lite in home.css). */
  var liteQuery = window.matchMedia ? window.matchMedia('(max-width: 820px), (pointer: coarse)') : null;
  var lite = !!(liteQuery && liteQuery.matches);
  function sec(name) { return root.querySelector('[data-sec="' + name + '"]'); }
  var hero = sec('hero'), th = sec('thread');
  var ring = th && th.querySelector('[data-ring="1"]');
  var lit = root.querySelector('[data-lit="1"]');
  var face = hero && hero.querySelector('.dl-face');
  var r1 = hero && hero.querySelector('.dl-r1'), r2 = hero && hero.querySelector('.dl-r2'), r3 = hero && hero.querySelector('.dl-r3');
  lights.forEach(function (L) {
    L.el = sec(L.sec);
    L.targets = L.el ? Array.prototype.filter.call(L.el.children, function (c) { return /(^| )(sk-glow|sk-ros)( |$)/.test(c.className); }) : [];
    L.w = L.h = 0; L.on = false;
  });
  var litW = 0, litH = 0, heroOn = false, threadOn = false, running = false, ringRest = false;

  function measure() {
    lights.forEach(function (L) { if (L.el) { L.w = L.el.offsetWidth; L.h = L.el.offsetHeight; } });
    if (lit) { litW = lit.offsetWidth; litH = lit.offsetHeight; }
  }
  function applyLite() {
    root.classList.toggle('lite', lite);
    if (lite) {
      // Hand everything back to the stylesheet: each light rests at its default spot (.sk, .sk2, .sk3
      // in home.css) and the dial turns with a CSS animation.
      lights.forEach(function (L) { L.targets.forEach(function (t) { t.style.removeProperty('--px'); t.style.removeProperty('--py'); }); });
      if (lit) { lit.style.removeProperty('--hx'); lit.style.removeProperty('--hy'); }
      [r1, r2, r3].forEach(function (r) { if (r) r.style.transform = ''; });
      if (face) face.style.removeProperty('--sheen');
    }
  }
  function wanted() {
    if (document.hidden) return false;
    if (threadOn && ring && !reduce && !ringRest) return true;
    if (lite) return false;
    return heroOn || lights.some(function (L) { return L.on; });
  }
  function kick() { if (!running && wanted()) { running = true; prevTs = undefined; requestAnimationFrame(tick); } }

  function tick(ts) {
    if (!wanted()) { running = false; return; }
    var t = ts / 1000;
    if (!lite) {
      if (!reduce) lights.forEach(function (L) {
        if (!L.on || !L.w) return;
        var tx = L.cx + L.ax * Math.cos(t * 0.17), ty = L.cy + L.ay * Math.sin(t * 0.26);
        L.x += (tx - L.x) * 0.05;
        L.y += (ty - L.y) * 0.05;
        var X = (L.x * L.w).toFixed(1) + 'px', Y = (L.y * L.h).toFixed(1) + 'px';
        L.targets.forEach(function (el) { el.style.setProperty('--px', X); el.style.setProperty('--py', Y); });
      });

      /* The hero headline has its own light, so it is always lit whatever the dial is doing. */
      if (lit && heroOn && !reduce && litW) {
        lit.style.setProperty('--hx', ((0.5 + 0.36 * Math.cos(t * 0.23)) * litW).toFixed(1) + 'px');
        lit.style.setProperty('--hy', ((0.5 + 0.28 * Math.sin(t * 0.31)) * litH).toFixed(1) + 'px');
      }

      if (hero && heroOn) {
        if (prevTs === undefined) prevTs = ts;
        var dt = Math.min(0.1, (ts - prevTs) / 1000);
        prevTs = ts;
        if (!reduce) base -= 0.8 * dt;
        var st = dial.s;
        if (sheen !== null && ts - sheenAt < 2600) st = sheen;
        else if (!reduce) st = 45 * Math.sin(t * 0.09);
        dial.t += (base - dial.t) * 0.03;
        dial.s += (st - dial.s) * 0.05;
        // The stylesheet used to work these three angles out from --turn. They are written straight
        // onto the rings now, as the very same calc() expressions with the same two-decimal number,
        // so the browser does the same arithmetic and every ring lands exactly where it did before.
        var turn = dial.t.toFixed(2);
        if (r1) r1.style.transform = 'rotate(calc(' + turn + '*1deg))';
        if (r2) r2.style.transform = 'rotate(calc(27deg - ' + turn + '*1deg))';
        if (r3) r3.style.transform = 'rotate(calc(' + turn + '*1.5deg))';
        if (face) face.style.setProperty('--sheen', dial.s.toFixed(2));
      }
    }

    if (ring && threadOn && !reduce && !ringRest) {
      var vh = window.innerHeight || 800;
      var p = (vh * 0.92 - th.getBoundingClientRect().top) / (vh * 0.54);
      p = Math.max(0, Math.min(1, p));
      p = p * p * (3 - 2 * p);
      if (rp === undefined) rp = p;
      rp += (p - rp) * 0.12;
      // Once the ring has caught up with the scroll position it rests; the next scroll wakes it.
      if (Math.abs(p - rp) < 0.0008) { rp = p; ringRest = true; }
      var x = 1110 + (1 - rp) * 470;
      ring.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 180) rotate(' + ((x - 1110) / 110 * 57.2958).toFixed(1) + ')');
    }
    requestAnimationFrame(tick);
  }

  measure();
  applyLite();
  /* Sizes are kept between frames, so they have to be taken again whenever they change. The usual
     case is a first visit: the page is measured before the Archivo font has arrived, and the headline
     and sections grow once it does. */
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(measure);
    lights.forEach(function (L) { if (L.el) ro.observe(L.el); });
    if (lit) ro.observe(lit);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  window.addEventListener('load', measure);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var on = en.isIntersecting, el = en.target;
        if (el === hero) heroOn = on;
        if (el === th) { threadOn = on; ringRest = false; }
        lights.forEach(function (L) { if (L.el === el) L.on = on; });
      });
      kick();
    }, { rootMargin: '120px 0px' });
    lights.forEach(function (L) { if (L.el) io.observe(L.el); });
    if (th) io.observe(th);
  } else {
    heroOn = threadOn = true; lights.forEach(function (L) { L.on = true; });
  }
  window.addEventListener('resize', function () { measure(); ringRest = false; kick(); });
  // Passive: this never holds up scrolling. It only wakes the ring while its section is on screen.
  window.addEventListener('scroll', function () { if (threadOn && ringRest) { ringRest = false; kick(); } }, { passive: true });
  document.addEventListener('visibilitychange', kick);
  if (liteQuery) {
    var onLite = function () { lite = liteQuery.matches; applyLite(); measure(); kick(); };
    if (liteQuery.addEventListener) liteQuery.addEventListener('change', onLite); else if (liteQuery.addListener) liteQuery.addListener(onLite);
  }
  kick();

  var heroEl = root.querySelector('[data-sec="hero"]');
  if (heroEl) heroEl.addEventListener('mousemove', function (e) {
    var r = heroEl.getBoundingClientRect();
    sheen = ((e.clientX - r.left) / r.width - 0.5) * 120 + ((e.clientY - r.top) / r.height - 0.5) * 60;
    sheenAt = performance.now();
  });
  function nudge() { var n = performance.now(); if (n - nudgeAt > 900) { nudgeAt = n; base -= 36; } }
  root.querySelectorAll('[data-nudge]').forEach(function (el) {
    el.addEventListener('mouseenter', nudge);
    el.addEventListener('focus', nudge);
  });
})();

/* Core values compass: the needle swings and settles on north (Excellence) the first time
   the dial scrolls into view. With reduced motion, or without IntersectionObserver, it
   simply rests on north. */
(function () {
  var cv = document.querySelector('[data-cv]');
  var dial = cv && cv.querySelector('.cv-dial');
  if (!dial || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cv.classList.add('cv-anim');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      cv.classList.add('is-in');
      io.disconnect();
    });
  }, { threshold: 0.6 });
  io.observe(dial);
})();
