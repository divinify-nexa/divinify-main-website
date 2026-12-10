/* Homepage day section (#day): choose a kind of business and the example day plays.
   It starts only from a click, and pauses when the tab or the section is out of view. */
(function () {
var root = document.querySelector('[data-cx="dp"]');
if (!root) return;
var state = { };
var SLOTS = [{"t": 0.0571, "time": "6:30 AM", "tags": ["site", "aeo"]}, {"t": 0.1429, "time": "8:00 AM", "tags": ["site", "crm", "auto"]}, {"t": 0.2286, "time": "9:30 AM", "tags": ["dash", "soft"]}, {"t": 0.3286, "time": "11:15 AM", "tags": ["voice", "crm"]}, {"t": 0.4429, "time": "1:15 PM", "tags": ["soft", "auto"]}, {"t": 0.5714, "time": "3:30 PM", "tags": ["auto"]}, {"t": 0.7143, "time": "6:00 PM", "tags": ["dash", "crm"]}, {"t": 0.9238, "time": "9:40 PM", "tags": ["site", "ai", "crm"]}], SETS = {"trades": [["You're not up yet.", "A homeowner asks AI who to call for a repair.", ["Your website is set up to show up in that answer"]], ["You're loading the truck.", "That homeowner fills in your quote form.", ["Their details went straight into your CRM", "They got a reply with next steps", "You got a text about it"]], ["You're heading to the first job.", "Your day is already laid out.", ["Today's jobs and who is on each one", "What came in overnight"]], ["Your hands are full on a job.", "A call comes in that nobody can take.", ["The voice agent answered", "It took their details and booked a time for the estimate"]], ["You're grabbing lunch.", "Your crew marks a job complete.", ["The photos and notes were saved to the customer's record", "A draft invoice is ready for you to check and send"]], ["You're on the next job.", "Tomorrow's customers get their reminders.", ["One rescheduled without calling the office", "Your calendar updated on its own"]], ["You're wrapping up.", "The day's recap is ready.", ["New leads", "Quotes still waiting on an answer", "Jobs finished, and what is still unpaid", "What tomorrow looks like"]], ["You're off the clock.", "A late question comes in on your website.", ["The AI assistant answered it", "It is saved and waiting for you in the morning"]]], "realestate": [["You're not up yet.", "A buyer asks AI for an agent in your area.", ["Your website is set up to show up in that answer"]], ["You're on your first coffee.", "That buyer asks about one of your listings.", ["Their details went straight into your CRM", "They got a reply with next steps", "You got a text about it"]], ["You're planning the day.", "Your day is already laid out.", ["Everything on your calendar today", "Every deal on a pipeline you can read at a glance", "The emails that need you first", "How your numbers are tracking"]], ["You're at a showing.", "A call comes in while you're with a client.", ["The voice agent answered", "It took their details and booked a time to talk"]], ["You're between appointments.", "You mark a deal as under contract.", ["It moved to the next stage on your pipeline", "The key dates went onto your calendar", "Your next steps are listed and waiting for you"]], ["You're previewing a property.", "You have showings tomorrow.", ["Everyone who needs to be there got a reminder", "Each reminder has the time and the address"]], ["You're wrapping up.", "The day's recap is ready.", ["New leads", "What you got done today", "What tomorrow and the rest of the week look like", "The numbers that matter to you"]], ["You're off the clock.", "A late question comes in about a listing.", ["The AI assistant answered it", "It is saved and waiting for you in the morning"]]], "pro": [["You're not up yet.", "Someone asks AI for a firm like yours.", ["Your website is set up to show up in that answer"]], ["You're on your first coffee.", "They fill in your consultation form.", ["Their details went straight into your CRM", "They got a reply with next steps", "You got a text about it"]], ["You're reviewing the day.", "Your day is already laid out.", ["Today's meetings", "Where each client's work stands", "What came in overnight"]], ["You're in a client meeting.", "A call comes in that nobody can take.", ["The voice agent answered", "It took their details and booked a consultation"]], ["You're at lunch.", "Your team marks a project stage complete.", ["The next task went to the right person", "The hours for that stage are totaled, ready for you to review"]], ["You're heads down on client work.", "Tomorrow's clients get their reminders.", ["Each one lists the documents to bring", "Your calendar is up to date"]], ["You're wrapping up.", "The day's recap is ready.", ["New inquiries", "What got done today", "Which clients are waiting on you", "What the rest of the week looks like"]], ["You're off the clock.", "A late question comes in on your website.", ["The AI assistant answered it", "It is saved and waiting for you in the morning"]]]}, NAMES = {"site": "Website", "aeo": "AI search (AEO and GEO)", "soft": "Custom software", "dash": "Dashboards", "crm": "CRM", "auto": "Automations", "ai": "AI assistant", "voice": "Voice agent"};
var LAST = SLOTS.length - 1, NS = 'http://www.w3.org/2000/svg';
var HOURS = [[6, '6 AM', 1], [9, '9 AM', 0], [12, 'Noon', 1], [15, '3 PM', 0], [18, '6 PM', 1], [21, '9 PM', 1]];
var STARS = [[.06, .2, 1.1], [.13, .52, .8], [.2, .14, 1.3], [.27, .4, .9], [.34, .1, 1], [.42, .3, .8], [.5, .12, 1.2], [.58, .34, .9], [.66, .08, 1], [.73, .44, .8], [.8, .18, 1.3], [.87, .5, .9], [.94, .24, 1.1], [.38, .58, .7], [.62, .6, .7]];
var TRAVEL = 1150, TICK = 780, HOLD = 3300;
var mq = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
var calm = mq('(prefers-reduced-motion: reduce)');
var qa = function (s) { return [].slice.call(root.querySelectorAll(s)); };
var one = function (s) { return root.querySelector(s); };
var kind = null, idx = 0, mode = 'idle', playing = false, away = false, done = true, seq = 0, timers = [];
var stage = one('[data-stage]'), svg = one('[data-sky]'), panel = one('[data-panel]');
var elTime = one('[data-f="time"]'), elYou = one('[data-f="you"]'), elWhat = one('[data-f="what"]'), elList = one('[data-f="items"]'), elBy = one('[data-f="by"]'), elMain = one('[data-f="main"]');
var waits = 0, W = 0, H = 0, X0 = 0, X1 = 0, YB = 0, YC = 0, PEAK = 0, cur = -0.07, anim = 0, G = { };
function mk(name, at, parent) { var e = document.createElementNS(NS, name); for (var k in at) e.setAttribute(k, at[k]); (parent || svg).appendChild(e); return e; }
function clamp(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
function mix(a, b, k) { return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * k); }).join(',') + ')'; }
function pt(t) { return [X0 + (X1 - X0) * t, (1 - t) * (1 - t) * YB + 2 * t * (1 - t) * YC + t * t * YB]; }
function draw() {
  W = stage.clientWidth; H = stage.clientHeight;
  if (!W || !H) { if (waits++ < 180 && root.isConnected !== false) requestAnimationFrame(draw); return; }
  var small = W < 560, pad = Math.max(26, Math.min(92, W * .072));
  X0 = pad; X1 = W - pad; YB = H - (small ? 34 : 44); PEAK = small ? 30 : 46; YC = 2 * PEAK - YB;
  svg.textContent = ''; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  var defs = mk('defs', { });
  var g1 = mk('radialGradient', { id: 'dp-sun' }, defs); mk('stop', { offset: '0', 'stop-color': '#F5C842', 'stop-opacity': '.3' }, g1); mk('stop', { offset: '1', 'stop-color': '#F5C842', 'stop-opacity': '0' }, g1);
  var g2 = mk('radialGradient', { id: 'dp-dawn' }, defs); mk('stop', { offset: '0', 'stop-color': '#E8960A', 'stop-opacity': '.5' }, g2); mk('stop', { offset: '1', 'stop-color': '#E8960A', 'stop-opacity': '0' }, g2);
  var cp = mk('clipPath', { id: 'dp-above' }, defs); mk('rect', { x: 0, y: 0, width: W, height: YB }, cp);
  var g3 = mk('linearGradient', { id: 'dp-air', x1: 0, y1: 1, x2: 0, y2: 0 }, defs); mk('stop', { offset: '0', 'stop-color': '#F5C842', 'stop-opacity': '.11' }, g3); mk('stop', { offset: '1', 'stop-color': '#F5C842', 'stop-opacity': '0' }, g3);
  G.air = mk('rect', { x: 0, y: 0, width: W, height: YB, fill: 'url(#dp-air)' });
  G.stars = mk('g', { });
  STARS.forEach(function (s, i) { mk('circle', { cx: (s[0] * W).toFixed(1), cy: (s[1] * YB).toFixed(1), r: s[2], fill: '#EDE7DA', 'class': i % 3 === 0 ? 'dp-star' : '', style: 'animation-delay:' + (i * .37).toFixed(2) + 's' }, G.stars); });
  var sky = mk('g', { 'clip-path': 'url(#dp-above)' });
  G.dawnWrap = mk('g', { 'class': 'dp-dawn' }, sky);
  G.dawn = mk('ellipse', { cy: YB, rx: Math.max(150, W * .2), ry: small ? 56 : 84, fill: 'url(#dp-dawn)' }, G.dawnWrap);
  G.glow = mk('circle', { r: small ? 90 : 170, fill: 'url(#dp-sun)' }, sky);
  mk('path', { d: 'M' + X0 + ' ' + YB + 'Q' + (W / 2) + ' ' + YC + ' ' + X1 + ' ' + YB, fill: 'none', stroke: '#F5C842', 'stroke-width': 1.2, 'stroke-dasharray': '2 7', 'stroke-linecap': 'round', opacity: .5 });
  G.trail = mk('path', { d: '', fill: 'none', stroke: '#F5C842', 'stroke-width': 2.5, 'stroke-linecap': 'round' });
  mk('path', { d: 'M' + (X0 - pad * .6) + ' ' + YB + 'H' + (X1 + pad * .6), stroke: '#3A362E', 'stroke-width': 1, fill: 'none' });
  HOURS.forEach(function (h) {
    if (small && !h[2]) return;
    var x = X0 + (X1 - X0) * (h[0] - 5.5) / 17.5;
    mk('path', { d: 'M' + x.toFixed(1) + ' ' + YB + 'v6', stroke: '#3A362E', 'stroke-width': 1 });
    mk('text', { x: x.toFixed(1), y: YB + (small ? 22 : 27), 'text-anchor': 'middle', 'class': 'dp-hr' }).textContent = h[1];
  });
  G.dots = SLOTS.map(function (s, i) {
    var p = pt(s.t), g = mk('g', { 'class': 'dp-dot', 'data-i': i, role: 'button', tabindex: -1, 'aria-label': s.time });
    mk('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: small ? 14 : 20, fill: 'transparent' }, g);
    mk('circle', { 'class': 'd', cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: small ? 4.5 : 5.5 }, g);
    g.addEventListener('click', function () { jump(i); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jump(i); } });
    return g;
  });
  var body = mk('g', { 'clip-path': 'url(#dp-above)' });
  G.halo = mk('circle', { r: small ? 20 : 27, fill: '#F5C842' }, body);
  G.disc = mk('circle', { r: small ? 10 : 13 }, body);
  G.shade = mk('circle', { r: small ? 9 : 12, fill: '#0A0908' }, body);
  place(cur); marks();
}
function place(t) {
  if (!W) return;
  var p = pt(t), up = (YB - p[1]) / (YB - PEAK), night = clamp((t - .77) / .13), early = clamp((.04 - t) / .08), day = 1 - night;
  var x = p[0].toFixed(1), y = p[1].toFixed(1);
  [G.halo, G.disc, G.glow].forEach(function (c) { c.setAttribute('cx', x); c.setAttribute('cy', y); });
  G.shade.setAttribute('cx', (p[0] + 6).toFixed(1)); G.shade.setAttribute('cy', (p[1] - 4).toFixed(1)); G.shade.setAttribute('opacity', night.toFixed(2));
  G.disc.setAttribute('fill', mix([232, 150, 10], night > 0 ? [237, 231, 218] : [245, 200, 66], night > 0 ? night : clamp(up * 1.6)));
  G.halo.setAttribute('opacity', (.16 * day + .05 * night).toFixed(2));
  G.glow.setAttribute('opacity', ((.35 + .65 * clamp(up)) * day).toFixed(2));
  G.dawn.setAttribute('cx', x); G.dawn.setAttribute('opacity', (clamp(1 - up * 1.5) * day).toFixed(2));
  G.stars.setAttribute('opacity', Math.max(night, early * .85).toFixed(2));
  G.air.setAttribute('opacity', (clamp(.25 + up) * day).toFixed(2));
  var tt = clamp(t), q = [X0 + (W / 2 - X0) * tt, YB + (YC - YB) * tt], e = pt(tt);
  G.trail.setAttribute('d', 'M' + X0 + ' ' + YB + 'Q' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' ' + e[0].toFixed(1) + ' ' + e[1].toFixed(1));
}
function sunTo(to, ms) {
  cancelAnimationFrame(anim);
  if (calm || !ms) { cur = to; place(cur); return; }
  var from = cur, t0 = null;
  function step(ts) {
    if (root.isConnected === false) return;
    if (t0 === null) t0 = ts;
    var k = Math.min(1, (ts - t0) / ms); k = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    cur = from + (to - from) * k; place(cur);
    if (k < 1) { anim = requestAnimationFrame(step); state.raf = anim; }
  }
  anim = requestAnimationFrame(step); state.raf = anim;
}
function later(fn, ms) { var s = seq; timers.push(setTimeout(function () { if (s === seq && root.isConnected !== false) fn(); }, ms)); }
function cancel() { seq++; timers.forEach(clearTimeout); timers = []; }
function marks() {
  if (!G.dots) return;
  G.dots.forEach(function (g, i) {
    var on = mode !== 'idle';
    g.setAttribute('class', 'dp-dot' + (on && (i < idx || mode === 'end') ? ' is-done' : '') + (mode === 'play' && i === idx ? ' is-active' : ''));
    g.setAttribute('tabindex', on ? 0 : -1);
  });
}
function paint() {
  ['idle', 'play', 'end'].forEach(function (m) { root.classList.toggle('s-' + m, m === mode); });
  root.classList.toggle('is-playing', mode === 'play' && playing);
  root.classList.toggle('is-paused', mode === 'play' && !playing);
  root.classList.toggle('no-auto', calm);
  elMain.textContent = mode === 'end' ? 'Play again' : (playing ? 'Pause' : 'Play');
  qa('[data-step="-1"]').forEach(function (b) { b.disabled = mode !== 'end' && idx === 0; });
  qa('[data-step="1"]').forEach(function (b) { b.disabled = mode === 'end'; });
  qa('[data-set]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-set') === kind ? 'true' : 'false'); });
  marks();
}
function settle() {
  cancel(); done = true;
  [].slice.call(elList.children).forEach(function (li) { li.classList.add('is-done'); });
  elBy.classList.add('is-in');
}
function show(i, full) {
  cancel(); idx = i; mode = 'play'; done = false;
  var row = SETS[kind][i], slot = SLOTS[i];
  elTime.textContent = slot.time; elYou.textContent = row[0]; elWhat.textContent = row[1];
  elList.textContent = '';
  row[2].forEach(function (x) {
    var li = document.createElement('li'), b = document.createElement('span'), s = document.createElement('span');
    b.className = 'dp-box'; b.innerHTML = '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16"><path d="M4.5 10.5l3.6 3.6 7.4-8.4"></path></svg>';
    s.textContent = x; li.appendChild(b); li.appendChild(s); elList.appendChild(li);
  });
  elBy.classList.remove('is-in');
  [].slice.call(elBy.querySelectorAll('.dp-chip')).forEach(function (c) { c.remove(); });
  slot.tags.forEach(function (k) { var c = document.createElement('span'); c.className = 'dp-chip'; c.textContent = NAMES[k]; elBy.appendChild(c); });
  [elTime, elYou, elWhat].forEach(function (e) { e.classList.remove('dp-swap'); void e.offsetWidth; e.classList.add('dp-swap'); });
  paint();
  var first = i === 0 && cur < 0, travel = first ? 1900 : TRAVEL;
  sunTo(slot.t, full ? travel : 500);
  if (!full || calm) { settle(); return; }
  var t = travel + 150, items = [].slice.call(elList.children);
  items.forEach(function (li) { later(function () { li.classList.add('is-done'); }, t); t += TICK; });
  later(function () { elBy.classList.add('is-in'); }, t - 250);
  later(function () { done = true; if (playing) later(advance, HOLD); }, t);
}
function advance() { if (idx < LAST) show(idx + 1, true); else finish(); }
function finish() { cancel(); mode = 'end'; playing = false; done = true; paint(); }
function pause() { playing = false; away = false; if (mode === 'play') settle(); paint(); }
function resume(wait) { if (mode !== 'play' || calm) return; playing = true; away = false; paint(); if (done) later(advance, wait); }
function start(k) {
  kind = k; playing = !calm; away = false; cur = -0.07; place(cur);
  show(0, true);
  if (root.hasAttribute('data-follow') && panel.scrollIntoView) panel.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
}
function jump(i) { if (!kind) return; playing = false; away = false; show(i, false); }
qa('[data-set]').forEach(function (b) { b.addEventListener('click', function () { start(b.getAttribute('data-set')); }); });
qa('[data-toggle]').forEach(function (b) { b.addEventListener('click', function () {
  if (mode === 'end') start(kind); else if (playing) pause(); else resume(700);
}); });
qa('[data-step]').forEach(function (b) { b.addEventListener('click', function () {
  if (!kind) return;
  var d = +b.getAttribute('data-step');
  if (mode === 'end') { if (d < 0) jump(LAST); return; }
  if (d > 0 && idx === LAST) { finish(); return; }
  jump(Math.max(0, idx + d));
}); });
function leave() { if (mode === 'play' && playing) { pause(); away = true; } }
function back() { if (away) resume(2600); }
document.addEventListener('visibilitychange', function () { if (document.hidden) leave(); else back(); });
if ('IntersectionObserver' in window && root.hasAttribute('data-follow')) {
  new IntersectionObserver(function (en) { if (en[0].isIntersecting) back(); else leave(); }, { threshold: .15 }).observe(panel);
}
var rz = 0;
window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (root.isConnected !== false && stage.clientWidth !== W) draw(); }, 120); });
draw(); paint();
})();
