/* ===== DAY SECTION (goes in day.js) ===== */
(function () {
var root = document.querySelector('[data-cx="e"]');
if (!root) return;
var state = {};
var SLOTS = [{"t": 0.0571, "time": "6:30 AM", "tags": ["site", "aeo"]}, {"t": 0.1429, "time": "8:00 AM", "tags": ["site", "crm", "auto"]}, {"t": 0.2286, "time": "9:30 AM", "tags": ["dash", "soft"]}, {"t": 0.3286, "time": "11:15 AM", "tags": ["voice", "crm"]}, {"t": 0.4429, "time": "1:15 PM", "tags": ["soft", "auto"]}, {"t": 0.5714, "time": "3:30 PM", "tags": ["auto"]}, {"t": 0.7143, "time": "6:00 PM", "tags": ["dash", "crm"]}, {"t": 0.9238, "time": "9:40 PM", "tags": ["site", "ai", "crm"]}];
var SETS = {"trades": [["Not up yet.", "A homeowner asks an AI search tool who to call for a repair nearby.", ["Your website is set up to show up in that answer"]], ["Loading the truck.", "They filled in the quote form on your website.", ["Their details went straight into your CRM", "They got a reply with next steps", "You got a text about it"]], ["Heading to the first job.", "Your dashboard already has the day laid out.", ["Today's jobs and who is on each one", "What came in overnight"]], ["Hands full on a job.", "A call came in that nobody could take.", ["The voice agent answered", "It took their details and booked a time for the estimate"]], ["Grabbing lunch.", "Your crew marked a job complete in your app.", ["The photos and notes were saved to the customer's record", "A draft invoice is ready for you to check and send"]], ["On the next job.", "Tomorrow's customers got their reminders.", ["One rescheduled without calling the office", "Your calendar updated on its own"]], ["Wrapping up.", "Your dashboard has the day's recap.", ["New leads", "Quotes still waiting on an answer", "Jobs finished, and what is still unpaid", "What tomorrow looks like"]], ["Off the clock.", "A late question came in through your website.", ["The AI assistant answered it", "It is saved and waiting for you in the morning"]]], "realestate": [["Not up yet.", "A buyer asks an AI search tool for an agent in your area.", ["Your website is set up to show up in that answer"]], ["On your first coffee.", "They asked about a listing on your website.", ["Their details went straight into your CRM", "They got a reply with next steps", "You got a text about it"]], ["Planning the day.", "Your dashboard already has the day laid out.", ["Everything on your calendar today", "Every deal on a pipeline you can read at a glance", "The emails that need you first", "How your numbers are tracking"]], ["At a showing.", "A call came in while you were with a client.", ["The voice agent answered", "It took their details and booked a time to talk"]], ["Between appointments.", "You marked a deal as under contract.", ["It moved to the next stage on your pipeline", "The key dates went onto your calendar", "Your next steps are listed and waiting for you"]], ["Previewing a property.", "You have showings tomorrow.", ["Everyone who needs to be there got a reminder", "Each reminder has the time and the address"]], ["Wrapping up.", "Your dashboard has the day's recap.", ["New leads", "What you got done today", "What tomorrow and the rest of the week look like", "The numbers that matter to you"]], ["Off the clock.", "A late question about a listing came in through your website.", ["The AI assistant answered it", "It is saved and waiting for you in the morning"]]], "pro": [["Not up yet.", "Someone asks an AI search tool for a firm that does what you do.", ["Your website is set up to show up in that answer"]], ["On your first coffee.", "They filled in the consultation form on your website.", ["Their details went straight into your CRM", "They got a reply with next steps", "You got a text about it"]], ["Reviewing the day.", "Your dashboard already has the day laid out.", ["Today's meetings", "Where each client's work stands", "What came in overnight"]], ["In a client meeting.", "A call came in that nobody could take.", ["The voice agent answered", "It took their details and booked a consultation"]], ["At lunch.", "Someone on your team marked a project stage complete.", ["The next task went to the right person", "The hours for that stage are totaled, ready for you to review"]], ["Heads down on client work.", "Tomorrow's clients got their reminders.", ["Each one lists the documents to bring", "Your calendar is up to date"]], ["Wrapping up.", "Your dashboard has the day's recap.", ["New inquiries", "What got done today", "Which clients are waiting on you", "What the rest of the week looks like"]], ["Off the clock.", "A late question came in through your website.", ["The AI assistant answered it", "It is saved and waiting for you in the morning"]]]};
var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var X0 = 90, X1 = 1190, YB = 330, YC = -70;
var stage = root.querySelector('.cxc-stage');
var S = function (k) { return root.querySelector('[data-s="' + k + '"]'); };
var f = function (k) { return root.querySelector('[data-f="' + k + '"]'); };
var marks = [].slice.call(root.querySelectorAll('.cxc-mark'));
var kind = 'trades', idx = 0, t = SLOTS[0].t, target = SLOTS[0].t, dragging = false, auto = !reduce, autoAt = null, shown = -1, swap = 0;
['you', 'sys', 'items', 'time'].forEach(function (k) { f(k).classList.add('cxc-fade'); });
function place() {
  var x = X0 + (X1 - X0) * t;
  var y = (1 - t) * (1 - t) * YB + 2 * t * (1 - t) * YC + t * t * YB;
  S('sun').style.left = (x / 1280 * 100).toFixed(2) + '%';
  S('sun').style.top = ((y - 100) / 280 * 100).toFixed(2) + '%';
  S('glow').style.left = (x / 1280 * 100).toFixed(2) + '%';
  S('glow').style.top = ((y - 100) / 280 * 100).toFixed(2) + '%';
  var d = 'M' + X0 + ' ' + YB, n = Math.max(1, Math.round(t * 48));
  for (var i = 1; i <= n; i++) {
    var u = t * i / n;
    d += 'L' + (X0 + (X1 - X0) * u).toFixed(1) + ' ' + ((1 - u) * (1 - u) * YB + 2 * u * (1 - u) * YC + u * u * YB).toFixed(1);
  }
  S('trail').setAttribute('d', d);
  var night = t > 0.8 ? Math.min(1, (t - 0.8) / 0.08) : 0;
  S('disc').style.transform = 'scale(' + (1 - night).toFixed(2) + ')';   /* evening: the sun thins to a moon ring */
  S('glow').style.opacity = (1 - night * 0.55).toFixed(2);
}
function nearest() {
  var b = 0, d = 9;
  SLOTS.forEach(function (e, i) { var q = Math.abs(e.t - t); if (q < d) { d = q; b = i; } });
  return b;
}
function fill(i) {
  var row = SETS[kind][i];
  f('time').textContent = SLOTS[i].time; f('you').textContent = row[0]; f('sys').textContent = row[1];
  var ul = f('items'); ul.textContent = '';
  row[2].forEach(function (x) { var li = document.createElement('li'); li.textContent = x; ul.appendChild(li); });
  f('n').textContent = String(i + 1);
  f('nl').textContent = (i === 0 ? 'thing' : 'things') + ' handled for you so far today';
  [].forEach.call(root.querySelectorAll('[data-tag]'), function (c) { c.classList.toggle('on', SLOTS[i].tags.indexOf(c.getAttribute('data-tag')) > -1); });
}
function show(i, force) {
  if (i === shown && !force) return;
  shown = i;
  marks.forEach(function (m, k) { m.classList.toggle('is-active', k === i); });
  var els = ['you', 'sys', 'items', 'time'].map(f);
  clearTimeout(swap);
  if (reduce) { fill(i); return; }
  els.forEach(function (el) { el.classList.add('out'); });
  swap = setTimeout(function () { fill(i); els.forEach(function (el) { el.classList.remove('out'); }); }, 200);
}
function go(i) { idx = (i + SLOTS.length) % SLOTS.length; target = SLOTS[idx].t; }
function stopAuto() { auto = false; }
function fromPointer(e) {
  var r = stage.getBoundingClientRect();
  var x = (e.clientX - r.left) / r.width * 1280;
  t = Math.max(0, Math.min(1, (x - X0) / (X1 - X0)));
  target = t;
}
/* On touch, wait to see which way the finger goes: sideways moves the sun, up or down is a page scroll and changes nothing. */
var press = null;
function begin(e) {
  stopAuto(); dragging = true; stage.classList.add('dragging');
  if (stage.setPointerCapture) { try { stage.setPointerCapture(e.pointerId); } catch (err) { dragging = true; } }
  fromPointer(e);
}
function release() { if (!dragging) return; dragging = false; stage.classList.remove('dragging'); go(nearest()); }
stage.addEventListener('pointerdown', function (e) {
  if (e.target.closest('.cxc-mark')) return;
  if (e.pointerType === 'touch') { press = { x: e.clientX, y: e.clientY }; return; }
  begin(e);
});
stage.addEventListener('pointermove', function (e) {
  if (press && !dragging) {
    var dx = Math.abs(e.clientX - press.x), dy = Math.abs(e.clientY - press.y);
    if (dx > 8 && dx > dy) { press = null; begin(e); }
    else if (dy > 8) { press = null; }
    return;
  }
  if (dragging) fromPointer(e);
});
stage.addEventListener('pointerup', function (e) {
  if (press) { press = null; begin(e); }   /* a tap with no movement jumps the sun there */
  release();
});
stage.addEventListener('pointercancel', function () { press = null; release(); });
marks.forEach(function (m, i) { m.addEventListener('click', function () { stopAuto(); go(i); }); });
[].forEach.call(root.querySelectorAll('[data-step]'), function (b) {
  b.addEventListener('click', function () { stopAuto(); go(idx + Number(b.getAttribute('data-step'))); });
});
[].forEach.call(root.querySelectorAll('[data-set]'), function (b) {
  b.addEventListener('click', function () {
    kind = b.getAttribute('data-set');
    [].forEach.call(root.querySelectorAll('[data-set]'), function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
    show(nearest(), true);
  });
});
/* The day only plays itself while the section is on screen, and stops for good once the visitor touches it. */
var inView = !('IntersectionObserver' in window);
if (!inView) {
  new IntersectionObserver(function (es) { es.forEach(function (e) { inView = e.isIntersecting; if (!inView) autoAt = null; }); }, { threshold: 0.35 }).observe(stage);
}
function tick(ts) {
  if (auto && inView) {
    if (autoAt === null) autoAt = ts;
    if (ts - autoAt > 5600) { autoAt = ts; go(idx + 1); }
  }
  if (!dragging) {
    var d = target - t;
    t = Math.abs(d) < 0.0006 ? target : t + d * (reduce ? 1 : 0.06);
  }
  place();
  show(nearest());
  state.raf = requestAnimationFrame(tick);
}
place(); fill(0); shown = 0; marks[0].classList.add('is-active');
state.raf = requestAnimationFrame(tick);
})();
