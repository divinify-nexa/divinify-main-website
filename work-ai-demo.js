/* Automation & AI work page: the "See it in action" demo.
   A visitor picks a workflow, clicks a step to read about it, or runs the whole thing.
   This is the restyled version of the older demo in automation.js (kept in the repo, unused). */
(function () {
  'use strict';
  var root = document.querySelector('[data-wd]');
  if (!root) return;

  var ICON = {
    bolt: 'M13 3l-7 10h5l-1 8 7-10h-5z',
    target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M15.5 15.5L20 20',
    chat: 'M5 6h14v9.5h-7.4L8 19v-3.5H5z',
    cal: 'M5 7h14v12H5z M5 10.6h14 M9 5v3.4 M15 5v3.4',
    bars: 'M6 19v-6 M11 19V6 M16 19v-9 M4 21h16',
    doc: 'M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5',
    list: 'M9 7h10 M9 12h10 M9 17h10 M5 7h.01 M5 12h.01 M5 17h.01',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    inbox: 'M4 13l3-8h10l3 8v6H4z M4 13h5l1 2.5h4l1-2.5h5',
    layers: 'M12 4l8 4-8 4-8-4z M4 12l8 4 8-4 M4 16l8 4 8-4',
    trend: 'M4 17l6-6 4 4 6-8 M15 7h5v5',
    split: 'M4 12h5 M9 12c4 0 4-6 8-6h3 M9 12c4 0 4 6 8 6h3 M17.5 3.5L20 6l-2.5 2.5 M17.5 15.5L20 18l-2.5 2.5',
    play: 'M8 5l11 7-11 7z',
    bulb: 'M9 17h6 M10 20h4 M12 4a6 6 0 0 0-3.5 10.9V17h7v-2.1A6 6 0 0 0 12 4z',
    mic: 'M12 4a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-5 0v-5A2.5 2.5 0 0 1 12 4z M6.5 11.5a5.5 5.5 0 0 0 11 0 M12 17v3',
    db: 'M4 6.5h16v11H4z M4 10h16 M8 14h4',
    mail: 'M4 7h16v10H4z M4.6 7.6l7.4 5.9 7.4-5.9',
    sync: 'M5 11a7 7 0 0 1 12.2-4.2L19 8.5 M19 4.5v4h-4 M19 13a7 7 0 0 1-12.2 4.2L5 15.5 M5 19.5v-4h4',
    bell: 'M7 16.4h10l-1.2-2V11a3.8 3.8 0 0 0-7.6 0v3.4z M10.7 18.4a1.4 1.4 0 0 0 2.6 0',
    spark: 'M12 4l1.8 6.2L20 12l-6.2 1.8L12 20l-1.8-6.2L4 12l6.2-1.8z'
  };
  function icon(k) { return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + ICON[k] + '"/></svg>'; }

  var CASES = [
    { label: 'Lead pipeline', name: 'From first contact to booked call', steps: [
      { label: 'New lead', icon: 'bolt', title: 'A new lead comes in', body: 'A form, an ad click or a call. The moment someone raises their hand, the system picks it up.' },
      { label: 'Sort', icon: 'target', title: 'Good fit or not?', body: 'Answers are checked against what you look for. Strong leads move to the front, so your team sees the right ones first.' },
      { label: 'Fill in', icon: 'search', title: 'The record builds itself', body: 'Company, where they came from and past contact are attached, so the context is there when someone opens it.' },
      { label: 'Follow up', icon: 'chat', title: 'A follow-up written for them', body: 'A message written for that person goes out on the schedule you set, by email or text.' },
      { label: 'Book', icon: 'cal', title: 'The call lands on the calendar', body: 'When they pick a time, it goes on the calendar, the CRM updates and the right person is told.' },
      { label: 'Report', icon: 'bars', title: 'Every outcome tracked', body: 'Replies, bookings and show-ups feed one view, so you can see which source and which message work best.' }
    ] },
    { label: 'Recruiting', name: 'From application to hire', steps: [
      { label: 'Apply', icon: 'doc', title: 'Application received', body: 'A candidate applies on a job board, a referral link or your careers page. It lands in one place.' },
      { label: 'Screen', icon: 'search', title: 'Checked against your criteria', body: 'Experience, location and availability are compared with what you asked for, and the strongest are flagged for you.' },
      { label: 'Contact', icon: 'chat', title: 'First contact without the wait', body: 'A first message goes out on the schedule you set, so candidates hear back while they are still interested.' },
      { label: 'Schedule', icon: 'cal', title: 'Interviews without the back-and-forth', body: 'Candidates pick from the open slots, and the interview goes on the right person’s calendar.' },
      { label: 'Track', icon: 'list', title: 'Every candidate in view', body: 'Stage, status and next step update as things move, so nobody keeps a list by hand.' },
      { label: 'Decide', icon: 'check', title: 'Ready for your decision', body: 'When you choose someone, the offer paperwork is prepared for you to send, and the rest are filed with notes.' }
    ] },
    { label: 'CRM sync', name: 'Data in, decisions out', steps: [
      { label: 'Capture', icon: 'inbox', title: 'Every touchpoint captured', body: 'Emails, forms, calls and clicks from every channel are pulled into one place.' },
      { label: 'Clean', icon: 'layers', title: 'Duplicates merged', body: 'Duplicate contacts are merged, missing fields filled and outdated details flagged.' },
      { label: 'Score', icon: 'trend', title: 'Who’s hot, who’s cold', body: 'Activity turns into a score, so the most engaged contacts rise to the top.' },
      { label: 'Route', icon: 'split', title: 'Right record, right person', body: 'Contacts are assigned by territory, deal size or workload, by the rules you set.' },
      { label: 'Act', icon: 'play', title: 'Follow-ups start themselves', body: 'A stage change starts a follow-up. A quiet contact starts a check-in. You set the rules once.' },
      { label: 'Insights', icon: 'bulb', title: 'Numbers you can act on', body: 'Pipeline health, conversion by stage and team activity, kept up to date.' }
    ] }
  ];
  var CAPS = { label: 'Custom build', name: 'Built from the pieces you need', steps: [
    { label: 'Voice AI', icon: 'mic', title: 'AI that answers the phone', body: 'Voice agents that answer, ask the right questions and pass the call to the right person.' },
    { label: 'Triggers', icon: 'bolt', title: 'Any event can start a workflow', body: 'A form, a stage change or a payment. Anything that happens in your tools can start the next step.' },
    { label: 'CRM updates', icon: 'db', title: 'Records that update themselves', body: 'Information flows into your CRM from every source, cleaned and put in the right fields.' },
    { label: 'Email sequences', icon: 'mail', title: 'Sequences that feel personal', body: 'Multi-step emails based on what each person did, written for them.' },
    { label: 'Text and chat', icon: 'chat', title: 'Text and chat at the right moment', body: 'Text follow-ups and chat replies that meet people where they already are.' },
    { label: 'Data sync', icon: 'sync', title: 'Your tools talking to each other', body: 'Spreadsheets, databases and CRMs kept in step, with no manual exports.' },
    { label: 'Notifications', icon: 'bell', title: 'The right person knows right away', body: 'Alerts and task assignments sent to your team when something needs them.' },
    { label: 'Lead scoring', icon: 'target', title: 'Sorting at scale', body: 'Rules or AI applied to every record, so the highest-priority ones surface first.' },
    { label: 'Reporting', icon: 'bars', title: 'Outcomes tracked for you', body: 'Dashboards and reports built on live data, so you know what is working.' },
    { label: 'AI logic', icon: 'spark', title: 'AI where judgment is needed', body: 'Reading, summarizing and sorting at the points in your workflow where it saves the most time.' }
  ] };
  var ALL = CASES.concat([CAPS]);

  var $ = function (s) { return root.querySelector(s); };
  var tabs = $('[data-wd-tabs]'), nameEl = $('[data-wd-name]'), map = $('[data-wd-map]'), detail = $('[data-wd-detail]');
  var stepEl = $('[data-wd-step]'), titleEl = $('[data-wd-title]'), bodyEl = $('[data-wd-body]');
  var runBtn = $('[data-wd-run]'), resetBtn = $('[data-wd-reset]'), statusEl = $('[data-wd-status]'), card = $('[data-wd-card]');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrow = window.matchMedia ? window.matchMedia('(max-width: 720px)') : { matches: false };
  var NS = 'http://www.w3.org/2000/svg';
  var cur = 0, nodes = [], pos = [], edges = [], svg = null, token = 0, running = false;

  function isCustom() { return cur === CASES.length; }
  function sleep(ms, my) { return new Promise(function (ok) { setTimeout(function () { ok(my === token); }, ms); }); }

  tabs.innerHTML = ALL.map(function (c, i) { return '<button type="button" class="wd-tab" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + c.label + '</button>'; }).join('');
  tabs.addEventListener('click', function (e) { var b = e.target.closest('.wd-tab'); if (b) show(+b.getAttribute('data-i')); });
  runBtn.addEventListener('click', run);
  resetBtn.addEventListener('click', function () { show(cur); });

  /* where each node sits on wide screens, in percent of the map */
  function layout(n) {
    var out = [], i;
    if (isCustom()) { for (i = 0; i < n; i++) { var a = (-90 + (i + 0.5) * 360 / n) * Math.PI / 180; out.push([50 + 42 * Math.cos(a), 46 + 37 * Math.sin(a)]); } return out; }
    for (i = 0; i < n; i++) out.push([8 + i * 84 / (n - 1), i % 2 ? 62 : 30]);
    return out;
  }

  function show(i) {
    token++; running = false; cur = i;
    var c = ALL[cur], custom = isCustom();
    [].forEach.call(tabs.children, function (b, k) { b.setAttribute('aria-pressed', k === cur ? 'true' : 'false'); });
    nameEl.textContent = c.name;
    card.classList.toggle('is-custom', custom);
    map.classList.toggle('is-custom', custom);
    map.classList.toggle('is-list', narrow.matches);
    pos = layout(c.steps.length);
    map.innerHTML = (custom ? '<div class="wd-core" aria-hidden="true">' + icon('spark') + '<span>Your system</span></div>' : '') +
      c.steps.map(function (s, k) {
        return '<button type="button" class="wd-node" data-k="' + k + '" aria-pressed="false" style="left:' + pos[k][0].toFixed(2) + '%;top:' + pos[k][1].toFixed(2) + '%">' +
          '<span class="wd-ring">' + icon(s.icon) + (custom ? '' : '<i>' + (k + 1) + '</i>') + '</span><span class="wd-lab">' + s.label + '</span></button>';
      }).join('');
    nodes = [].slice.call(map.querySelectorAll('.wd-node'));
    svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'wd-lines'); svg.setAttribute('aria-hidden', 'true');
    map.insertBefore(svg, map.firstChild);
    drawLines();
    card.appendChild(detail); card.insertBefore(detail, card.querySelector('.wd-bar'));
    idle();
    runBtn.disabled = false;
  }
  function idle() {
    detail.classList.remove('is-on');
    stepEl.textContent = isCustom() ? 'Custom build' : 'How it works';
    titleEl.textContent = isCustom() ? 'Click any piece to read about it.' : 'Click any step to read about it, or run the whole thing.';
    bodyEl.textContent = '';
    statusEl.textContent = '';
  }

  function drawLines() {
    if (!svg) return;
    var W = map.clientWidth, H = map.clientHeight, custom = isCustom();
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.innerHTML = ''; edges = [];
    if (narrow.matches) return;
    function P(p) { return [p[0] * W / 100, p[1] * H / 100]; }
    function line(d) { var el = document.createElementNS(NS, 'path'); el.setAttribute('d', d); el.setAttribute('class', 'wd-line'); svg.appendChild(el); return el; }
    if (custom) {
      var c = P([50, 46]);
      pos.forEach(function (p) { var q = P(p); edges.push(line('M' + c[0] + ' ' + c[1] + 'L' + q[0] + ' ' + q[1])); });
    } else {
      for (var i = 0; i < pos.length - 1; i++) { var a = P(pos[i]), b = P(pos[i + 1]), m = (a[0] + b[0]) / 2; edges.push(line('M' + a[0] + ' ' + a[1] + 'C' + m + ' ' + a[1] + ' ' + m + ' ' + b[1] + ' ' + b[0] + ' ' + b[1])); }
    }
    var dot = document.createElementNS(NS, 'circle'); dot.setAttribute('r', '4.5'); dot.setAttribute('class', 'wd-dot'); svg.appendChild(dot);
  }

  /* a small light travels along one line */
  function travel(edge, ms, my) {
    return new Promise(function (ok) {
      var dot = svg && svg.querySelector('.wd-dot');
      if (!edge || !dot || reduced) { if (edge) edge.classList.add('is-lit'); ok(); return; }
      var L = edge.getTotalLength(), t0 = performance.now();
      edge.classList.add('is-lit'); dot.classList.add('is-on');
      (function tick(now) {
        if (my !== token) { dot.classList.remove('is-on'); ok(); return; }
        var t = Math.min(1, (now - t0) / ms), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, p = edge.getPointAtLength(L * e);
        dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
        if (t < 1) requestAnimationFrame(tick); else { dot.classList.remove('is-on'); ok(); }
      })(t0);
    });
  }

  function select(k, viaRun) {
    var c = ALL[cur], s = c.steps[k];
    nodes.forEach(function (n, i) { n.classList.toggle('is-active', i === k); n.setAttribute('aria-pressed', i === k ? 'true' : 'false'); });
    nodes[k].classList.add('is-seen');
    stepEl.textContent = isCustom() ? s.label : 'Step ' + (k + 1) + ' of ' + c.steps.length;
    titleEl.textContent = s.title; bodyEl.textContent = s.body;
    detail.classList.add('is-on');
    /* on phones the steps are a list, and the explanation opens right under the one tapped */
    if (narrow.matches && !isCustom()) nodes[k].insertAdjacentElement('afterend', detail);
    if (isCustom() && !viaRun) { edges.forEach(function (e) { e.classList.remove('is-lit'); }); travel(edges[k], 620, token); }
  }
  map.addEventListener('click', function (e) {
    var n = e.target.closest('.wd-node');
    if (!n || running) return;
    select(+n.getAttribute('data-k'));
  });

  function run() {
    if (running || isCustom()) return;
    var my = ++token, c = ALL[cur]; running = true; runBtn.disabled = true;
    nodes.forEach(function (n) { n.classList.remove('is-active', 'is-seen'); });
    edges.forEach(function (e) { e.classList.remove('is-lit'); });
    statusEl.textContent = 'Running…';
    (function step(k) {
      if (my !== token) return;
      select(k, true);
      sleep(reduced ? 1400 : 1700, my).then(function (live) {
        if (!live) return;
        if (k === c.steps.length - 1) { running = false; runBtn.disabled = false; statusEl.textContent = 'Done. ' + c.steps.length + ' steps, start to finish.'; return; }
        travel(edges[k], 620, my).then(function () { step(k + 1); });
      });
    })(0);
  }

  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (map.classList.contains('is-list') !== narrow.matches) show(cur); else drawLines(); }, 160); });
  show(0);
})();
