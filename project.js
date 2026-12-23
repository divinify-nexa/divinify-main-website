/* ───────────────────────────────────────────────
   Divinify — Project detail page renderer
   A page sets <body data-project="<slug>"> and includes
   projects-data.js + this file. We render the shared chrome
   (nav, footer) and the case-study body from window.PROJECTS.
─────────────────────────────────────────────── */
(function () {
  'use strict';

  var PROJECTS = (typeof window !== 'undefined' && window.PROJECTS) || [];

  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
  var ARROW_LEFT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" fill="#D9AD67" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ── Work categories (back link + current page in the header) ── */
  var WORK = {
    website:  { page: 'work-websites', label: 'Websites',                       back: 'Websites',        tagLabel: 'Websites' },
    software: { page: 'work-software', label: 'Software &amp; Dashboards',      back: 'Software &amp; Dashboards', tagLabel: 'Software & Dashboards' },
    ai:       { page: 'work-ai',       label: 'Automation &amp; AI',            back: 'Automation &amp; AI', tagLabel: 'Automation & AI' },
    video:    { page: 'work-video',    label: 'Video Production',               back: 'Video Work',      tagLabel: 'Video Production' }
  };

  /* ── Shared header and footer (same markup as index.html; styles in header-footer.css) ── */
  function navHTML(cat) {
    cat = WORK[cat] ? cat : 'video';
    function sub(key, label) {
      return '<a href="./' + WORK[key].page + '"' + (key === cat ? ' aria-current="page"' : '') + '>' + label + '</a>';
    }
    return '' +
      '<header class="hd">' +
      '<a class="logo" href="./" aria-label="Divinify home"><img src="./Assets/divinify-logo-white-trim.png" alt="Divinify" width="154" height="22"></a>' +
      '<nav class="hd-nav" aria-label="Main">' +
      '<a class="hd-l" href="./services">Services</a>' +
      '<div class="hd-dd" data-dd="1">' +
      '<button type="button" class="hd-l hd-ddb is-current" aria-haspopup="true" aria-expanded="false">Work<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg></button>' +
      '<div class="hd-menu">' +
      sub('website', 'Websites') +
      sub('software', 'Software and dashboards') +
      sub('ai', 'Automation and AI') +
      sub('video', 'Video production') +
      '</div>' +
      '</div>' +
      '<a class="hd-l" href="./about">About</a>' +
      '</nav>' +
      '<div class="hdr-r">' +
      '<button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="mnav" data-menu-btn><svg aria-hidden="true" viewBox="0 0 20 20" class="ic20"><path class="mi-open" d="M3 7h14M3 13h14" fill="none" stroke="#EDE7DA" stroke-width="1.6" stroke-linecap="round"></path><path class="mi-close" d="M5 5l10 10M15 5 5 15" fill="none" stroke="#EDE7DA" stroke-width="1.6" stroke-linecap="round"></path></svg></button>' +
      '<a class="hd-cta" href="./contact">Contact us</a>' +
      '</div>' +
      '<nav class="mnav" id="mnav" aria-label="Menu">' +
      '<a href="./services">Services</a>' +
      '<p class="mnav-lbl is-current" id="mnav-work">Work</p>' +
      '<div class="mnav-sub" role="group" aria-labelledby="mnav-work">' + sub('website', 'Websites') + sub('software', 'Software and dashboards') + sub('ai', 'Automation and AI') + sub('video', 'Video production') + '</div>' +
      '<a href="./about">About</a>' +
      '<a class="hd-cta mnav-cta" href="./contact">Contact us</a>' +
      '</nav>' +
      '</header>';
  }

  function footerHTML() {
    return '' +
      '<footer class="ft">' +
      '<div class="ft-grid">' +
      '<div class="ft-brand">' +
      '<a class="logo" href="./" aria-label="Divinify home"><img src="./Assets/divinify-logo-white-trim.png" alt="Divinify" width="154" height="22"></a>' +
      '<p class="ft-tag">Websites, software, automation and AI. Built, connected and looked after by one team.</p>' +
      '<p class="ft-loc">Atlanta, Georgia</p>' +
      '</div>' +
      '<div class="ft-col">' +
      '<p class="ft-h">Contact</p>' +
      '<a href="mailto:info@divinify.io">info@divinify.io</a>' +
      '<a href="./contact">Send us a message</a>' +
      '</div>' +
      '<nav class="ft-col" aria-label="Footer">' +
      '<p class="ft-h">Services</p>' +
      '<a href="./services#websites">Websites</a>' +
      '<a href="./services#software">Software</a>' +
      '<a href="./services#software">Dashboards</a>' +
      '<a href="./services#automation">Automation</a>' +
      '<a href="./services#automation">AI</a>' +
      '<a href="./services#content">Video and social content</a>' +
      '</nav>' +
      '<div class="ft-col">' +
      '<p class="ft-h">Follow</p>' +
      '<div class="ft-soc">' +
      '<a href="https://www.instagram.com/divinify.io" target="_blank" rel="noopener" aria-label="Instagram"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5.5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"></circle></svg></a>' +
      '<a href="https://www.tiktok.com/@divinify.io" target="_blank" rel="noopener" aria-label="TikTok"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82a4.28 4.28 0 0 1-1.06-2.82h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.27 0 .53.04.78.12v-3.2a5.85 5.85 0 0 0-.78-.05A5.8 5.8 0 1 0 15.64 15.4V9.01a7.3 7.3 0 0 0 4.36 1.43V7.3a4.28 4.28 0 0 1-3.4-1.48z"></path></svg></a>' +
      '<a href="https://www.facebook.com/divinify.io" target="_blank" rel="noopener" aria-label="Facebook"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"></path></svg></a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="ft-bot"><span>© 2027 Divinify, LLC. Seek Excellence.</span><span class="ft-legal"><a href="./privacy-policy">Privacy Policy</a><a href="./terms">Terms of Service</a></span><span>1954 Airport Rd, Unit 990, Atlanta, GA 30341</span></div>' +
      '</footer>';
  }

  /* ── Case-study body ── */
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

  // A direct video file (ours, on the media address) rather than an embed page (Vimeo).
  function isFile(url) { return /\.(mp4|m4v|webm)(\?.*)?$/i.test(url || ''); }

  function posterInner(poster, alt) {
    return '<img src="' + esc(poster) + '" alt="' + alt + '" decoding="async">' +
      '<span class="shade" aria-hidden="true"></span>' +
      '<span class="play-btn">' + PLAY + '</span>' +
      '<span class="note">Watch the film</span>';
  }

  // One poster-to-player card. `vid` is either a string URL or
  // { url, poster, title, vertical } — title shows as a caption, poster overrides the image.
  // A URL ending in .mp4 plays in our own player; anything else loads as an embed.
  function videoCard(p, vid, noCaption) {
    var embed = typeof vid === 'string' ? vid : (vid && vid.url) || '';
    var title = (vid && typeof vid === 'object' && vid.title) || '';
    var poster = (vid && typeof vid === 'object' && vid.poster) || p.poster || p.image;
    var vertical = !!((vid && typeof vid === 'object' && vid.vertical) || p.vertical);
    var alt = esc(p.name) + (title ? ': ' + esc(title) : '');
    var cls = 'pd-video' + (vertical ? ' is-vertical' : '');
    var inner = posterInner(poster, alt);
    var card = embed
      // Ready to play: clicking swaps the poster for the player.
      ? '<div class="' + cls + '" role="button" tabindex="0" data-embed="' + esc(embed) + '"' +
          (isFile(embed) ? ' data-file="1" data-poster="' + esc(poster) + '"' : '') +
          ' aria-label="Play ' + alt + '">' + inner + '</div>'
      // No video yet: show the poster on its own.
      : '<div class="' + cls + ' is-still">' + '<img src="' + esc(poster) + '" alt="' + alt + '" decoding="async"></div>';
    return card + (title && !noCaption ? '<div class="pd-video-cap">' + esc(title) + '</div>' : '');
  }

  // Several short vertical films: one player beside a list to pick from.
  function isReel(list) {
    return list.length >= 3 && list.every(function (v) {
      return v && typeof v === 'object' && v.vertical && isFile(v.url);
    });
  }
  var COUNT = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  function reelHTML(p, list) {
    var items = list.map(function (v, i) {
      return '<li><button type="button" class="pd-reel-item' + (i === 0 ? ' is-current' : '') + '" data-reel-i="' + i + '"' +
          (i === 0 ? ' aria-current="true"' : '') + '>' +
        '<span class="pd-reel-th"><img src="' + esc(v.poster) + '" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="pd-reel-t">' + esc(v.title) + '</span>' +
        (v.length ? '<span class="pd-reel-len">' + esc(v.length) + '</span>' : '') +
      '</button></li>';
    }).join('');
    return '<div class="wrap vp-video">' +
      '<div class="pd-reel" data-reel>' +
        '<div class="pd-reel-stage">' + videoCard(p, list[0], true) + '</div>' +
        '<div class="pd-reel-side">' +
          '<p class="eyebrow">' + (COUNT[list.length] || list.length) + ' short films</p>' +
          '<ol class="pd-reel-list">' + items + '</ol>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // Every film for a project — a `videos` array yields one card each
  // (or the reel layout), otherwise the single `video`.
  function videosHTML(p) {
    var list = (p.videos && p.videos.length) ? p.videos : [p.video || ''];
    if (isReel(list)) return reelHTML(p, list);
    return list.map(function (v) {
      return '<div class="wrap vp-video">' + videoCard(p, v) + '</div>';
    }).join('');
  }

  function creditCol(label, valueHTML) {
    if (!valueHTML) return '';
    return '<div><span class="pd-cred-label">' + label + '</span>' + valueHTML + '</div>';
  }

  // Video project page. Uses the same shared look as the rest of the site
  // (approved-pages.css); its own styles are in project-video.css.
  function vpCol(label, valueHTML) {
    if (!valueHTML) return '';
    return '<div class="vp-col"><p class="eyebrow">' + label + '</p>' + valueHTML + '</div>';
  }

  function videoCtaHTML() {
    return '<section class="cta rule"><div class="wrap">' +
      '<p class="eyebrow">Let’s talk</p>' +
      '<h2>Want work that looks like this?</h2>' +
      '<p class="lead">Tell us what you\'re building toward and we\'ll tell you how we\'d shoot it.</p>' +
      '<a class="pill" href="./contact?interest=content">Start a conversation</a>' +
      '</div></section>';
  }

  function bodyHTML(p) {
    var overview = (p.overview || []).map(function (para) {
      return '<p>' + esc(para) + '</p>';
    }).join('');

    var client = p.client
      ? '<p class="vp-val">' + esc(p.client) + '</p>'
      : '';

    var deliverables = (p.deliverables && p.deliverables.length)
      ? '<ul class="vp-checks">' + p.deliverables.map(function (d) {
          return '<li>' + CHECK + '<span>' + esc(d) + '</span></li>';
        }).join('') + '</ul>'
      : '';

    var services = (p.services && p.services.length)
      ? '<ul class="vp-tags">' + p.services.map(function (s) {
          return '<li>' + esc(s) + '</li>';
        }).join('') + '</ul>'
      : '';

    // Order: Client / Deliverables / What we did
    var credits =
      vpCol('Client', client) +
      vpCol('Deliverables', deliverables) +
      vpCol('What we did', services);

    return '' +
      '<main class="approved-page vp">' +
        '<header class="hero"><div class="wrap">' +
          '<div class="vp-top"><a class="vp-back" href="./work-video">' + ARROW_LEFT + '<span>Video production</span></a></div>' +
          '<p class="eyebrow">Video production</p>' +
          '<h1>' + esc(p.name) + '</h1>' +
          (p.tagline ? '<p class="lead">' + esc(p.tagline) + '</p>' : '') +
        '</div></header>' +
        videosHTML(p) +
        '<section class="section vp-overview"><div class="wrap"><div class="vp-ov">' +
          '<p class="eyebrow">Overview</p>' + overview +
        '</div></div></section>' +
        '<section class="section rule vp-credits-sec"><div class="wrap">' +
          '<div class="vp-credits">' + credits + '</div>' +
        '</div></section>' +
        videoCtaHTML() +
      '</main>';
  }

  /* ───────────────────────────────────────────────
     Walkthrough layout (software / web case studies)
  ─────────────────────────────────────────────── */

  // Interface schematics — stand-ins until real screenshots are dropped
  // into each feature's `image`. Drawn dark-on-dark with accent highlights.
  var ACC = '#D9AD67';
  function rect(x, y, w, h, r, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) +
      '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '"' : '') + '/>';
  }
  var PANEL = 'rgba(255,255,255,0.045)', LINE = 'rgba(255,255,255,0.10)', INK = 'rgba(238,238,240,0.22)', INK2 = 'rgba(238,238,240,0.40)';
  function bars(x, y, vals, bw, gap, base, color) {
    return vals.map(function (v, i) {
      var h = v, bx = x + i * (bw + gap);
      return rect(bx, base - h, bw, h, 2, color || INK);
    }).join('');
  }
  function lines(x, y, w, n, gap, op) {
    var s = '';
    for (var i = 0; i < n; i++) s += rect(x, y + i * gap, (i === n - 1 ? w * 0.6 : w), 5, 2.5, op || INK);
    return s;
  }
  function svgWrap(inner) {
    return '<svg class="pd-schematic" viewBox="0 0 720 440" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden="true">' +
      rect(0, 0, 720, 440, 0, 'transparent') + inner + '</svg>';
  }

  var SHOTS = {
    dashboard: function () {
      var kpis = '';
      [40, 250, 460].forEach(function (x, i) {
        kpis += rect(x, 28, 200, 78, 12, PANEL, LINE) +
          rect(x + 18, 46, 70, 7, 3, INK) +
          rect(x + 18, 64, 96, 16, 4, i === 0 ? ACC : INK2);
      });
      // ribbon funnel
      var funnel = '';
      var ws = [320, 250, 180, 110], fy = 150;
      ws.forEach(function (w, i) {
        funnel += rect(40 + (320 - w) / 2, fy + i * 30, w, 20, 4, i === 0 ? ACC : 'rgba(201,137,61,' + (0.5 - i * 0.1) + ')');
      });
      var sidebar = rect(400, 140, 280, 270, 12, PANEL, LINE) + rect(420, 162, 120, 8, 3, INK2) +
        lines(420, 188, 240, 6, 34, INK);
      return svgWrap(kpis + rect(40, 132, 320, 158, 12, PANEL, LINE) + funnel + sidebar);
    },
    pipeline: function () {
      var cols = ['New', 'First', 'Second', 'Hire'], out = '';
      cols.forEach(function (c, i) {
        var x = 28 + i * 170;
        out += rect(x, 28, 150, 384, 12, PANEL, LINE);
        out += rect(x + 16, 46, 70, 9, 4, i === 3 ? ACC : INK2);
        for (var k = 0; k < 3 - (i === 3 ? 1 : 0); k++) {
          out += rect(x + 14, 74 + k * 86, 122, 72, 8, 'rgba(255,255,255,0.03)', LINE) +
            rect(x + 26, 92 + k * 86, 60, 7, 3, INK2) +
            rect(x + 26, 108 + k * 86, 92, 5, 2.5, INK) +
            rect(x + 26, 124 + k * 86, 30, 12, 6, i === 3 ? 'rgba(201,137,61,0.5)' : INK);
        }
      });
      return svgWrap(out);
    },
    scoring: function () {
      // gauge
      var cx = 190, cy = 210, r = 110;
      var gauge = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + LINE + '" stroke-width="16"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + ACC + '" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + (2 * Math.PI * r) + '" stroke-dashoffset="' + (2 * Math.PI * r * 0.17) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>' +
        '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="56" font-weight="300" fill="#eeeef0">87</text>' +
        '<text x="' + cx + '" y="' + (cy + 40) + '" text-anchor="middle" font-family="DM Mono, monospace" font-size="13" fill="' + INK2 + '" letter-spacing="2">FIT SCORE</text>';
      var crit = rect(380, 60, 312, 320, 12, PANEL, LINE);
      var rows = ['Experience', 'Drive', 'Team fit', 'Growth', 'Résumé'];
      var vals = [0.9, 0.75, 0.85, 0.6, 0.8];
      rows.forEach(function (_, i) {
        var y = 96 + i * 56;
        crit += rect(404, y, 90, 7, 3, INK2) +
          rect(404, y + 16, 264, 8, 4, LINE) +
          rect(404, y + 16, 264 * vals[i], 8, 4, ACC);
      });
      return svgWrap(gauge + crit);
    },
    calendar: function () {
      var grid = rect(40, 28, 640, 384, 12, PANEL, LINE);
      var heads = '';
      for (var d = 0; d < 7; d++) heads += rect(70 + d * 86, 48, 40, 7, 3, INK2);
      var cells = '', events = { 3: 1, 9: 1, 12: 1, 16: 1, 23: 1, 25: 1 };
      for (var i = 0; i < 28; i++) {
        var col = i % 7, row = Math.floor(i / 7);
        var x = 60 + col * 86, y = 76 + row * 80;
        cells += rect(x, y, 70, 66, 8, 'rgba(255,255,255,0.02)', LINE) + rect(x + 10, y + 10, 16, 6, 3, INK);
        if (events[i]) cells += rect(x + 10, y + 30, 50, 14, 4, i % 3 ? 'rgba(201,137,61,0.55)' : INK2);
      }
      return svgWrap(grid + heads + cells);
    },
    messaging: function () {
      var win = rect(120, 40, 480, 360, 14, PANEL, LINE);
      var head = rect(120, 40, 480, 56, 14, 'rgba(255,255,255,0.03)') + rect(146, 62, 140, 10, 4, INK2);
      var toField = rect(146, 118, 428, 34, 8, 'rgba(255,255,255,0.03)', LINE) + rect(166, 130, 120, 8, 4, INK);
      var chip = rect(146, 166, 110, 24, 12, 'rgba(201,137,61,0.16)', 'rgba(201,137,61,0.4)') + rect(162, 174, 70, 7, 3, ACC);
      var body = lines(146, 210, 428, 5, 26, INK);
      var send = rect(474, 346, 100, 34, 8, ACC) + rect(500, 358, 48, 9, 4, '#0b0b0b');
      return svgWrap(win + head + toField + chip + body + send);
    },
    analytics: function () {
      var card1 = rect(40, 40, 360, 360, 12, PANEL, LINE) + rect(64, 64, 120, 8, 4, INK2);
      var chart = bars(72, 0, [120, 180, 90, 210, 150, 240, 130], 30, 16, 360, INK);
      chart += bars(72, 0, [0, 0, 0, 0, 0, 240, 0], 30, 16, 360, ACC); // highlight peak
      var card2 = rect(420, 40, 260, 170, 12, PANEL, LINE) + rect(444, 64, 90, 8, 4, INK2) +
        '<polyline points="444,180 484,150 524,162 564,120 604,134 644,96" fill="none" stroke="' + ACC + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
      var card3 = rect(420, 230, 260, 170, 12, PANEL, LINE) + rect(444, 254, 90, 8, 4, INK2) + lines(444, 286, 212, 4, 26, INK);
      return svgWrap(card1 + chart + card2 + card3);
    }
  };

  function browserHTML(host, feature) {
    // Render the SVG schematic as a fallback layer; when a real screenshot is
    // provided it sits on top, and if the file is missing it removes itself
    // (onerror) to reveal the schematic — so no broken-image icons ever show.
    var fallback = (SHOTS[feature.shot] || SHOTS.dashboard)();
    var fitClass = feature.fit === 'contain' ? ' pd-shot-img--contain' : '';
    var screen = feature.image
      ? '<img class="pd-shot-img' + fitClass + '" src="' + esc(feature.image) + '" alt="' + esc(feature.title) + '" loading="lazy" decoding="async" onerror="this.remove()">' + fallback
      : fallback;
    return '<div class="pd-browser">' +
      '<div class="pd-browser-bar">' +
        '<span class="pd-dot"></span><span class="pd-dot"></span><span class="pd-dot"></span>' +
        '<span class="pd-browser-url">' + esc(host) + esc(feature.path || '') + '</span>' +
      '</div>' +
      '<div class="pd-browser-screen">' + screen + '</div>' +
    '</div>';
  }

  function walkthroughHTML(p) {
    var w = WORK[p.category] || WORK.software;
    var host = (p.liveUrl || '').replace(/^https?:\/\//, '').replace(/\/.*$/, '');

    var overview = (p.overview || []).map(function (para) {
      return '<p>' + esc(para) + '</p>';
    }).join('');

    var metrics = (p.metrics && p.metrics.length)
      ? '<div class="pd-metrics reveal">' + p.metrics.map(function (m) {
          return '<div class="pd-metric"><div class="pd-metric-val">' + esc(m.value) + '</div>' +
            '<div class="pd-metric-label">' + esc(m.label) + '</div></div>';
        }).join('') + '</div>'
      : '';

    // Interactive tour: clickable tabs on the left switch the mockup on the right.
    var features = p.features || [];
    var tabs = features.map(function (f, i) {
      return '<button class="pd-tour-tab' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" role="tab" aria-selected="' + (i === 0 ? 'true' : 'false') + '">' +
        '<span class="pd-tour-num">' + (i + 1 < 10 ? '0' + (i + 1) : (i + 1)) + '</span>' +
        '<span class="pd-tour-tab-main">' +
          '<span class="pd-tour-tag">' + esc(f.tag) + '</span>' +
          '<span class="pd-tour-name">' + esc(f.title) + '</span>' +
          '<span class="pd-tour-desc">' + esc(f.desc) + '</span>' +
        '</span>' +
      '</button>';
    }).join('');
    var shots = features.map(function (f, i) {
      return '<figure class="pd-shot' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '">' + browserHTML(host, f) + '</figure>';
    }).join('');

    var tour = features.length
      ? '<section class="pd-tour reveal" id="pdTour">' +
          '<div class="pd-wrap">' +
            '<div class="pd-tour-head">' +
              '<span class="section-tag">Inside the product</span>' +
              '<h2 class="pd-h2">A guided tour</h2>' +
            '</div>' +
            '<div class="pd-tour-grid">' +
              '<div class="pd-tour-nav" role="tablist" aria-label="Product features">' + tabs + '</div>' +
              '<div class="pd-tour-stage">' + shots + '</div>' +
            '</div>' +
          '</div>' +
        '</section>'
      : '';

    var more = (p.more && p.more.length)
      ? '<section class="pd-wrap pd-more reveal">' +
          '<span class="section-tag">Also built in</span>' +
          '<div class="pd-more-grid">' + p.more.map(function (m) {
            return '<div class="pd-more-item"><h3>' + esc(m.title) + '</h3><p>' + esc(m.desc) + '</p></div>';
          }).join('') + '</div>' +
        '</section>'
      : '';

    var stack = (p.stack && p.stack.length)
      ? '<section class="pd-wrap pd-stack-sec reveal">' +
          '<span class="section-tag">Built with</span>' +
          '<div class="pd-stack">' + p.stack.map(function (s) {
            return '<span class="pd-chip">' + esc(s) + '</span>';
          }).join('') + '</div>' +
        '</section>'
      : '';

    var live = p.liveUrl
      ? '<a class="btn-primary pd-live" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">Explore the live product ' + ARROW + '</a>'
      : '';

    return '' +
      '<main>' +
        '<div class="pd-wrap pd-top">' +
          '<a class="pd-back" href="' + w.page + '">' + ARROW_LEFT + ' ' + w.back + '</a>' +
        '</div>' +
        '<section class="pd-hero">' +
          '<div class="pd-hero-glow" aria-hidden="true"></div>' +
          '<div class="pd-wrap">' +
            '<div class="pd-hero-inner reveal">' +
              '<span class="section-tag">' + esc(w.tagLabel) + '</span>' +
              '<h1 class="pd-title">' + esc(p.name) + '</h1>' +
              '<div class="pd-tagline">' + esc(p.tagline || '') + '</div>' +
              (p.summary ? '<p class="pd-lede">' + esc(p.summary) + '</p>' : '') +
              live +
            '</div>' +
          '</div>' +
        '</section>' +
        metrics +
        '<section class="pd-wrap pd-overview reveal">' +
          '<span class="section-tag">Overview</span>' + overview +
        '</section>' +
        tour +
        more +
        stack +
        '<div class="pd-foot-space"></div>' +
        ctaHTML() +
      '</main>';
  }

  function ctaHTML() {
    return '' +
      '<section id="work-cta">' +
        '<div class="work-cta-glow" aria-hidden="true"></div>' +
        '<div class="inner">' +
          '<span class="section-tag reveal">Let\'s talk</span>' +
          '<h2 class="section-h2 reveal reveal-d1">Want work that<br>looks like this?</h2>' +
          '<p class="sub reveal reveal-d2">Tell us what you\'re building toward and we\'ll tell you how we\'d shoot it.</p>' +
          '<a href="contact" class="btn-primary reveal reveal-d3">Start a conversation</a>' +
        '</div>' +
      '</section>';
  }

  function notFoundHTML(slug) {
    return '<main><div class="pd-wrap pd-top">' +
      '<a class="pd-back" href="work-video">' + ARROW_LEFT + ' Video Work</a>' +
      '</div><section class="pd-hero"><div class="pd-wrap"><div class="pd-hero-inner">' +
      '<h1 class="pd-title">Project not found</h1>' +
      '<div class="pd-tagline">No project matches "' + esc(slug) + '"</div>' +
      '</div></div></section>' + ctaHTML() + '</main>';
  }

  /* ── Website overview page (software/web portfolio) ──
     A light case study: desktop browser-frame screenshot, a short overview,
     a who / what / why credits row, and mobile screenshots. */
  function webHTML(p) {
    var overview = (p.overview || []).map(function (para) {
      return '<p>' + esc(para) + '</p>';
    }).join('');

    var client = p.client ? '<div class="pd-cred-val">' + esc(p.client) + '</div>' : '';
    var benefit = p.benefit ? '<div class="pd-cred-val">' + esc(p.benefit) + '</div>' : '';
    var services = (p.services && p.services.length)
      ? '<div class="pd-tags">' + p.services.map(function (s) {
          return '<span class="pd-tag">' + esc(s) + '</span>';
        }).join('') + '</div>'
      : '';

    var credits =
      creditCol('Who it was for', client) +
      creditCol('What we built', services) +
      creditCol('Why it benefited them', benefit);

    var live = p.liveUrl
      ? '<a class="btn-primary pd-live" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">Visit live site ' + ARROW + '</a>'
      : '';

    var browser =
      '<div class="pd-wrap pd-web-shot reveal">' +
        '<div class="pd-browser">' +
          '<div class="pd-browser-bar"><i></i><i></i><i></i><span class="pd-browser-url"></span></div>' +
          '<div class="pd-browser-shot"><img src="' + esc(p.screenshot) + '" alt="' + esc(p.name) + ', desktop" loading="lazy" decoding="async"></div>' +
        '</div>' +
      '</div>';

    var shots = p.mobileShots || (p.screenshotMobile ? [p.screenshotMobile] : []);
    var mobile = shots.length
      ? '<section class="pd-wrap pd-web-mobile reveal">' +
          '<span class="section-tag">On mobile</span>' +
          '<div class="pd-phones' + (shots.length === 1 ? ' pd-phones--one' : '') + '">' +
            shots.map(function (src) {
              return '<div class="pd-phone"><img src="' + esc(src) + '" alt="' + esc(p.name) + ', mobile" loading="lazy" decoding="async"></div>';
            }).join('') +
          '</div>' +
        '</section>'
      : '';

    return '' +
      '<main>' +
        '<div class="pd-wrap pd-top">' +
          '<a class="pd-back" href="work-websites">' + ARROW_LEFT + ' Websites</a>' +
        '</div>' +
        '<section class="pd-hero">' +
          '<div class="pd-hero-glow" aria-hidden="true"></div>' +
          '<div class="pd-wrap">' +
            '<div class="pd-hero-inner reveal">' +
              '<span class="section-tag">' + esc(p.tag) + '</span>' +
              '<h1 class="pd-title">' + esc(p.name) + '</h1>' +
              '<p class="pd-lede">' + esc(p.summary || p.description || '') + '</p>' +
              live +
            '</div>' +
          '</div>' +
        '</section>' +
        browser +
        mobile +
        '<section class="pd-wrap pd-overview reveal">' +
          '<span class="section-tag">Overview</span>' + overview +
        '</section>' +
        '<section class="pd-wrap reveal">' +
          '<div class="pd-credits">' + credits + '</div>' +
        '</section>' +
        '<div class="pd-foot-space"></div>' +
        ctaHTML() +
      '</main>';
  }

  function initReveal() {
    var revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  // Only one of our videos plays at a time.
  function pauseOthers(keep) {
    [].slice.call(document.querySelectorAll('.pd-video video')).forEach(function (v) {
      if (v !== keep && !v.paused) v.pause();
    });
  }

  // Swap a poster for its player. Files play in our own player; anything else loads as an embed.
  function playCard(el) {
    if (el.classList.contains('is-playing')) return; // already playing: leave the controls alone
    var src = el.getAttribute('data-embed');
    if (!src) return;
    el.classList.remove('is-error');
    el.classList.add('is-playing');
    el.removeAttribute('role');
    el.removeAttribute('tabindex');
    if (el.getAttribute('data-file') !== '1') {
      el.innerHTML = '<iframe src="' + esc(src) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
      return;
    }
    var label = (el.getAttribute('aria-label') || 'Video').replace(/^Play /, '');
    var poster = el.getAttribute('data-poster') || '';
    el.innerHTML = '<video controls autoplay playsinline preload="auto" controlslist="nodownload"' +
      (poster ? ' poster="' + esc(poster) + '"' : '') + ' aria-label="' + esc(label) + '">' +
      '<source src="' + esc(src) + '" type="video/mp4"></video>';
    var v = el.querySelector('video');
    var failed = function () {
      el.classList.remove('is-playing');
      el.classList.add('is-error');
      el.innerHTML = '<div class="pd-video-err"><p>This video did not load.</p>' +
        '<button type="button" class="pd-video-retry">Try again</button></div>';
    };
    v.addEventListener('play', function () { pauseOthers(v); });
    v.addEventListener('error', failed);
    v.querySelector('source').addEventListener('error', failed);
    v.addEventListener('ended', function () {
      el.dispatchEvent(new CustomEvent('pd:ended', { bubbles: true }));
    });
    pauseOthers(v);
    var started = v.play();
    if (started && started.catch) started.catch(function () { /* the visible controls still work */ });
  }

  function initVideoEmbed() {
    var els = [].slice.call(document.querySelectorAll('.pd-video[data-embed]'));
    els.forEach(function (el) {
      el.addEventListener('click', function () { playCard(el); });
      el.addEventListener('keydown', function (e) {
        if (e.target !== el) return; // keys pressed inside the player belong to the player
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playCard(el); }
      });
    });
  }

  // Reel: picking a film from the list loads it in the player and starts it.
  function initReel(p) {
    var reel = document.querySelector('[data-reel]');
    if (!reel || !p || !p.videos) return;
    var list = p.videos;
    var stage = reel.querySelector('.pd-video');
    var items = [].slice.call(reel.querySelectorAll('.pd-reel-item'));
    var current = 0;

    function show(i, andPlay) {
      current = i;
      var v = list[i];
      var alt = esc(p.name) + ': ' + esc(v.title);
      items.forEach(function (b, k) {
        b.classList.toggle('is-current', k === i);
        if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      stage.classList.remove('is-playing', 'is-error');
      stage.setAttribute('role', 'button');
      stage.setAttribute('tabindex', '0');
      stage.setAttribute('data-embed', v.url);
      stage.setAttribute('data-poster', v.poster);
      stage.setAttribute('aria-label', 'Play ' + p.name + ': ' + v.title);
      stage.innerHTML = posterInner(v.poster, alt);
      if (andPlay) {
        playCard(stage);
        var r = stage.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight;
        if (r.top < 80 || r.bottom > vh) {
          var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          stage.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
        }
      }
    }

    items.forEach(function (b, i) {
      b.addEventListener('click', function () { show(i, true); });
    });
    // When a film ends, line up the next one. It waits for a press of play.
    stage.addEventListener('pd:ended', function () { show((current + 1) % list.length, false); });
  }

  // Interactive feature tour — clicking a tab cross-fades to its mockup.
  function initWalkthrough() {
    var tour = document.getElementById('pdTour');
    if (!tour) return;
    var tabs = [].slice.call(tour.querySelectorAll('.pd-tour-tab'));
    var shots = [].slice.call(tour.querySelectorAll('.pd-shot'));
    function activate(i) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      shots.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { activate(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); (tabs[i + 1] || tabs[0]).focus(); (tabs[i + 1] || tabs[0]).click(); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); (tabs[i - 1] || tabs[tabs.length - 1]).focus(); (tabs[i - 1] || tabs[tabs.length - 1]).click(); }
      });
    });
  }

  function init() {
    // Pages carry a plain-text copy of the project for search engines and for visitors without scripts.
    // The full page replaces it.
    var plain = document.getElementById('static-project');
    if (plain) plain.parentNode.removeChild(plain);
    var slug = document.body.getAttribute('data-project');
    var p = PROJECTS.filter(function (x) { return x.slug === slug; })[0];

    document.body.insertAdjacentHTML('afterbegin', navHTML(p && p.category));
    var main = document.createElement('div');
    main.innerHTML = p
      ? (p.layout === 'walkthrough' ? walkthroughHTML(p)
         : p.layout === 'web' ? webHTML(p)
         : bodyHTML(p))
      : notFoundHTML(slug);
    while (main.firstChild) document.body.appendChild(main.firstChild);
    document.body.insertAdjacentHTML('beforeend', footerHTML());

    if (p && p.name && !document.title) document.title = p.name + ' | Divinify';

    if (window.initSiteHeader) window.initSiteHeader(); // site.js: mobile menu and Work dropdown
    initReveal();
    initVideoEmbed();
    initReel(p);
    initWalkthrough();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
