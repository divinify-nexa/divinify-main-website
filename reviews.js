/* Divinify 2027: client reviews row, shared by index.html and contact.html.
   Moved out of home.js unchanged. Runs on any page that has the reviews track. */
(function () {
  var root = document;
  if (!root.querySelector('[data-track]')) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 4. Reviews: arrows, click-and-drag, and "Read more" only on reviews that overflow seven lines. */
  var track = root.querySelector('[data-track]');
  if (track) {
    root.querySelectorAll('[data-rv]').forEach(function (b) {
      b.addEventListener('click', function () {
        track.scrollBy({ left: b.getAttribute('data-rv') === 'prev' ? -472 : 472, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    var drag = null;
    track.addEventListener('mousedown', function (e) {
      if (e.target.closest('button')) return;
      drag = { x: e.pageX, left: track.scrollLeft };
      track.classList.add('dragging');
    });
    window.addEventListener('mousemove', function (e) { if (drag) track.scrollLeft = drag.left - (e.pageX - drag.x); });
    window.addEventListener('mouseup', function () { drag = null; track.classList.remove('dragging'); });

    function fitReviews() {
      track.querySelectorAll('.rv-card').forEach(function (card) {
        var q = card.querySelector('.rv-text'), btn = card.querySelector('.rv-more');
        if (!q || !btn || card.classList.contains('open')) return;
        btn.hidden = !(q.scrollHeight > q.clientHeight + 2);
      });
    }
    track.querySelectorAll('.rv-more').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var open = btn.closest('.rv-card').classList.toggle('open');
        btn.textContent = open ? 'Show less' : 'Read the full review';
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    fitReviews();
    window.addEventListener('load', fitReviews);
    window.addEventListener('resize', fitReviews);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitReviews);
  }
})();
