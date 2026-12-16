/* Automation & AI work page: one glowing line symbol per card.
   Clean gold lines with a glowing node at each key point. When a symbol scrolls into view its
   lines draw themselves once; after that one slow light travels along them. Hovering the card
   wakes the symbol up: the lines glow a little brighter and two more lights join in. Nothing
   sways or flickers. A <canvas class="ai-symbol" data-symbol="voice"> draws one. */
(function () {
  'use strict';
  var GOLD = [245, 200, 66];

  /* ── helpers: every symbol is a list of strokes in a 0..100 box (y runs down) ── */
  function arc(cx, cy, r, a0, a1) {
    var p = [], n = Math.max(6, Math.round(Math.abs(a1 - a0) / 7));
    for (var i = 0; i <= n; i++) { var a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return p;
  }
  function bez(p0, p1, p2, p3) {
    var p = [];
    for (var i = 0; i <= 22; i++) {
      var t = i / 22, u = 1 - t;
      p.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
              u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]);
    }
    return p;
  }
  /* S(points, closed, nodes): nodes is a list of point indexes that get a glowing node.
     'all' = every point, 'ends' = first and last, [] or nothing = a plain line. */
  function S(p, closed, nodes) {
    var n = nodes === 'all' ? p.map(function (_, i) { return i; }) : nodes === 'ends' ? [0, p.length - 1] : (nodes || []);
    return { p: p, c: !!closed, n: n };
  }
  function ring(cx, cy, r) { var p = arc(cx, cy, r, 0, 360); p.pop(); return S(p, true); }
  function box(x0, y0, x1, y1, nodes) { return S([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true, nodes); }
  function dot(x, y, big) { return { p: [[x, y]], c: false, n: [0], big: !!big, only: true }; }

  var SHAPES = {
    /* 1. AI voice agent: a phone handset with sound waves */
    voice: function () {
      var C = [80, 20], R = 60, out = [], inn = [], i, t;
      function pt(t, off) { var a = (96 + 78 * t) * Math.PI / 180; return [C[0] + (R + off) * Math.cos(a), C[1] + (R + off) * Math.sin(a)]; }
      function cup(t) { var e = Math.min(t, 1 - t), k = e < 0.17 ? 1 : e > 0.31 ? 0 : (0.31 - e) / 0.14; return k * k * (3 - 2 * k); }
      for (i = 0; i <= 40; i++) { t = i / 40; out.push(pt(t, 5)); }
      for (i = 40; i >= 0; i--) { t = i / 40; inn.push(pt(t, -(5 + 11 * cup(t)))); }
      return [S(out.concat(inn), true, [0, 40, 41, 81]), S(arc(52, 48, 15, -76, -14), false, 'ends'), S(arc(52, 48, 29, -78, -12), false, 'ends')];
    },
    /* 2. Form routing: one form, three destinations */
    form: function () {
      return [box(8, 20, 42, 80, 'all'), S([[15, 34], [35, 34]]), S([[15, 46], [35, 46]]), box(15, 60, 35, 70),
        S(bez([42, 50], [62, 50], [58, 22], [84, 22])), S([[42, 50], [84, 50]]), S(bez([42, 50], [62, 50], [58, 78], [84, 78])),
        dot(42, 50, true), dot(86, 22, true), dot(86, 50, true), dot(86, 78, true)];
    },
    /* 3. AI inside your CRM: a software window with an AI spark in it */
    crm: function () {
      var cx = 62, cy = 59, a = 16, b = 4.6;
      var star = [[cx, cy - a], [cx + b, cy - b], [cx + a, cy], [cx + b, cy + b], [cx, cy + a], [cx - b, cy + b], [cx - a, cy], [cx - b, cy - b]];
      return [box(10, 16, 90, 84, 'all'), S([[10, 31], [90, 31]]), S([[19, 45], [36, 45]]), S([[19, 59], [36, 59]]), S([[19, 73], [36, 73]]),
        S(star, true, [0, 2, 4, 6]), dot(cx, cy, true)];
    },
    /* 4. Follow-up that runs itself: a message with a clock */
    followup: function () {
      return [S([[8, 14], [64, 14], [64, 52], [34, 52], [22, 64], [22, 52], [8, 52]], true, [0, 1, 4, 6]), S([[18, 27], [54, 27]]), S([[18, 39], [44, 39]]),
        ring(72, 70, 18), S([[72, 58], [72, 70], [80.5, 75]], false, [1])];
    },
    /* 5. Personalized email sequences: an envelope addressed to one person */
    email: function () {
      return [box(6, 36, 66, 82, 'all'), S([[6, 36], [36, 61], [66, 36]], false, [1]), ring(83, 22, 8), S(arc(83, 54, 16, 198, 342), false, 'ends')];
    },
    /* 6. Talk, and it gets organized: a microphone, then a checked list */
    capture: function () {
      var cap = arc(26, 23, 9, 180, 360).concat(arc(26, 41, 9, 0, 180));
      var s = [S(cap, true), S(arc(26, 43, 17, 0, 180), false, 'ends'), S([[26, 60], [26, 76]]), S([[16, 76], [36, 76]], false, 'ends')];
      [24, 48, 72].forEach(function (y) { s.push(S([[54, y], [58.5, y + 5], [66, y - 5]])); s.push(S([[74, y], [93, y]], false, [1])); });
      return s;
    },
    /* 7. AI on your documents: a page under a magnifier */
    docs: function () {
      return [S([[58, 90], [18, 90], [18, 8], [54, 8], [72, 26], [72, 56]], false, [1, 2, 3, 4]), S([[54, 8], [54, 26], [72, 26]]),
        S([[28, 42], [62, 42]]), S([[28, 54], [54, 54]]), S([[28, 66], [46, 66]]),
        ring(70, 73, 13), S([[79.5, 82.5], [92, 95]], false, [1])];
    },
    /* 8. New client or new hire kickoff: a pen signing */
    kickoff: function () {
      var wave = [];
      for (var i = 0; i <= 40; i++) { var t = i / 40; wave.push([12 + 76 * t, 82 + Math.sin(t * Math.PI * 3.2) * 7 * (1 - t * 0.75)]); }
      return [S([[30, 44], [66, 8], [82, 24], [46, 60]], false, [1, 2]), S([[30, 44], [24, 66], [46, 60], [30, 44]], false, [1]), S([[58, 16], [74, 32]]), S(wave, false, [40])];
    },
    /* 9. Weekly numbers: a bar chart with the trend */
    numbers: function () {
      return [S([[12, 22], [12, 88], [92, 88]], false, [1]), S([[22, 88], [22, 72], [36, 72], [36, 88]]), S([[46, 88], [46, 60], [60, 60], [60, 88]]),
        S([[70, 88], [70, 46], [84, 46], [84, 88]]), S([[24, 53], [55, 34], [88, 13]], false, 'all'), S([[75, 12], [88, 13], [86, 26]])];
    },
    /* Security: a padlock */
    lock: function () {
      return [box(22, 46, 78, 90, 'all'), S([[34, 46], [34, 32]].concat(arc(50, 32, 16, 180, 360)).concat([[66, 46]])), dot(50, 63, true), S([[50, 63], [50, 78]])];
    }
  };

  function init(canvas) {
    var ctx = canvas.getContext('2d'), strokes = (SHAPES[canvas.getAttribute('data-symbol')] || SHAPES.voice)();
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var W = 0, H = 0, dpr = 1, U = 1, raf = null, visible = true, born = -1;
    var want = 0, hv = 0, head = 0, last = 0;      /* hover: wanted and eased amount, and how far the light has travelled */
    var DRAW = 1.05, STAGGER = 0.07, INTRO = DRAW + STAGGER * (strokes.length - 1);   /* seconds */
    /* the route the travelling light follows: every line in order, with its length */
    var route = [], total = 0, nodes = [];
    strokes.forEach(function (st, si) {
      var pts = st.c ? st.p.concat([st.p[0]]) : st.p, run = [0];
      for (var i = 1; i < pts.length; i++) run.push(run[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      st.pts = pts; st.run = run; st.len = run[run.length - 1]; st.i = si;
      st.n.forEach(function (k) { nodes.push({ x: st.p[k][0], y: st.p[k][1], big: st.big, at: total + run[k], st: st, f: st.len ? run[k] / st.len : 0 }); });
      if (st.only) return;
      for (i = 1; i < pts.length; i++) route.push([pts[i - 1], pts[i], run[i] - run[i - 1]]);
      total += st.len;
    });
    /* how much of a line is drawn yet, 0..1 (eased) */
    function drawn(st, t) {
      if (reduced) return 1;
      if (born < 0) return 0;
      var k = Math.max(0, Math.min(1, (t - born - st.i * STAGGER) / DRAW));
      return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    }

    function size() {
      /* layout size, so a scaled or zoomed parent does not change the drawing */
      if (!canvas.clientWidth || !canvas.clientHeight) return false;
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      U = Math.min(W, H) * 0.0076;            /* one shape unit, in pixels */
      return true;
    }
    function rgba(a) { return 'rgba(' + GOLD[0] + ',' + GOLD[1] + ',' + GOLD[2] + ',' + a.toFixed(3) + ')'; }
    function X(x) { return W / 2 + (x - 50) * U; }
    function Y(y) { return H / 2 + (y - 50) * U; }
    /* trace a line up to the given share of its length */
    function trace(st, share) {
      var pts = st.pts, stop = st.len * share, i;
      ctx.beginPath(); ctx.moveTo(X(pts[0][0]), Y(pts[0][1]));
      for (i = 1; i < pts.length; i++) {
        if (st.run[i] <= stop) { ctx.lineTo(X(pts[i][0]), Y(pts[i][1])); continue; }
        var seg = st.run[i] - st.run[i - 1], f = seg ? (stop - st.run[i - 1]) / seg : 0;
        ctx.lineTo(X(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f), Y(pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f));
        break;
      }
    }
    function at(pos) {
      pos = ((pos % total) + total) % total;
      for (var i = 0; i < route.length; i++) { var s = route[i]; if (pos <= s[2]) { var f = s[2] ? pos / s[2] : 0; return [s[0][0] + (s[1][0] - s[0][0]) * f, s[0][1] + (s[1][1] - s[0][1]) * f]; } pos -= s[2]; }
      return route[0][0];
    }

    function frame(ms) {
      if (!W && !size()) return;
      var t = reduced ? 0 : ms * 0.001, dt = Math.max(0, Math.min(0.05, t - last));
      last = t; hv += (want - hv) * Math.min(1, dt * 6);
      ctx.clearRect(0, 0, W, H);
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      /* soft glow under the lines, then the lines themselves */
      strokes.forEach(function (st) { st.d = drawn(st, t); });
      ctx.strokeStyle = rgba(0.10 + 0.13 * hv); ctx.lineWidth = Math.max(5, (3.4 + 1.6 * hv) * U);
      strokes.forEach(function (st) { if (!st.only && st.d > 0) { trace(st, st.d); ctx.stroke(); } });
      ctx.strokeStyle = rgba(0.86 + 0.14 * hv); ctx.lineWidth = Math.max(1.4, 0.95 * U);
      strokes.forEach(function (st) { if (!st.only && st.d > 0) { trace(st, st.d); ctx.stroke(); } });
      /* the travelling light, with a short tail; it fades in once the lines are drawn */
      var live = reduced || born < 0 ? 0 : Math.max(0, Math.min(1, (t - born - INTRO) / 0.9));
      /* one light normally; on hover it speeds up and two more fade in, evenly spaced */
      var lights = [[0, 1], [total / 3, hv], [2 * total / 3, hv]];
      if (live > 0) head += (26 + 38 * hv) * dt;
      if (live > 0) lights.forEach(function (lt) {
        if (lt[1] < 0.02) return;
        for (var k = 9; k >= 0; k--) {
          var q = at(head - lt[0] - k * 1.5), r = (k ? 1.5 : 2.1) * U, al = (1 - k / 10) * Math.sqrt(live) * lt[1];
          var g = ctx.createRadialGradient(X(q[0]), Y(q[1]), 0, X(q[0]), Y(q[1]), r * 2.2);
          g.addColorStop(0, 'rgba(255,236,180,' + (0.7 * al * al).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,220,130,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X(q[0]), Y(q[1]), r * 2.2, 0, 6.283); ctx.fill();
        }
      });
      /* glowing nodes at the key points; each one brightens as the light passes it */
      nodes.forEach(function (n) {
        var lit = 0, grow = Math.max(0, Math.min(1, (n.st.d - n.f * 0.96) * 9 + (n.st.d >= 1 ? 1 : 0)));
        if (grow <= 0) return;
        if (live > 0) lights.forEach(function (lt) {
          var d = (((head - lt[0] - n.at) % total) + total) % total;
          if (d < 26) lit = Math.max(lit, (1 - d / 26) * live * lt[1]);
        });
        var r = (n.big ? 2.7 : 1.9) * U * (0.4 + 0.6 * grow), x = X(n.x), y = Y(n.y), halo = r * (4.4 + 1.5 * hv);
        var g = ctx.createRadialGradient(x, y, 0, x, y, halo);
        g.addColorStop(0, rgba(0.30 + 0.30 * lit + 0.10 * hv)); g.addColorStop(1, rgba(0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, halo, 0, 6.283); ctx.fill();
        ctx.fillStyle = '#0f0d0a'; ctx.beginPath(); ctx.arc(x, y, r + 0.9 * U, 0, 6.283); ctx.fill();
        ctx.fillStyle = lit > 0.05 ? 'rgba(255,' + Math.round(214 + 30 * lit) + ',' + Math.round(110 + 100 * lit) + ',1)' : rgba(1);
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      });
    }
    function loop(ms) { frame(ms); if (visible && !reduced) raf = requestAnimationFrame(loop); else raf = null; }
    function start() { if (!raf && !reduced) raf = requestAnimationFrame(loop); }
    size();
    requestAnimationFrame(function (ms) { frame(ms); start(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          visible = e.isIntersecting;
          /* the lines draw themselves the first time about a third of the symbol is on screen */
          if (born < 0 && e.intersectionRatio >= 0.3) born = performance.now() * 0.001;
          if (visible) start();
        });
      }, { threshold: [0.01, 0.3] }).observe(canvas);
    } else { born = 0; }
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); frame(performance.now()); }, 160); });
    /* hovering the card (with a mouse) wakes the symbol up */
    var host = canvas.closest ? (canvas.closest('.wa-card') || canvas.parentNode) : canvas.parentNode;
    if (host && !reduced && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
      host.addEventListener('pointerenter', function () { want = 1; start(); });
      host.addEventListener('pointerleave', function () { want = 0; });
    }
  }

  function boot() { [].forEach.call(document.querySelectorAll('canvas.ai-symbol'), init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
