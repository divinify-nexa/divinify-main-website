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

  function tick(ts) {
    var t = ts / 1000;
    if (!reduce) lights.forEach(function (L) {
      var el = root.querySelector('[data-sec="' + L.sec + '"]');
      if (!el || !el.offsetWidth) return;
      var tx = L.cx + L.ax * Math.cos(t * 0.17), ty = L.cy + L.ay * Math.sin(t * 0.26);
      L.x += (tx - L.x) * 0.05;
      L.y += (ty - L.y) * 0.05;
      var X = L.x * el.offsetWidth, Y = L.y * el.offsetHeight;
      el.style.setProperty('--px', X.toFixed(1) + 'px');
      el.style.setProperty('--py', Y.toFixed(1) + 'px');
    });

    /* The hero headline has its own light, so it is always lit whatever the dial is doing. */
    var lit = root.querySelector('[data-lit="1"]');
    if (lit && !reduce) {
      lit.style.setProperty('--hx', ((0.5 + 0.36 * Math.cos(t * 0.23)) * lit.offsetWidth).toFixed(1) + 'px');
      lit.style.setProperty('--hy', ((0.5 + 0.28 * Math.sin(t * 0.31)) * lit.offsetHeight).toFixed(1) + 'px');
    }

    var hero = root.querySelector('[data-sec="hero"]');
    if (hero) {
      if (prevTs === undefined) prevTs = ts;
      var dt = Math.min(0.1, (ts - prevTs) / 1000);
      prevTs = ts;
      if (!reduce) base -= 0.8 * dt;
      var st = dial.s;
      if (sheen !== null && ts - sheenAt < 2600) st = sheen;
      else if (!reduce) st = 45 * Math.sin(t * 0.09);
      dial.t += (base - dial.t) * 0.03;
      dial.s += (st - dial.s) * 0.05;
      hero.style.setProperty('--turn', dial.t.toFixed(2));
      hero.style.setProperty('--sheen', dial.s.toFixed(2));
    }

    var th = root.querySelector('[data-sec="thread"]');
    var ring = th && th.querySelector('[data-ring="1"]');
    if (ring && !reduce) {
      var vh = window.innerHeight || 800;
      var p = (vh * 0.92 - th.getBoundingClientRect().top) / (vh * 0.54);
      p = Math.max(0, Math.min(1, p));
      p = p * p * (3 - 2 * p);
      if (rp === undefined) rp = p;
      rp += (p - rp) * 0.12;
      var x = 1110 + (1 - rp) * 470;
      ring.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 180) rotate(' + ((x - 1110) / 110 * 57.2958).toFixed(1) + ')');
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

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
