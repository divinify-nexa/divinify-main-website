/* Divinify 2027: shared header behavior (mobile menu). Used by index.html and contact.html.
   Toggle logic follows the old #navToggle: the button flips aria-expanded and an "open" class. */
(function () {
  var btn = document.querySelector('[data-menu-btn]');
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
})();
