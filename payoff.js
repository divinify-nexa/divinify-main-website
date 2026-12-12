/* The Payoff: play the entrance once, then use native disclosure buttons. */
(function () {
  var section = document.getElementById('payoff');
  if (!section) return;
  var tiles = Array.from(section.querySelectorAll('.payoff-tile'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var observer, cleanup, played = false;

  function stop() {
    clearTimeout(cleanup);
    section.classList.remove('is-playing');
    if (observer) { observer.disconnect(); observer = null; }
  }
  function play() {
    if (played) return;
    played = true;
    stop();
    if (reduce.matches) return;
    section.classList.add('is-playing');
    cleanup = setTimeout(function () { section.classList.remove('is-playing'); }, 1700);
  }

  tiles.forEach(function (tile) {
    var button = tile.querySelector('button');
    button.addEventListener('click', function () {
      if (!played) { played = true; stop(); }
      section.classList.remove('is-playing');
      var wasOpen = tile.classList.contains('is-active');
      tiles.forEach(function (row) {
        var active = row === tile && !wasOpen;
        row.classList.toggle('is-active', active);
        row.querySelector('button').setAttribute('aria-expanded', String(active));
        row.querySelector('.payoff-detail-wrap').setAttribute('aria-hidden', String(!active));
      });
    });
  });

  // If JavaScript or IntersectionObserver is unavailable, the content stays visible.
  if (!reduce.matches && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(function (entries) {
      if (entries.some(function (entry) { return entry.isIntersecting; })) play();
    }, { rootMargin: '0px', threshold: 0 });
    observer.observe(section);
  }
  function onMotionChange() { if (reduce.matches) { played = true; stop(); } }
  if (reduce.addEventListener) reduce.addEventListener('change', onMotionChange);
  else if (reduce.addListener) reduce.addListener(onMotionChange);
})();
