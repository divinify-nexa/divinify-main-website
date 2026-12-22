/* Video production work page: draws the film cards from projects-data.js (category "video").
   Each card opens that project's page, where the film plays. */
(function () {
  'use strict';
  var grid = document.querySelector('[data-wv-grid]');
  var all = (typeof window !== 'undefined' && window.PROJECTS) || [];
  if (!grid) return;
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var items = all.filter(function (p) { return p.category === 'video'; });
  grid.innerHTML = items.map(function (p) {
    return '<a class="wv-card" id="' + esc(p.slug) + '" href="./' + esc(p.href) + '">' +
      '<span class="wv-shot"><img src="' + esc(p.image) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="wv-play" aria-hidden="true">' + PLAY + '</span></span>' +
      '<span class="wv-body"><h3>' + esc(p.name) + '</h3><p>' + esc(p.tagline || '') + '</p></span></a>';
  }).join('');
})();
