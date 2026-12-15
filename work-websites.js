/* Websites work page: draws the project cards from projects-data.js (category "website"),
   so the grid and the project pages share one list. */
(function () {
  'use strict';
  var grid = document.querySelector('[data-ww-grid]');
  var all = (typeof window !== 'undefined' && window.PROJECTS) || [];
  if (!grid) return;
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var ARROW = '<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
  /* Where the small phone picture starts, top to bottom (0% = very top of the screenshot).
     Some phone screenshots open with empty space, so those start lower. */
  var PHONE_START = {
    'construction-brand-site': '56%',
    'direct-sales-recruiting-site': '80%',
    'sales-org-rebrand-site': '60%'
  };
  var items = all.filter(function (p) { return p.category === 'website'; });
  grid.innerHTML = items.map(function (p) {
    var phone = p.screenshotMobile
      ? '<span class="ww-phone" aria-hidden="true"><img src="' + esc(p.screenshotMobile) + '" alt="" loading="lazy" decoding="async"' +
        (PHONE_START[p.slug] ? ' style="object-position:50% ' + PHONE_START[p.slug] + '"' : '') + '></span>'
      : '';
    return '<a class="ww-card" id="' + esc(p.slug) + '" href="./' + esc(p.href) + '">' +
      '<div class="ww-shot"><div class="ww-frame"><div class="ww-bar" aria-hidden="true"><i></i><i></i><i></i><b></b></div>' +
      '<img src="' + esc(p.screenshot) + '" alt="' + esc(p.name) + ' homepage" loading="lazy" decoding="async"></div>' + phone + '</div>' +
      '<div class="ww-body"><h3>' + esc(p.name) + '</h3><p>' + esc(p.description) + '</p>' +
      '<span class="ww-go">View project ' + ARROW + '</span></div></a>';
  }).join('');
})();
