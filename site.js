/* Divinify 2027: header behavior (mobile menu and Work dropdown). Loaded on every page.
   On index, contact and the work pages the header is in the HTML and this runs by itself.
   On project pages project.js draws the header first, then calls window.initSiteHeader(). */
(function () {
  function initMenu(hd) {
    var btn = hd.querySelector('[data-menu-btn]');
    var panel = btn && document.getElementById(btn.getAttribute('aria-controls'));
    if (!btn || !panel) return;

    function isOpen() { return btn.getAttribute('aria-expanded') === 'true'; }
    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.classList.toggle('open', open);
    }

    // Second tap closes.
    btn.addEventListener('click', function () { setOpen(!isOpen()); });

    // Tapping a link closes.
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });

    // Escape closes and returns focus to the button.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { setOpen(false); btn.focus(); }
    });

    // Growing past the breakpoint resets the menu.
    var wide = window.matchMedia('(min-width: 821px)');
    function onWide() { if (wide.matches) setOpen(false); }
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  function initDropdown(hd) {
    var dd = hd.querySelector('[data-dd]');
    if (!dd) return;
    var btn = dd.querySelector('.hd-ddb');
    function set(open) { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    btn.addEventListener('click', function () { set(!dd.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dd.classList.contains('open')) { set(false); btn.focus(); } });
    dd.addEventListener('focusout', function (e) { if (!dd.contains(e.relatedTarget)) set(false); });
  }

  // Safe to call more than once: a header is only wired up the first time.
  function initSiteHeader() {
    var hd = document.querySelector('.hd');
    if (!hd || hd.getAttribute('data-ready')) return;
    hd.setAttribute('data-ready', '1');
    initMenu(hd);
    initDropdown(hd);
  }

  window.initSiteHeader = initSiteHeader;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSiteHeader);
  else initSiteHeader();
})();

/* Sections that are off screen pause their CSS animations (.is-out in header-footer.css), so the
   phone is only ever animating what is in front of the visitor. A section this never sees (a browser
   without IntersectionObserver, or one added to the page after it has loaded) is simply never paused. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle('is-out', !e.isIntersecting); });
  }, { rootMargin: '160px 0px' });
  // Watching the same section twice is harmless, so this runs once the page is read and again once
  // it has loaded, which picks up the sections project.js draws.
  function watch() { document.querySelectorAll('section').forEach(function (s) { io.observe(s); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();
  window.addEventListener('load', watch);
})();
