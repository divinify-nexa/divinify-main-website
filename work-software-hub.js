/* Software & dashboards page: a clickable sample of an operations hub for a business.
   Every client, person, task and request in this file is made up, and no financial figures are
   shown anywhere. Nothing here is loaded from, or sent to, any real system: it is a static demo
   that lives entirely in the page. */
(function () {
  'use strict';
  const win = document.querySelector('[data-sw="hub"]');
  if (!win) return;
  const root = win.querySelector('[data-sw-root]'), tryEl = win.querySelector('[data-sw-try]');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const I = { x: 'M6 6l12 12 M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5', plus: 'M12 5v14 M5 12h14', left: 'M15 6l-6 6 6 6', right: 'M9 6l6 6-6 6', down: 'M6 9l6 6 6-6', pause: 'M8 5v14 M16 5v14', play: 'M8 5l11 7-11 7z', cal: 'M5 7h14v12H5z M5 10.6h14 M9 5v3.4 M15 5v3.4', folder: 'M4 7h6l2 2h8v10H4z', book: 'M6 4h12v16H6z M9 8h6 M9 12h6', pen: 'M5 19l1-4L16 5l3 3L9 18z', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4', globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18', up: 'M12 19V6 M6 11l6-6 6 6', dn: 'M12 5v13 M6 13l6 6 6-6', trash: 'M5 7h14 M9 7V5h6v2 M7 7l1 12h8l1-12', repeat: 'M17 3l3 3-3 3 M20 6H8a4 4 0 0 0-4 4v1 M7 21l-3-3 3-3 M4 18h12a4 4 0 0 0 4-4v-1' };
  const ic = (k) => '<svg class="sw-ic" aria-hidden="true" viewBox="0 0 24 24"><path d="' + I[k] + '"/></svg>';
  const ini = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');
  const ME = 'Alex';
  const TEAM = { A: ['Alex', 'blue'], J: ['Jamie', 'orange'], C: ['Casey', 'green'] };

  /* ---------- Calendar: the week of Mon Jan 11, 2027, and the one after ---------- */
  const TYPES = { client: 'Client', internal: 'Internal', meeting: 'Meeting', site: 'On site' };
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  let tid = 0;
  const REPEATS = [['', 'Does not repeat'], ['day', 'Every day'], ['week', 'Every week'], ['month', 'Every month']];
  const task = (d, title, type, time, notes, repeat) => ({ id: 'k' + (tid++), d: d, title: title, type: type, time: time, notes: notes || '', repeat: repeat || '', done: false });
  const WEEKS = [
    { first: 11, tasks: [
      task(0, 'Send the proposal to Bluewater Group', 'client', '09:00 AM', 'Two options, as discussed on Friday.'), task(0, 'Weekly planning', 'meeting', '11:00 AM', 'Priorities for the week.', 'week'), task(0, 'Review open requests', 'internal', '02:00 PM'),
      task(1, 'Site visit: Northgate Partners', 'site', '08:30 AM', 'Bring the signed checklist.'), task(1, 'Follow up with Cedar & Co.', 'client', '01:00 PM'),
      task(2, 'Client check-in call', 'meeting', '10:00 AM', 'Walk through last month’s results.'), task(2, 'Order supplies for next week', 'internal', '01:30 PM'), task(2, 'Set up accounts for the new hire', 'internal', '04:00 PM'),
      task(3, 'Send the monthly update to clients', 'client', '09:30 AM'), task(3, 'Walkthrough at Harborline Builders', 'site', '01:00 PM'),
      task(4, 'Monthly meeting prep', 'internal', '09:00 AM', 'Pull last month’s notes and open decisions.'), task(4, 'Send weekly summary', 'client', '03:00 PM', '', 'week') ] },
    { first: 18, tasks: [
      task(0, 'Team meeting', 'meeting', '10:00 AM', 'December review.'), task(0, 'Update the welcome packet', 'internal', '02:00 PM'),
      task(1, 'New client kickoff', 'meeting', '09:00 AM'), task(1, 'Set up their account', 'internal', '11:00 AM'),
      task(2, 'On-site review: Ironbridge Logistics', 'site', '10:00 AM'), task(3, 'Call back everyone on the waiting list', 'client', '09:00 AM'), task(3, 'Plan the February schedule', 'internal', '02:00 PM'), task(4, 'Send weekly summary', 'client', '03:00 PM', '', 'week') ] }
  ];
  WEEKS[0].tasks[0].done = true; WEEKS[0].tasks[1].done = true;

  /* ---------- Control Center: clients ---------- */
  /* name, plan, tenure, since, status, interactions by week (8), note, contacts [in touch, total], last contact */
  const CLIENTS = [
    ['Brightwell Dental', 'Service plan', '6 mo', 'Jul 6, 2026', 'healthy', [31, 28, 34, 36, 29, 38, 37, 42], '', [5, 7], 'Today'],
    ['Bluewater Group', 'Service plan', '4 mo', 'Sep 14, 2026', 'healthy', [22, 24, 23, 25, 26, 24, 24, 25], '', [3, 4], 'Today'],
    ['Ironbridge Logistics', 'Service plan', '8 wk', 'Nov 16, 2026', 'watch', [0, 0, 9, 15, 21, 24, 20, 12], '', [4, 7], 'Today'],
    ['Cedar & Co.', 'First project', '5 wk', 'Dec 7, 2026', 'watch', [0, 0, 0, 1, 3, 5, 4, 8], 'New client · first project under way', [1, 2], 'Yesterday'],
    ['Harborline Builders', 'Project on hold', '3 mo', 'Oct 5, 2026', 'attention', [7, 6, 5, 3, 2, 1, 1, 0], 'No reply to the last two messages', [0, 3], 'Dec 30'],
    ['Northgate Partners', 'Service plan', '5 mo', 'Aug 10, 2026', 'healthy', [16, 17, 16, 19, 18, 20, 19, 22], '', [4, 5], 'Today']
  ].map((c, i) => {
    const cur = c[5][7], prev = c[5][6], pct = prev ? Math.round((cur - prev) / prev * 100) : 0;
    const trend = !cur ? 'Gone quiet · nothing logged this week' : pct >= 8 ? 'Rising · up ' + pct + '% on last week' : pct <= -8 ? 'Dropping · down ' + (-pct) + '% on last week' : 'Steady';
    return { id: 'c' + i, name: c[0], plan: c[1], tenure: c[2], since: c[3], status: c[4], wk: c[5], trend: trend, note: c[6], people: c[7], last: c[8] };
  });
  const STATUS = { healthy: 'Healthy', watch: 'Watch', attention: 'Needs attention' };
  const FIRST = ['Morgan', 'Dana', 'Riley', 'Quinn', 'Avery', 'Sam', 'Jordan'], LAST = ['Hale', 'Ortiz', 'Stone', 'Park', 'Lowe', 'Reyes', 'Kim'], ROLE = ['Owner', 'Manager', 'Contact', 'Contact', 'Contact', 'Manager', 'Contact'];
  const SHARE = [0.4, 0.25, 0.15, 0.12, 0.08];
  /* splits a total into calls, emails, meetings and notes that always add back up to it */
  function kinds(t) { const calls = Math.round(t * 0.3), emails = Math.round(t * 0.4), meet = Math.min(Math.round(t * 0.1), Math.max(0, t - calls - emails)); return { calls: calls, emails: emails, meet: meet, notes: t - calls - emails - meet }; }
  function peopleOf(c) {
    const a = c.people[0], sum = SHARE.slice(0, a).reduce((x, y) => x + y, 0) || 1; let left = c.wk[7];
    return FIRST.slice(0, c.people[1]).map((f, i) => {
      const t = i >= a ? 0 : i === a - 1 ? left : Math.min(left, Math.round(c.wk[7] * SHARE[i] / sum)); left -= t;
      const k = kinds(t);
      return { name: f + ' ' + LAST[i], role: ROLE[i], calls: k.calls, emails: k.emails, meet: k.meet, notes: k.notes, total: t, last: t ? (i < 3 ? c.last : 'Yesterday') : 'Not in this range' };
    });
  }
  /* what is open for a client right now: [item, where it stands, chip colour] */
  const WORK = { c0: [['Quarterly review', 'Scheduled Jan 20', 'violet'], ['Plan for a second location', 'Proposal sent', 'amber'], ['Request: add a contact', 'In progress', 'blue']], c1: [['Monthly check-in', 'Scheduled Jan 14', 'violet'], ['Request: updated schedule', 'Done', 'green']], c2: [['Onboarding', 'Finished Dec 18', 'green'], ['Check-in call', 'Not booked yet', 'amber'], ['Request: change of contact', 'Waiting on them', 'grey']], c3: [['First project', 'In progress', 'blue'], ['Welcome packet', 'Sent', 'green']], c4: [['Project', 'On hold', 'grey'], ['Follow-up call', 'Overdue', 'red']], c5: [['Quarterly review', 'Scheduled Jan 27', 'violet'], ['Request: extra site visit', 'In progress', 'blue']] };

  /* ---------- Control Center: operations and requests ---------- */
  const CATS = { legal: ['Legal', 'violet'], people: ['People', 'green'], admin: ['Admin', 'blue'] };
  const OPSTAT = [['todo', 'Not started'], ['doing', 'In progress'], ['review', 'In review'], ['done', 'Completed']];
  let oid = 0;
  const op = (title, cat, due, late, pri, who, st) => ({ id: 'o' + (oid++), title: title, cat: cat, due: due, late: late, pri: pri, who: who, st: st || 'todo' });
  const OPS = [op('Renew general liability insurance', 'legal', 'Jan 4', 1, 'high', 'J'), op('Send the January client check-in emails', 'admin', 'Jan 8', 1, 'med', 'A'), op('Confirm data protection terms with each provider', 'legal', 'Jan 29', 0, 'med', 'J'), op('Write the yearly security summary', 'legal', 'Jan 29', 0, 'med', 'J', 'doing'), op('Finalize the order form template', 'legal', 'Jan 29', 0, 'med', 'A', 'review'), op('Update the client onboarding checklist', 'admin', 'Jan 15', 0, 'med', 'A', 'doing'), op('Update the contractor agreement', 'legal', 'Jan 22', 0, 'low', 'J'), op('Set up accounts for the new hire', 'people', 'Jan 18', 0, 'med', 'A'), op('File the annual registration', 'admin', 'Dec 18', 0, 'med', 'A', 'done'), op('Write the new-hire onboarding guide', 'people', 'Dec 12', 0, 'med', 'A', 'done'), op('Add a backup owner to the shared drive', 'admin', 'Dec 5', 0, 'low', 'J', 'done')];
  const COLS = [['backlog', 'New', 'grey'], ['todo', 'To do', 'blue'], ['doing', 'In progress', 'amber'], ['review', 'Review', 'violet'], ['done', 'Done', 'green']];
  const TCAT = { request: ['Request', 'blue'], improve: ['Improvement', 'green'], issue: ['Issue', 'red'] };
  const TSRC = { client: 'Client', team: 'Team' };
  let kid = 140;
  const tk = (title, col, cat, pri, who, src, due) => ({ id: 't' + kid, no: kid--, title: title, col: col, cat: cat, pri: pri, who: who, src: src, due: due || '' });
  const TICKETS = [tk('Monthly summary by email for Bluewater Group', 'backlog', 'request', 'med', '', 'client'), tk('Make the intake form shorter', 'backlog', 'improve', 'low', 'A', 'team'), tk('Spring reminder to every past client', 'backlog', 'request', 'med', '', 'team'), tk('Wrong phone number on the Northgate account', 'todo', 'issue', 'low', 'A', 'client'), tk('Add a second contact for Cedar & Co.', 'todo', 'request', 'med', 'A', 'client', 'Jan 22'), tk('Check that reminder emails are going out', 'todo', 'improve', 'med', 'A', 'team', 'Jan 29'), tk('Block the holiday dates on the calendar', 'doing', 'request', 'med', 'A', 'team', 'Jan 15'), tk('New welcome packet for clients', 'review', 'request', 'med', 'J', 'team', 'Jan 12'), tk('Show the account owner on every client card', 'review', 'request', 'med', 'J', 'team', 'Jan 13'), tk('Weekly summary for each team lead', 'review', 'request', 'high', 'J', 'team', 'Jan 14'), tk('Checklist for every new client', 'done', 'request', 'med', 'A', 'team', 'Jan 6'), tk('Voicemail not forwarding after hours', 'done', 'issue', 'high', 'J', 'client', 'Jan 5'), tk('Sort clients by last contact', 'done', 'improve', 'med', 'A', 'team')];

  /* ---------- Content ---------- */
  const SSTAT = [['idea', 'Idea', 'grey'], ['draft', 'Drafting', 'blue'], ['review', 'In review', 'amber'], ['ok', 'Approved', 'teal'], ['sched', 'Scheduled', 'violet'], ['posted', 'Published', 'green']];
  const PLAT = { IG: ['pink', 'Instagram'], FB: ['blue', 'Facebook'], YT: ['red', 'YouTube'], LI: ['teal', 'LinkedIn'], EM: ['violet', 'Email'], WEB: ['green', 'Website'] };
  const EDITORS = ['Casey', 'Jamie', 'Unassigned'];
  let vid = 0;
  const v = (title, st, type, plat, ed, by) => ({ id: 'v' + (vid++), title: title, st: st, type: type, plat: plat, ed: ed, by: by });
  const SPACES = [
    { id: 's0', name: 'Social media', state: 'Active', dot: 'violet', members: 3, months: [{ m: 'January 2027', rows: [v('Meet the team: welcome to our new hire', 'posted', 'Post', ['IG', 'FB'], 'Casey', 'Jan 6, 9:00 AM ET'), v('Customer story: a job well done', 'sched', 'Video', ['IG', 'FB', 'YT'], 'Casey', 'Jan 13, 9:00 AM ET'), v('Three questions customers ask most', 'review', 'Post', ['IG', 'LI'], 'Jamie', 'Jan 20, 9:00 AM ET'), v('Behind the scenes: a day on the job', 'draft', 'Video', ['YT', 'FB'], 'Casey', 'Jan 27, 9:00 AM ET')] }] },
    { id: 's1', name: 'Email newsletter', state: 'Active', dot: 'teal', members: 2, months: [{ m: 'January 2027', rows: [v('January newsletter', 'ok', 'Email', ['EM'], 'Jamie', 'Jan 8, 12:00 PM ET'), v('Winter reminder to past customers', 'draft', 'Email', ['EM'], 'Casey', 'Jan 15, 12:00 PM ET'), v('Referral thank-you note', 'idea', 'Email', ['EM'], 'Unassigned', 'Jan 22, 12:00 PM ET')] }] },
    { id: 's2', name: 'Website and blog', state: 'Active', dot: 'blue', members: 3, months: [{ m: 'January 2027', rows: [v('How to choose the right service', 'draft', 'Article', ['WEB', 'LI'], 'Jamie', 'Jan 12, 9:00 AM ET'), v('Answers to common questions', 'draft', 'Page', ['WEB'], 'Casey', 'Jan 19, 9:00 AM ET'), v('New photos for the home page', 'idea', 'Page', ['WEB'], 'Casey', 'Jan 26, 9:00 AM ET'), v('Customer reviews page', 'idea', 'Page', ['WEB'], 'Unassigned', 'Jan 29, 9:00 AM ET')] }] },
    { id: 's3', name: 'Hiring', state: 'Planning', dot: 'grey', members: 3, months: [{ m: 'January 2027', rows: [] }] },
    { id: 's4', name: 'Events', state: 'Planning', dot: 'teal', members: 1, months: [{ m: 'January 2027', rows: [] }] }
  ];

  /* ---------- state ---------- */
  const S = { screen: 'calendar', week: 0, task: null, edit: null, adding: false, cc: 'clients', filter: 'all', client: null, ctab: 'overview', opcat: '', opstat: '', opdone: false, opadd: false, tpri: '', space: null, sfilter: '', meet: null, step: 0, secs: 0, paused: false };
  const NAV = [['calendar', 'Calendar', 'Try it: drag a task to another day, tick one off, or open one to see its notes.'], ['control', 'Control Center', 'Try it: open a client card, then switch to Operations or Requests.'], ['social', 'Content', 'Try it: open a channel, then change an item’s status as it moves toward published.'], ['meeting', 'Team Meeting', 'Try it: open the December meeting and step through it, from brain dump to decisions.']];
  const shell = (body, over) => '<div class="oh-scroll" data-main><div class="oh-wrap"><header class="oh-top"><b>Operations Hub</b><nav aria-label="Operations Hub sample">' + NAV.map((n, i) => '<button type="button" style="--n:' + i + '" data-go="' + n[0] + '"' + (S.screen === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</button>').join('') + '</nav><span class="oh-me">alex@example.com</span></header>' + body + '</div></div>' + (over || '');
  const pills = (key, cur, items) => '<div class="oh-pills" role="group">' + items.map((i) => '<button type="button" data-' + key + '="' + i[0] + '" aria-pressed="' + (cur === i[0]) + '">' + i[1] + (i[2] != null ? '<b>' + i[2] + '</b>' : '') + '</button>').join('') + '</div>';
  const who = (k) => k ? '<span class="oh-who is-' + TEAM[k][1] + '" title="' + TEAM[k][0] + '">' + k + '</span>' : '<span class="oh-who is-none" title="Unassigned">?</span>';

  /* ---------- calendar ---------- */
  const DAYNAME = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mins = (t) => { const m = /^(\d+):(\d+) (AM|PM)$/.exec(t.time); return m ? (+m[1] % 12 + (m[3] === 'PM' ? 12 : 0)) * 60 + (+m[2]) : 9999; };
  const clockOf = (t) => t.time.replace(/^0/, '');
  function calendar() {
    const w = WEEKS[S.week], done = w.tasks.filter((t) => t.done).length, wkend = w.tasks.some((t) => t.d > 4);
    const card = (t) => '<div class="oh-task is-' + t.type + (t.done ? ' is-done' : '') + '" data-drag="' + t.id + '"><button type="button" class="oh-topen" data-task="' + t.id + '"><span>' + clockOf(t) + (t.repeat ? ic('repeat') : '') + '</span><b>' + esc(t.title) + '</b><i>' + TYPES[t.type] + '</i></button><button type="button" class="oh-tick" data-tick="' + t.id + '" aria-pressed="' + t.done + '" aria-label="Mark ' + esc(t.title) + ' done">' + ic('check') + '</button></div>';
    return '<div class="oh-calhead"><div class="oh-week"><h3>Week of Jan ' + w.first + '</h3><p class="oh-wk"><b>' + w.tasks.length + '</b> tasks · <b>' + done + '</b> done</p><div class="oh-bar"><span style="width:' + Math.round(done / w.tasks.length * 100) + '%"></span></div></div>' +
      '<div class="oh-calbar"><div class="oh-month"><button type="button" data-week="-1" aria-label="Previous week"' + (S.week === 0 ? ' disabled' : '') + '>' + ic('left') + '</button><b>January 2027</b><button type="button" data-week="1" aria-label="Next week"' + (S.week === WEEKS.length - 1 ? ' disabled' : '') + '>' + ic('right') + '</button></div><button type="button" class="oh-ghost" data-week="0">Today</button></div></div>' +
      '<div class="oh-cal' + (wkend ? ' has-wkend' : '') + '">' + DAYS.map((d, i) => {
        const ts = w.tasks.filter((t) => t.d === i).sort((a, b) => mins(a) - mins(b)), now = S.week === 0 && i === 0;
        return '<section class="oh-day' + (now ? ' is-today' : '') + (i > 4 ? ' is-wkend' : '') + '" data-dayi="' + i + '" aria-label="' + DAYNAME[i] + ', January ' + (w.first + i) + '"><h4><span>' + d + '</span><b>' + (w.first + i) + '</b>' + (now ? '<i>Today</i>' : '') + '</h4><div class="oh-dtasks">' + (ts.length ? ts.map(card).join('') : '<p class="oh-none">No tasks</p>') + '</div></section>';
      }).join('') + '</div>';
  }
  /* the task window: the same form opens a task and adds a new one. S.edit holds the unsaved copy. */
  const TIMES = (() => { const out = []; for (let h = 7; h <= 18; h++) for (let m = 0; m < 60; m += 30) { if (h === 18 && m) break; const hh = h % 12 || 12; out.push((hh < 10 ? '0' : '') + hh + ':' + (m ? '30' : '00') + ' ' + (h < 12 ? 'AM' : 'PM')); } return out; })();
  const findTask = (id) => { let t = null; WEEKS.forEach((w) => w.tasks.forEach((x) => { if (x.id === id) t = x; })); return t; };
  function startEdit(t) { S.edit = t ? { title: t.title, notes: t.notes, d: t.d, time: t.time, type: t.type, repeat: t.repeat, done: t.done, pick: false } : { title: '', notes: '', d: 0, time: '09:00 AM', type: 'client', repeat: '', done: false, pick: false }; }
  function calOver() {
    const fab = '<button type="button" class="oh-fab" data-adding aria-label="Add a task">' + ic('plus') + '</button>';
    if (!S.edit || !(S.adding || S.task)) return fab;
    const e = S.edit, w = WEEKS[S.week], add = S.adding, name = add ? 'New task' : 'Edit task';
    const times = TIMES.indexOf(e.time) < 0 ? TIMES.concat([e.time]).sort((a, b) => mins({ time: a }) - mins({ time: b })) : TIMES;
    const opts = (list, cur) => list.map((o) => '<option value="' + o[0] + '"' + (o[0] === cur ? ' selected' : '') + '>' + o[1] + '</option>').join('');
    return fab + '<div class="oh-scrim" data-close></div><form class="oh-modal is-task" data-taskform role="dialog" aria-modal="true" aria-label="' + name + '" novalidate><header><h4>' + name + '</h4><button type="button" class="oh-x" data-close aria-label="Close">' + ic('x') + '</button></header><div class="oh-form">' +
      '<label><span>Title</span><input type="text" name="title" maxlength="60" autocomplete="off" value="' + esc(e.title) + '"' + (add ? ' placeholder="What needs doing?"' : '') + '></label>' +
      '<label><span>Notes</span><textarea name="notes" rows="3" maxlength="240" placeholder="Notes">' + esc(e.notes) + '</textarea></label>' +
      '<div class="oh-f2"><div class="oh-fl"><span id="oh-dtl">Date &amp; time</span><button type="button" class="oh-dt" data-pick aria-labelledby="oh-dtl oh-dtv" aria-expanded="' + e.pick + '"><b id="oh-dtv">Jan ' + (w.first + e.d) + ', 2027 · ' + e.time.replace(/^0/, '') + '</b>' + ic('cal') + '</button></div>' +
      '<label><span>Type</span><select name="type">' + opts(Object.keys(TYPES).map((k) => [k, TYPES[k]]), e.type) + '</select></label></div>' +
      (e.pick ? '<div class="oh-pick"><div class="oh-pdays" role="group" aria-label="Day">' + DAYS.map((d, i) => '<button type="button" data-pd="' + i + '" aria-pressed="' + (i === e.d) + '" aria-label="' + DAYNAME[i] + ', January ' + (w.first + i) + '">' + d + '<b>' + (w.first + i) + '</b></button>').join('') + '</div><label><span>Time</span><select name="time">' + opts(times.map((t) => [t, t.replace(/^0/, '')]), e.time) + '</select></label></div>' : '') +
      '<label><span>' + ic('repeat') + 'Repeat</span><select name="repeat">' + opts(REPEATS, e.repeat) + '</select></label>' +
      '<label class="oh-chk"><input type="checkbox" name="done"' + (e.done ? ' checked' : '') + '>Mark as done</label></div>' +
      '<footer>' + (add ? '' : '<button type="button" class="oh-del" data-deltask>' + ic('trash') + 'Delete</button>') + '<button type="button" class="oh-ghost is-sq" data-close>Cancel</button><button type="submit" class="oh-solid">' + (add ? 'Add task' : 'Save') + '</button></footer></form>';
  }

  /* ---------- control center ---------- */
  function spark(c, big) {
    const w = big ? 860 : 84, h = big ? 190 : 34, max = Math.max.apply(null, c.wk) || 1, pts = c.wk.map((v, i) => [(i / 7 * (w - (big ? 24 : 6)) + (big ? 12 : 3)), h - 4 - v / max * (h - (big ? 34 : 10))]);
    const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    return '<svg class="oh-spark' + (big ? ' is-big' : '') + '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true"><path class="oh-area" d="' + line + ' L' + pts[7][0].toFixed(1) + ' ' + h + ' L' + pts[0][0].toFixed(1) + ' ' + h + ' Z"/><path class="oh-line" d="' + line + '"/>' + (big ? pts.map((p) => '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3"/>').join('') : '') + '<circle cx="' + pts[7][0].toFixed(1) + '" cy="' + pts[7][1].toFixed(1) + '" r="' + (big ? 5 : 2.6) + '"/></svg>';
  }
  const tone = (c) => /Rising/.test(c.trend) ? 'up' : /Steady/.test(c.trend) ? 'flat' : 'down';
  function control() {
    const open = OPS.filter((o) => o.st !== 'done');
    const sub = pills('cc', S.cc, [['clients', 'Clients'], ['ops', 'Operations', open.length], ['tickets', 'Requests']]);
    let body;
    if (S.cc === 'clients') {
      const n = (k) => CLIENTS.filter((c) => c.status === k).length, list = CLIENTS.filter((c) => S.filter === 'all' || c.status === S.filter);
      body = '<div class="oh-chead"><div><h3>Clients</h3><p>' + CLIENTS.length + ' clients · ' + n('healthy') + ' healthy · ' + n('watch') + ' to watch · ' + n('attention') + ' needs attention</p></div><div class="oh-filter" role="group" aria-label="Show">' + [['all', 'All', CLIENTS.length], ['attention', 'Needs attention', n('attention')], ['watch', 'Watch', n('watch')], ['healthy', 'Healthy', n('healthy')]].map((f) => '<button type="button" data-filter="' + f[0] + '" aria-pressed="' + (S.filter === f[0]) + '">' + f[1] + '<b>' + f[2] + '</b></button>').join('') + '</div></div><div class="oh-cards">' +
        list.map((c) => '<button type="button" class="oh-ccard is-' + tone(c) + '" data-client="' + c.id + '"><span class="oh-c1"><b>' + c.name + '</b><i class="oh-st is-' + c.status + '">' + STATUS[c.status] + '</i></span><span class="oh-c0">' + c.plan + ' · ' + c.tenure + ' with us</span><span class="oh-c2"><span><b>' + c.wk[7].toLocaleString() + '</b>interactions this week</span>' + spark(c) + '</span><span class="oh-tr">' + c.trend + '</span>' + (c.note ? '<span class="oh-c0">' + c.note + '</span>' : '') + '<span class="oh-c3"><span>In touch with<b>' + c.people[0] + ' of ' + c.people[1] + ' contacts</b></span><span>Last contact<b>' + c.last + '</b></span></span></button>').join('') + '</div>';
    } else if (S.cc === 'ops') {
      const cnt = (k) => OPS.filter((o) => o.st === k).length, late = open.filter((o) => o.late).length;
      const list = open.filter((o) => (!S.opcat || o.cat === S.opcat) && (!S.opstat || o.st === S.opstat)), done = OPS.filter((o) => o.st === 'done');
      const rowO = (o) => '<div class="oh-op' + (o.st === 'done' ? ' is-done' : '') + '"><button type="button" class="oh-circ" data-opdone="' + o.id + '" aria-pressed="' + (o.st === 'done') + '" aria-label="' + (o.st === 'done' ? 'Reopen ' : 'Complete ') + esc(o.title) + '">' + ic('check') + '</button><i class="oh-pri is-' + o.pri + '"></i><b>' + esc(o.title) + '</b><span class="oh-due' + (o.late && o.st !== 'done' ? ' is-late' : '') + '">' + (o.late && o.st !== 'done' ? 'Overdue · ' : '') + o.due + '</span><span class="oh-chip is-' + CATS[o.cat][1] + '">' + CATS[o.cat][0] + '</span><select class="oh-sel" data-opst="' + o.id + '" aria-label="Status of ' + esc(o.title) + '">' + OPSTAT.map((s) => '<option value="' + s[0] + '"' + (s[0] === o.st ? ' selected' : '') + '>' + s[1] + '</option>').join('') + '</select>' + who(o.who) + '</div>';
      body = '<div class="oh-chead"><p class="oh-lead">' + open.length + ' open items</p><button type="button" class="oh-solid" data-opadd>' + ic('plus') + 'Add item</button></div>' +
        '<p class="oh-stats"><span class="is-grey">Not started<b>' + cnt('todo') + '</b></span><span class="is-amber">In progress<b>' + cnt('doing') + '</b></span><span class="is-violet">In review<b>' + cnt('review') + '</b></span><span class="is-green">Completed<b>' + cnt('done') + '</b></span><span class="is-red">Overdue<b>' + late + '</b></span></p>' +
        '<div class="oh-tools"><select class="oh-sel is-lg" data-opcat aria-label="Category"><option value="">Category</option>' + Object.keys(CATS).map((k) => '<option value="' + k + '"' + (S.opcat === k ? ' selected' : '') + '>' + CATS[k][0] + '</option>').join('') + '</select><select class="oh-sel is-lg" data-opstat aria-label="Status"><option value="">Status</option>' + OPSTAT.slice(0, 3).map((s) => '<option value="' + s[0] + '"' + (S.opstat === s[0] ? ' selected' : '') + '>' + s[1] + '</option>').join('') + '</select></div>' +
        (S.opadd ? '<form class="oh-opadd" data-opform><input type="text" name="title" maxlength="70" placeholder="What needs doing?" aria-label="New item" autocomplete="off"><button type="submit" class="oh-solid">Add</button><button type="button" class="oh-ghost" data-opadd>Cancel</button></form>' : '') +
        '<div class="oh-ops">' + (list.length ? list.map(rowO).join('') : '<p class="oh-quiet">Nothing matches those filters.</p>') + '</div><button type="button" class="oh-fold" data-opfold aria-expanded="' + S.opdone + '">' + ic(S.opdone ? 'down' : 'right') + 'Done (' + done.length + ')</button>' + (S.opdone ? '<div class="oh-ops">' + done.map(rowO).join('') + '</div>' : '');
    } else {
      body = '<div class="oh-tools"><select class="oh-sel is-lg" data-tpri aria-label="Priority"><option value="">Priority</option>' + [['high', 'High'], ['med', 'Medium'], ['low', 'Low']].map((p) => '<option value="' + p[0] + '"' + (S.tpri === p[0] ? ' selected' : '') + '>' + p[1] + '</option>').join('') + '</select><span class="oh-view">Viewing as <b>' + ME + '</b></span></div><div class="oh-board">' +
        COLS.map((c) => { const list = TICKETS.filter((t) => t.col === c[0] && (!S.tpri || t.pri === S.tpri)); return '<section class="oh-col"><h4 class="is-' + c[2] + '"><i></i>' + c[1] + '<b>' + list.length + '</b></h4>' + (list.length ? list.map((t) => '<div class="oh-tkt"><p><span>#' + t.no + '</span><i class="oh-chip is-indigo">' + TSRC[t.src] + '</i><i class="oh-pchip is-' + t.pri + '">' + ({ high: 'High', med: 'Medium', low: 'Low' })[t.pri] + '</i></p><b>' + esc(t.title) + '</b><p><i class="oh-chip is-' + TCAT[t.cat][1] + '">' + TCAT[t.cat][0] + '</i>' + (t.due ? '<span class="oh-tdue">' + ic('cal') + t.due + '</span>' : '') + who(t.who) + '</p><select class="oh-sel is-move" data-move="' + t.id + '" aria-label="Move ' + esc(t.title) + '">' + COLS.map((x) => '<option value="' + x[0] + '"' + (x[0] === t.col ? ' selected' : '') + '>' + (x[0] === t.col ? x[1] : 'Move to ' + x[1]) + '</option>').join('') + '</select></div>').join('') : '<p class="oh-drop">Nothing here</p>') + '</section>'; }).join('') + '</div>';
    }
    return sub + body;
  }
  function clientOver() {
    if (!S.client) return '';
    const i = CLIENTS.findIndex((c) => c.id === S.client), c = CLIENTS[i], ppl = peopleOf(c), wk = c.wk, cur = wk[7], prev = wk[6];
    const d = (a, b) => '<em class="is-' + (a >= b ? 'up' : 'down') + '">' + (a >= b ? '▲' : '▼') + ' from ' + b.toLocaleString() + ' the 7 days before</em>';
    const kc = kinds(cur), kp = kinds(prev), quiet = !cur;
    let body;
    if (S.ctab === 'people') body = '<div class="oh-ptable"><div class="oh-pth"><span>Contact</span><span>Calls</span><span>Emails</span><span>Meetings</span><span>Notes</span><span>Total</span><span>Last contact</span></div>' + ppl.map((p, j) => '<div class="oh-ptr"><span><b>' + p.name + '</b>' + (j === 0 && p.total ? '<i class="oh-chip is-green">Main contact</i>' : '') + '<em>' + p.role + '</em></span><span>' + p.calls + '</span><span>' + p.emails + '</span><span>' + p.meet + '</span><span>' + p.notes + '</span><span><b>' + p.total.toLocaleString() + '</b></span><span>' + p.last + '</span></div>').join('') + '<div class="oh-ptr is-total"><span><b>All contacts</b></span>' + ['calls', 'emails', 'meet', 'notes', 'total'].map((k) => '<span><b>' + ppl.reduce((a, p) => a + p[k], 0).toLocaleString() + '</b></span>').join('') + '<span></span></div></div><p class="oh-foot">Last contact is the latest call, email, meeting or note inside the range.</p>';
    else if (S.ctab === 'activity') body = '<ul class="oh-act">' + (quiet ? [[c.last, 'Email sent to ' + ppl[0].name + '. No reply yet.'], ['Dec 22', 'Voicemail left for ' + ppl[0].name], ['Dec 15', 'Check-in call moved at their request'], ['Dec 8', 'Monthly update sent']] : [[c.last, 'Call with ' + ppl[0].name], [c.last, 'Note added after the call'], ['Yesterday', 'Email from ' + (ppl[1] || ppl[0]).name], ['Jan 8', 'Monthly update sent'], ['Jan 6', 'Check-in meeting held'], ['Jan 4', WORK[c.id][0][0] + ': ' + WORK[c.id][0][1].charAt(0).toLowerCase() + WORK[c.id][0][1].slice(1)]]).map((a) => '<li><span>' + a[0] + '</span>' + a[1] + '</li>').join('') + '</ul>';
    else body = '<p class="oh-foot">Showing the last 7 days, compared with the 7 days before.</p><p class="oh-h5">Activity, last 8 weeks<i class="oh-trc is-' + tone(c) + '">' + c.trend + '</i></p><p class="oh-foot">Always 8 weeks, so the trend stays in view whatever range is picked.</p><div class="oh-chart is-' + tone(c) + '">' + spark(c, true) + '<ol>' + wk.map((v, j) => '<li><b>' + v.toLocaleString() + '</b>' + (j === 7 ? 'This week' : j === 6 ? 'Last week' : (7 - j) + ' wk ago') + '</li>').join('') + '</ol></div>' +
      '<div class="oh-two"><div><p class="oh-h5">Last 7 days</p><div class="oh-kv">' + [['Interactions', [cur, prev]], ['Contacts in touch', [c.people[0], Math.min(c.people[1], c.people[0] + (tone(c) === 'down' ? 2 : 0))], ' of ' + c.people[1]], ['Calls', [kc.calls, kp.calls]], ['Emails', [kc.emails, kp.emails]], ['Meetings', [kc.meet, kp.meet]], ['Notes', [kc.notes, kp.notes]]].map((x) => '<p><span>' + x[0] + '</span><span><b>' + x[1][0].toLocaleString() + (x[2] || '') + '</b>' + d(x[1][0], x[1][1]) + '</span></p>').join('') + '</div></div>' +
      '<div><p class="oh-h5">Open work</p><p class="oh-foot">What is in progress for this client right now.</p><div class="oh-kv is-pages">' + WORK[c.id].map((w) => '<p><span>' + w[0] + '</span><span><i class="oh-chip is-' + w[2] + '">' + w[1] + '</i></span></p>').join('') + '</div></div></div>';
    return '<div class="oh-scrim" data-close></div><div class="oh-modal" role="dialog" aria-modal="true" aria-label="' + esc(c.name) + '"><header class="oh-mh"><p class="oh-pager"><button type="button" data-client="' + CLIENTS[(i + CLIENTS.length - 1) % CLIENTS.length].id + '" aria-label="Previous client">' + ic('left') + '</button>' + (i + 1) + ' of ' + CLIENTS.length + '<button type="button" data-client="' + CLIENTS[(i + 1) % CLIENTS.length].id + '" aria-label="Next client">' + ic('right') + '</button><button type="button" class="oh-x" data-close aria-label="Close">' + ic('x') + '</button></p><h4>' + c.name + '<i class="oh-st is-pill is-' + c.status + '">' + STATUS[c.status] + '</i></h4><p class="oh-foot">' + c.plan + ' · Client since ' + c.since + ' (' + c.tenure + ') · ' + c.people[1] + ' contacts</p><p class="oh-sum">' + cur.toLocaleString() + ' interactions this week, ' + prev.toLocaleString() + ' last week.</p></header>' +
      '<div class="oh-mtabs" role="group" aria-label="Client sections">' + [['overview', 'Overview'], ['people', 'Contacts'], ['activity', 'Activity']].map((t) => '<button type="button" data-ctab="' + t[0] + '" aria-pressed="' + (S.ctab === t[0]) + '">' + t[1] + '</button>').join('') + '<span>Last 7 days</span></div><div class="oh-mbody">' + body + '</div></div>';
  }

  /* ---------- content ---------- */
  const sst = (k) => SSTAT.find((s) => s[0] === k);
  function social() {
    if (!S.space) return '<div class="oh-chead"><h3 class="is-sm">Channels</h3><span class="oh-view">Viewing as <b>' + ME + '</b></span></div><div class="oh-cards">' + SPACES.map((s) => '<button type="button" class="oh-space" data-space="' + s.id + '"><b><i class="oh-dot is-' + s.dot + '"></i>' + s.name + '</b><span class="oh-chip is-' + (s.state === 'Active' ? 'green' : 'amber') + '">' + s.state + '</span><em>' + s.members + ' member' + (s.members === 1 ? '' : 's') + '</em></button>').join('') + '</div>';
    const s = SPACES.find((x) => x.id === S.space);
    return '<div class="oh-chead"><p class="oh-crumb"><button type="button" data-space="">Channels</button> / <b>' + s.name + '</b></p><span class="oh-view">Viewing as <b>' + ME + '</b></span></div>' +
      '<div class="oh-tools is-social">' + [['folder', 'Brand assets'], ['folder', 'Final files'], ['book', 'Style guide']].map((b) => '<button type="button" class="oh-ghost is-sq" data-say="Sample data: in a live hub this opens the shared ' + (b[0] === 'book' ? 'style guide' : 'folder') + '.">' + ic(b[0]) + b[1] + '</button>').join('') + '<button type="button" class="oh-solid" data-newmonth>' + ic('plus') + 'New month</button><span class="oh-view">' + ic('globe') + 'Eastern (ET)</span></div>' +
      '<div class="oh-sfilter" role="group" aria-label="Status"><span>Status</span><button type="button" data-sfilter="" aria-pressed="' + (!S.sfilter) + '">All</button>' + SSTAT.map((x) => '<button type="button" class="is-' + x[2] + '" data-sfilter="' + x[0] + '" aria-pressed="' + (S.sfilter === x[0]) + '"><i></i>' + x[1] + '</button>').join('') + '</div>' +
      '<div class="oh-stable"><div class="oh-sth"><span>Title</span><span>Status</span><span>Type</span><span>Where</span><span>Owner</span><span>Publish by</span></div>' +
      s.months.map((m, mi) => { const rows = m.rows.filter((r) => !S.sfilter || r.st === S.sfilter), posted = m.rows.filter((r) => r.st === 'posted').length; return '<div class="oh-sgroup"><p>' + ic('down') + '<b>' + m.m + '</b><i>' + m.rows.length + '</i><span>' + posted + '/' + m.rows.length + ' Published</span></p>' + rows.map((r) => '<div class="oh-str"><span class="oh-stitle">' + esc(r.title) + '</span><span><select class="oh-schip is-' + sst(r.st)[2] + '" data-vst="' + r.id + '" aria-label="Status of ' + esc(r.title) + '">' + SSTAT.map((x) => '<option value="' + x[0] + '"' + (x[0] === r.st ? ' selected' : '') + '>' + x[1] + '</option>').join('') + '</select></span><span><i class="oh-chip is-indigo">' + r.type + '</i></span><span class="oh-plats">' + r.plat.map((p) => '<i class="is-' + PLAT[p][0] + '" title="' + PLAT[p][1] + '">' + p + '</i>').join('') + '</span><span><select class="oh-sel" data-ved="' + r.id + '" aria-label="Owner of ' + esc(r.title) + '">' + EDITORS.map((e) => '<option' + (e === r.ed ? ' selected' : '') + '>' + e + '</option>').join('') + '</select></span><span class="oh-by">' + r.by + '</span></div>').join('') + (m.rows.length && !rows.length ? '<p class="oh-quiet">Nothing with that status this month.</p>' : '') + '<button type="button" class="oh-add" data-addvid="' + mi + '">+ Add item</button></div>'; }).join('') + '</div>';
  }

  /* ---------- team meeting: the workflow only, no financial figures ---------- */
  const STEPS = ['Brain dump', 'Carry-over', 'Clients', 'Marketing', 'Operations', 'Requests', 'Decisions', 'Summary'], LASTSTEP = STEPS.length - 1;
  const PAST = [['November 2026', 'Tue, Dec 1, 2026', '2:43 PM to 3:26 PM', '43m 04s', 3, 7], ['October 2026', 'Mon, Nov 2, 2026', '10:02 AM to 11:14 AM', '1h 12m', 5, 6], ['September 2026', 'Thu, Oct 1, 2026', '2:08 PM to 3:56 PM', '1h 48m', 2, 4]].map((p) => ({ m: p[0], held: p[1], time: p[2], dur: p[3], dec: p[4], act: p[5], by: ME }));
  const M = {
    dump: [['Do we need a second person on client calls?', ''], ['New hires need clearer notes on each account', ''], ['Idea: a thank-you gift for referrals', ''], ['Plan the spring promotion', ''], ['Review the tools we no longer use', '']],
    carry: [['Publish the customer story', false], ['Renew the business insurance', false]],
    /* client, what we do for them, group, pulse, note */
    clients: [['Brightwell Dental', 'Service plan', 'Ongoing service', '', 'Asked about adding a second location'], ['Bluewater Group', 'Service plan', 'Ongoing service', '', ''], ['Northgate Partners', 'Service plan', 'Ongoing service', '', 'Most active client this month'], ['Ironbridge Logistics', 'Service plan', 'Ongoing service', 'decide', 'Activity dropped. Book a check-in call?'], ['Cedar & Co.', 'First project', 'Projects', '', 'Kickoff went well'], ['Harborline Builders', 'Project on hold', 'Projects', 'decide', 'No reply for two weeks'], ['Oakmont Realty', 'Annual review', 'Projects', 'decide', 'Waiting on their documents to finish'], ['Ridgeway Supply', 'Proposal sent', 'Projects', '', '']],
    decisions: [['Send Brightwell a plan for their second location', false], ['Hire a part-time coordinator', false], ['Call Harborline before the end of the week', false]],
    mkt: [[['New leads', 6], ['Referrals', 2], ['Posts published', 9], ['Emails sent', 2], ['Reviews received', 3]], [['Calls', 22], ['Meetings booked', 7], ['Proposals out', 4], ['New clients', 2], ['Lost clients', 0]]],
    secs: STEPS.map(() => 0)
  };
  const fmt = (n) => { const m = Math.floor(n / 60), s = n % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; };
  const clock = () => fmt(S.secs);
  const span = (n) => n < 60 ? n + 's' : Math.floor(n / 60) + 'm ' + (n % 60 < 10 ? '0' : '') + (n % 60) + 's';
  const mkt = () => '<section class="oh-card"><h4>Marketing & sales</h4><div class="oh-cols2">' + M.mkt.map((col, i) => '<div class="oh-rows is-tight"><p class="oh-k">' + (i ? 'Sales' : 'Marketing') + '</p>' + col.map((r, j) => '<p><span>' + r[0] + '</span><span class="oh-count"><button type="button" data-mkt="' + i + ':' + j + ':-1" aria-label="One fewer ' + r[0] + '"' + (r[1] ? '' : ' disabled') + '>−</button><b>' + r[1] + '</b><button type="button" data-mkt="' + i + ':' + j + ':1" aria-label="One more ' + r[0] + '">+</button></span></p>').join('') + '</div>').join('') + '</div></section>';
  const mktRead = () => '<section class="oh-card"><h4>Marketing & sales</h4><div class="oh-cols2">' + M.mkt.map((col, i) => '<div class="oh-rows is-tight"><p class="oh-k">' + (i ? 'Sales' : 'Marketing') + '</p>' + col.map((r) => '<p><span>' + r[0] + '</span><b>' + r[1] + '</b></p>').join('') + '</div>').join('') + '</div></section>';
  const opsdev = () => '<section class="oh-card"><h4>Operations & requests</h4><div class="oh-cols2"><div class="oh-rows is-tight"><p><span>Open to-dos</span><b>' + OPS.filter((o) => o.st !== 'done').length + '</b></p><p><span>Open requests</span><b>' + TICKETS.filter((t) => t.col !== 'done').length + '</b></p></div><div class="oh-rows is-tight"><p><span>Overdue items</span><b>' + OPS.filter((o) => o.late && o.st !== 'done').length + '</b></p><p><span>Finished this month</span><b>' + TICKETS.filter((t) => t.col === 'done').length + '</b></p></div></div></section>';
  function stepBody(k) {
    if (k === 0) return '<section class="oh-card"><h4>Brain dump</h4><p class="oh-foot">Everything on your mind, one at a time. Mark each one as you talk it through.</p><div class="oh-dump">' + M.dump.map((d, i) => '<div class="' + (d[1] ? 'is-set' : '') + '"><b>' + esc(d[0]) + '</b><span>' + [['done', 'Done'], ['action', 'Make it an action'], ['carry', 'Carry over']].map((b) => '<button type="button" data-dump="' + i + ':' + b[0] + '" aria-pressed="' + (d[1] === b[0]) + '">' + b[1] + '</button>').join('') + '</span></div>').join('') + '</div><form class="oh-opadd" data-dumpform><input type="text" name="t" maxlength="70" placeholder="Add something else on your mind" aria-label="Add to the brain dump" autocomplete="off"><button type="submit" class="oh-ghost">Add</button></form></section>';
    if (k === 1) return '<section class="oh-card"><h4>Carry-over</h4><p class="oh-foot">What last month’s meeting left open. Tick what got done.</p><div class="oh-ops">' + M.carry.map((c, i) => '<div class="oh-op' + (c[1] ? ' is-done' : '') + '"><button type="button" class="oh-circ" data-carry="' + i + '" aria-pressed="' + c[1] + '" aria-label="' + esc(c[0]) + '">' + ic('check') + '</button><b>' + c[0] + '</b><span class="oh-due">From November</span></div>').join('') + '</div></section>';
    if (k === 2) return ['Ongoing service', 'Projects'].map((ln) => { const rows = M.clients.filter((r) => r[2] === ln); return '<section class="oh-card"><h4>' + ln + '<i>' + rows.length + ' clients</i></h4><p class="oh-foot">Go down the list. Flag anyone who needs a decision today.</p><div class="oh-ctable"><div class="oh-cth"><span>Client</span><span>Pulse</span><span>Note</span></div>' + rows.map((r) => '<div class="oh-ctr"><span><i class="oh-dot is-' + (r[3] ? 'red' : 'green') + '"></i><b>' + r[0] + '</b><em>' + r[1] + '</em></span><span><select class="oh-sel' + (r[3] ? ' is-warn' : '') + '" data-pulse="' + M.clients.indexOf(r) + '" aria-label="Pulse for ' + esc(r[0]) + '"><option value="">No flag</option><option value="decide"' + (r[3] ? ' selected' : '') + '>Needs decision</option></select></span><span class="oh-cnote">' + (r[4] || '–') + '</span></div>').join('') + '</div></section>'; }).join('');
    if (k === 3) return mkt();
    if (k === 4) return opsdev() + '<section class="oh-card"><h4>Overdue</h4><div class="oh-ops">' + (OPS.filter((o) => o.late && o.st !== 'done').map((o) => '<div class="oh-op"><i class="oh-pri is-' + o.pri + '"></i><b>' + o.title + '</b><span class="oh-due is-late">Overdue · ' + o.due + '</span>' + who(o.who) + '</div>').join('') || '<p class="oh-quiet">Nothing overdue.</p>') + '</div></section>';
    if (k === 5) return '<section class="oh-card"><h4>Finished this month</h4><div class="oh-ops">' + TICKETS.filter((t) => t.col === 'done').map((t) => '<div class="oh-op"><i class="oh-chip is-' + TCAT[t.cat][1] + '">' + TCAT[t.cat][0] + '</i><b>' + t.title + '</b>' + who(t.who) + '</div>').join('') + '</div></section><section class="oh-card"><h4>Waiting on review</h4><div class="oh-ops">' + (TICKETS.filter((t) => t.col === 'review').map((t) => '<div class="oh-op"><i class="oh-chip is-' + TCAT[t.cat][1] + '">' + TCAT[t.cat][0] + '</i><b>' + t.title + '</b>' + who(t.who) + '</div>').join('') || '<p class="oh-quiet">Nothing in review.</p>') + '</div></section>';
    if (k === 6) return '<section class="oh-card"><h4>Decisions</h4><p class="oh-foot">What you agreed on. Put the ones that need doing on the calendar.</p><div class="oh-dump">' + M.decisions.map((d, i) => '<div class="' + (d[1] ? 'is-set' : '') + '"><b>' + esc(d[0]) + '</b><span><button type="button" data-dec="' + i + '" aria-pressed="' + d[1] + '">' + (d[1] ? 'On the calendar' : 'Add to calendar') + '</button></span></div>').join('') + '</div><form class="oh-opadd" data-decform><input type="text" name="t" maxlength="70" placeholder="Add a decision" aria-label="Add a decision" autocomplete="off"><button type="submit" class="oh-ghost">Add</button></form></section>';
    const g = (st) => M.dump.filter((d) => d[1] === st), flagged = M.clients.filter((r) => r[3]);
    return '<section class="oh-card"><h4>Brain dump<i>' + M.dump.filter((d) => d[1]).length + ' of ' + M.dump.length + ' covered</i></h4><div class="oh-cols4">' + [['done', 'Done'], ['action', 'Actions'], ['carry', 'Carried over'], ['', 'Not covered']].map((c) => '<div><p class="oh-k">' + c[1] + ' · ' + g(c[0]).length + '</p>' + (g(c[0]).map((d) => '<p>' + esc(d[0]) + '</p>').join('') || '<p class="oh-dimp">–</p>') + '</div>').join('') + '</div></section>' +
      '<div class="oh-two"><section class="oh-card"><h4>Client pulse<i>' + flagged.length + ' flagged</i></h4><div class="oh-rows">' + (flagged.map((r) => '<p><span><i class="oh-dot is-red"></i>' + r[0] + '</span><em>Needs decision</em></p>').join('') || '<p class="oh-dimp">No clients flagged.</p>') + '</div></section><section class="oh-card"><h4>Decisions<i>' + M.decisions.filter((d) => d[1]).length + ' on the calendar</i></h4><div class="oh-rows">' + M.decisions.map((d) => '<p><span>' + esc(d[0]) + '</span><em>' + (d[1] ? 'On the calendar' : 'Noted') + '</em></p>').join('') + '</div></section></div>' +
      '<div class="oh-two">' + mktRead() + opsdev() + '</div>' +
      '<section class="oh-card"><h4>Meeting<i>' + span(S.secs) + ' so far</i></h4><p class="oh-k">Time per step</p><div class="oh-times">' + STEPS.map((st, i) => '<p><span>' + st + '</span><b>' + span(M.secs[i]) + '</b></p>').join('') + '</div></section>';
  }
  function meeting() {
    if (!S.meet) return '<section class="oh-card oh-mhead"><div><h3>Team Meeting</h3><p>A guided monthly review of the month just finished: clients, marketing, operations, requests and decisions.</p></div><div><span>Month to review</span><b class="oh-monthbox">December 2026' + ic('cal') + '</b><button type="button" class="oh-solid" data-meet="live"' + (PAST[0].m === 'December 2026' ? ' disabled' : '') + '>Open meeting</button></div></section>' +
      '<section class="oh-card"><div class="oh-mtable"><div class="oh-mth"><span>Reviewing</span><span>Held (ET)</span><span>Duration</span><span>Status</span><span>Decisions</span><span>Actions</span><span>Wrapped by</span><span></span></div>' + PAST.map((p) => '<div class="oh-mtr"><span><b>' + p.m + '</b></span><span>' + p.held + '<em>' + p.time + '</em></span><span>' + p.dur + '</span><span class="oh-done">Completed</span><span>' + p.dec + '</span><span>' + p.act + '</span><span>' + p.by + '</span><span>' + (p.live ? '<button type="button" class="oh-link" data-meet="view">View</button>' : '') + '</span></div>').join('') + '</div></section>';
    const view = S.meet === 'view', k = view ? LASTSTEP : S.step;
    return '<div class="oh-chead"><div><h3 class="is-sm">December 2026 review</h3><p>Step ' + (k + 1) + ' · ' + STEPS[k] + ' · ' + (view ? 'Completed' : 'Mon, Jan 18, 2027') + '</p></div>' + (view ? '<button type="button" class="oh-ghost" data-meet="">Back to meetings</button>' : '<button type="button" class="oh-timer" data-pause aria-pressed="' + S.paused + '" aria-label="' + (S.paused ? 'Resume the timer' : 'Pause the timer') + '">' + ic(S.paused ? 'play' : 'pause') + '<span data-clock>' + clock() + '</span></button>') + '</div>' +
      '<ol class="oh-steps">' + STEPS.map((s, i) => '<li><button type="button" data-step="' + i + '"' + (view ? ' disabled' : '') + ' class="' + (i < k || view ? 'is-done' : '') + '"' + (i === k ? ' aria-current="step"' : '') + '><i>' + ((i < k || (view && i !== k)) ? ic('check') : (i + 1)) + '</i>' + s + '</button></li>').join('') + '</ol>' +
      '<div class="oh-stepbody">' + stepBody(k) + '</div>' + (view ? '' : '<div class="oh-stepnav"><button type="button" class="oh-ghost" data-nav="-1"' + (k === 0 ? ' disabled' : '') + '>Back</button><button type="button" class="oh-solid" data-nav="1">' + (k === LASTSTEP ? 'Save and finish' : 'Next') + '</button></div>');
  }

  /* ---------- drawing and events ---------- */
  let toastT, lastScreen = '';
  function toast(msg) { let t = win.querySelector('.sw-toast'); if (!t) { t = document.createElement('p'); t.className = 'sw-toast'; t.setAttribute('role', 'status'); win.appendChild(t); } t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2800); }
  function draw(keep) {
    const key = S.screen + '|' + S.cc + '|' + (S.space || '') + '|' + (S.meet || '') + '|' + S.step, main = root.querySelector('[data-main]'), y = main && lastScreen === key ? main.scrollTop : 0;
    const body = S.screen === 'calendar' ? calendar() : S.screen === 'control' ? control() : S.screen === 'social' ? social() : meeting();
    root.innerHTML = shell(body, S.screen === 'calendar' ? calOver() : S.screen === 'control' ? clientOver() : '');
    lastScreen = key;
    const m2 = root.querySelector('[data-main]'); if (m2) m2.scrollTop = y;
    tryEl.textContent = NAV.find((n) => n[0] === S.screen)[2]; syncGuide();
    if (keep) { const f = root.querySelector(keep); if (f) f.focus({ preventScroll: true }); }
  }
  const allTasks = () => WEEKS.reduce((a, w) => a.concat(w.tasks), []);
  /* the meeting timer only runs while the meeting is open and on screen */
  let seen = false;
  if ('IntersectionObserver' in window) new IntersectionObserver((e) => { seen = e[0].isIntersecting; }).observe(win); else seen = true;
  setInterval(() => { if (S.screen !== 'meeting' || S.meet !== 'live' || S.paused || !seen || document.hidden) return; S.secs++; M.secs[S.step]++; const c = root.querySelector('[data-clock]'); if (c) c.textContent = clock(); }, 1000);
  function closeOver() { const t = S.task, c = S.client; S.task = null; S.adding = false; S.edit = null; S.client = null; draw(t ? '[data-task="' + t + '"]' : c ? '[data-client="' + c + '"]' : '[data-adding]'); }
  root.addEventListener('click', (e) => {
    const t = e.target.closest('button,[data-close]'); if (!t || !root.contains(t)) return;
    const d = t.dataset;
    if (d.go) { S.screen = d.go; S.task = null; S.adding = false; S.edit = null; S.client = null; draw('[data-go="' + d.go + '"]'); }
    else if ('close' in d) closeOver();
    else if (d.week) { S.week = d.week === '0' ? 0 : Math.max(0, Math.min(WEEKS.length - 1, S.week + (+d.week))); draw('[data-week="' + d.week + '"]:not([disabled])'); }
    else if (d.tick) { const x = allTasks().find((k) => k.id === d.tick); x.done = !x.done; const was = S.task; S.task = null; draw(was ? '[data-task="' + d.tick + '"]' : '[data-tick="' + d.tick + '"]'); }
    else if (d.task) { S.task = d.task; startEdit(findTask(d.task)); draw('.oh-form [name="title"]'); }
    else if ('adding' in d) { S.adding = true; startEdit(null); draw('.oh-form [name="title"]'); }
    else if ('pick' in d) { S.edit.pick = !S.edit.pick; draw('[data-pick]'); }
    else if (d.pd) { S.edit.d = +d.pd; draw('[data-pd="' + d.pd + '"]'); }
    else if ('deltask' in d) { WEEKS.forEach((w) => { const i = w.tasks.findIndex((k) => k.id === S.task); if (i >= 0) w.tasks.splice(i, 1); }); S.task = null; S.edit = null; toast('Task deleted.'); draw('[data-adding]'); }
    else if (d.cc) { S.cc = d.cc; draw('[data-cc="' + d.cc + '"]'); }
    else if (d.filter) { S.filter = d.filter; draw('[data-filter="' + d.filter + '"]'); }
    else if (d.client) { const was = S.client; S.client = d.client; if (!was) S.ctab = 'overview'; draw(was ? '.oh-pager button' : '.oh-x'); }
    else if (d.ctab) { S.ctab = d.ctab; draw('[data-ctab="' + d.ctab + '"]'); }
    else if (d.opdone) { const o = OPS.find((x) => x.id === d.opdone); o.st = o.st === 'done' ? 'todo' : 'done'; toast(o.st === 'done' ? 'Marked as completed.' : 'Reopened.'); draw('[data-opfold]'); }
    else if ('opadd' in d) { S.opadd = !S.opadd; draw(S.opadd ? '.oh-opadd input' : '[data-opadd]'); }
    else if ('opfold' in d) { S.opdone = !S.opdone; draw('[data-opfold]'); }
    else if ('space' in d) { S.space = d.space || null; S.sfilter = ''; draw(d.space ? '.oh-crumb button' : '.oh-space'); }
    else if ('sfilter' in d) { S.sfilter = d.sfilter; draw('[data-sfilter="' + d.sfilter + '"]'); }
    else if (d.say) toast(d.say);
    else if ('newmonth' in d) { const s = SPACES.find((x) => x.id === S.space); if (s.months.length < 2) { s.months.push({ m: 'February 2027', rows: [] }); toast('February 2027 added.'); } else toast('February is already there.'); draw('[data-newmonth]'); }
    else if (d.addvid) { const s = SPACES.find((x) => x.id === S.space), m = s.months[+d.addvid]; m.rows.push(v('New item ' + (m.rows.length + 1), 'idea', 'Post', ['IG'], 'Unassigned', 'Not set')); S.sfilter = ''; draw('[data-addvid="' + d.addvid + '"]'); }
    else if ('meet' in d) { S.meet = d.meet || null; if (d.meet === 'live') { S.step = 0; S.secs = 0; S.paused = false; M.secs = STEPS.map(() => 0); } draw(d.meet ? '[data-nav="1"],[data-meet=""]' : '[data-meet]'); }
    else if (d.step) { S.step = +d.step; draw('[data-step="' + d.step + '"]'); }
    else if (d.nav) {
      if (+d.nav > 0 && S.step === LASTSTEP) { PAST.unshift({ m: 'December 2026', held: 'Mon, Jan 18, 2027', time: 'Just now', dur: span(S.secs), dec: M.decisions.length, act: M.dump.filter((x) => x[1] === 'action').length + M.decisions.filter((x) => x[1]).length, by: ME, live: true }); S.meet = null; toast('December review saved.'); draw('[data-meet="view"]'); }
      else { S.step += +d.nav; draw('[data-nav="' + d.nav + '"]:not([disabled])'); }
    }
    else if ('pause' in d) { S.paused = !S.paused; draw('[data-pause]'); }
    else if (d.dump) { const a = d.dump.split(':'), x = M.dump[+a[0]]; x[1] = x[1] === a[1] ? '' : a[1]; draw('[data-dump="' + d.dump + '"]'); }
    else if (d.carry) { const c = M.carry[+d.carry]; c[1] = !c[1]; draw('[data-carry="' + d.carry + '"]'); }
    else if (d.mkt) { const a = d.mkt.split(':'), r = M.mkt[+a[0]][+a[1]]; r[1] = Math.max(0, r[1] + (+a[2])); draw('[data-mkt="' + d.mkt + '"]:not([disabled]),[data-mkt="' + a[0] + ':' + a[1] + ':1"]'); }
    else if (d.dec) { const x = M.decisions[+d.dec]; x[1] = !x[1]; if (x[1]) { WEEKS[1].tasks.push(task(4, x[0], 'internal', '09:00 AM', 'From the December team meeting.')); toast('Added to Friday, Jan 22 on the calendar.'); } else { const i = WEEKS[1].tasks.findIndex((k) => k.title === x[0]); if (i >= 0) WEEKS[1].tasks.splice(i, 1); } draw('[data-dec="' + d.dec + '"]'); }
  });
  root.addEventListener('change', (e) => {
    const t = e.target, d = t.dataset;
    if (S.edit && t.form && 'taskform' in t.form.dataset) { if (t.name) S.edit[t.name] = t.type === 'checkbox' ? t.checked : t.value; if (t.name === 'time') { draw('.oh-form [name="time"]'); } return; }
    if ('opcat' in d) { S.opcat = t.value; draw('[data-opcat]'); }
    else if ('opstat' in d) { S.opstat = t.value; draw('[data-opstat]'); }
    else if (d.opst) { OPS.find((x) => x.id === d.opst).st = t.value; draw('[data-opst="' + d.opst + '"],[data-opfold]'); }
    else if ('tpri' in d) { S.tpri = t.value; draw('[data-tpri]'); }
    else if (d.move) { const k = TICKETS.find((x) => x.id === d.move); k.col = t.value; toast('#' + k.no + ' moved to ' + COLS.find((c) => c[0] === k.col)[1] + '.'); draw('[data-move="' + d.move + '"]'); }
    else if (d.vst) { SPACES.forEach((s) => s.months.forEach((m) => m.rows.forEach((r) => { if (r.id === d.vst) r.st = t.value; }))); draw('[data-vst="' + d.vst + '"]'); }
    else if (d.ved) { SPACES.forEach((s) => s.months.forEach((m) => m.rows.forEach((r) => { if (r.id === d.ved) r.ed = t.value; }))); }
    else if (d.pulse) { M.clients[+d.pulse][3] = t.value; draw('[data-pulse="' + d.pulse + '"]'); }
  });
  root.addEventListener('input', (e) => { const t = e.target; if (!S.edit || !t.form || !('taskform' in t.form.dataset) || !t.name) return; S.edit[t.name] = t.type === 'checkbox' ? t.checked : t.value; });
  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target, d = f.dataset, inp = f.querySelector('input[type="text"]'), val = (inp.value || '').trim();
    if (!val) { inp.focus(); return; }
    if ('taskform' in d) {
      const x = S.edit, w = WEEKS[S.week];
      if (S.adding) { const t = task(x.d, val, x.type, x.time, x.notes.trim(), x.repeat); t.done = x.done; w.tasks.push(t); S.adding = false; S.edit = null; toast('Task added.'); draw('[data-adding]'); }
      else { const t = findTask(S.task), moved = t.d !== x.d; t.title = val; t.notes = x.notes.trim(); t.type = x.type; t.time = x.time; t.repeat = x.repeat; t.done = x.done; t.d = x.d; S.task = null; S.edit = null; toast(moved ? 'Moved to ' + DAYNAME[t.d] + ', Jan ' + (w.first + t.d) + '.' : 'Task saved.'); draw('[data-task="' + t.id + '"]'); }
    }
    else if ('opform' in d) { OPS.unshift(op(val, 'admin', 'Jan 29', 0, 'med', 'A')); S.opadd = false; S.opcat = ''; S.opstat = ''; draw('[data-opadd]'); }
    else if ('dumpform' in d) { M.dump.push([val, '']); draw('.oh-opadd input'); }
    else if ('decform' in d) { M.decisions.push([val, false]); draw('.oh-opadd input'); }
  });
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (S.task || S.adding || S.client)) closeOver(); });
  /* ---------- calendar: move a task to another day, by dragging or from its card ---------- */
  function moveTask(id, day) {
    const w = WEEKS[S.week], t = w.tasks.find((k) => k.id === id);
    if (!t || t.d === day || !(day >= 0 && day < 7)) return false;
    t.d = day; toast('Moved to ' + DAYNAME[day] + ', Jan ' + (w.first + day) + '.'); return true;
  }
  /* a mouse drags straight away; a finger holds for a moment first, so swiping still scrolls */
  let drag = null, swallow = false;
  function dragStart() {
    const d = drag, r = d.card.getBoundingClientRect();
    d.on = true; clearTimeout(d.timer); unhint();
    d.offx = d.x0 - r.left; d.offy = d.y0 - r.top;
    d.ghost = d.card.cloneNode(true); d.ghost.classList.add('is-ghost'); d.ghost.setAttribute('aria-hidden', 'true'); d.ghost.style.width = r.width + 'px';
    d.ghost.querySelectorAll('button').forEach((b) => { b.tabIndex = -1; });
    root.appendChild(d.ghost); d.card.classList.add('is-lifted'); root.classList.add('is-dragging');
    const step = () => { if (!drag || !drag.on) return; const m = root.querySelector('[data-main]'), mr = m.getBoundingClientRect(), y = drag.y, by = y < mr.top + 56 ? -9 : y > mr.bottom - 56 ? 9 : 0; if (by) { m.scrollTop += by; dragMove(drag.x, drag.y); } drag.raf = requestAnimationFrame(step); };
    d.raf = requestAnimationFrame(step);
    dragMove(d.x, d.y);
  }
  function dragMove(x, y) {
    const d = drag, rr = root.getBoundingClientRect(); d.x = x; d.y = y;
    d.ghost.style.transform = 'translate(' + Math.round(x - rr.left - d.offx) + 'px,' + Math.round(y - rr.top - d.offy) + 'px) rotate(1.5deg)';
    const el = document.elementFromPoint(x, y), day = el && el.closest('.oh-day'), over = day && root.contains(day) ? day : null;
    if (over !== d.over) { if (d.over) d.over.classList.remove('is-drop'); d.over = over; if (over) over.classList.add('is-drop'); }
  }
  function dragEnd(drop) {
    const d = drag; if (!d) return; drag = null; clearTimeout(d.timer); cancelAnimationFrame(d.raf);
    window.removeEventListener('pointermove', onDragMove); window.removeEventListener('pointerup', onDragUp); window.removeEventListener('pointercancel', onDragCancel);
    if (!d.on) return;
    d.ghost.remove(); d.card.classList.remove('is-lifted'); root.classList.remove('is-dragging'); if (d.over) d.over.classList.remove('is-drop');
    swallow = true; setTimeout(() => { swallow = false; }, 120);
    if (drop && d.over && moveTask(d.id, +d.over.dataset.dayi)) draw(null);
  }
  function onDragMove(e) {
    if (!drag || e.pointerId !== drag.pid) return;
    const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0, far = dx * dx + dy * dy;
    if (!drag.on) { if (drag.touch) { if (far > 100) dragEnd(false); return; } if (far < 36) return; drag.x = e.clientX; drag.y = e.clientY; dragStart(); }
    dragMove(e.clientX, e.clientY);
  }
  function onDragUp(e) { if (drag && e.pointerId === drag.pid) dragEnd(true); }
  function onDragCancel(e) { if (drag && e.pointerId === drag.pid) dragEnd(false); }
  root.addEventListener('pointerdown', (e) => {
    if (S.screen !== 'calendar' || drag || S.task || S.adding || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const card = e.target.closest('.oh-task[data-drag]'); if (!card || !root.contains(card)) return;
    drag = { id: card.dataset.drag, card: card, pid: e.pointerId, touch: e.pointerType !== 'mouse', x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, on: false, over: null };
    if (drag.touch) drag.timer = setTimeout(() => { if (drag && !drag.on) dragStart(); }, 320);
    window.addEventListener('pointermove', onDragMove); window.addEventListener('pointerup', onDragUp); window.addEventListener('pointercancel', onDragCancel);
  });
  /* once a task is in hand: the page must not scroll under a finger, and letting go must not count as a click */
  root.addEventListener('touchmove', (e) => { if (drag && drag.on && e.cancelable) e.preventDefault(); }, { passive: false });
  root.addEventListener('contextmenu', (e) => { if (drag) e.preventDefault(); });
  root.addEventListener('click', (e) => { if (swallow) { swallow = false; e.stopPropagation(); e.preventDefault(); } }, true);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drag && drag.on) dragEnd(false); });

  /* the jump buttons above the window */
  const guide = document.querySelector('[data-sw-guide="hub"]');
  const JUMP = { calendar: ['calendar'], clients: ['control', 'clients'], requests: ['control', 'tickets'], content: ['social'], meeting: ['meeting'] };
  function syncGuide() { if (!guide) return; const cur = S.screen === 'control' ? (S.cc === 'tickets' ? 'requests' : S.cc === 'clients' ? 'clients' : '') : S.screen === 'social' ? 'content' : S.screen; guide.querySelectorAll('[data-jump]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.jump === cur))); }
  if (guide) guide.addEventListener('click', (e) => {
    const b = e.target.closest('[data-jump]'); if (!b) return;
    const k = b.dataset.jump, j = JUMP[k]; unhint();
    S.task = null; S.adding = false; S.edit = null; S.client = null; S.screen = j[0]; if (j[1]) S.cc = j[1];
    if (k === 'content') S.space = null;
    draw(null);
  });

  /* the first time the window scrolls into view, the menu lights up once to show it can be clicked */
  let hinted = false;
  const unhint = () => root.classList.remove('is-hint');
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((e) => { if (hinted || !e[0].isIntersecting) return; hinted = true; io.disconnect(); root.classList.add('is-hint'); setTimeout(unhint, 3400); }, { threshold: 0.35 }); io.observe(win); }
  win.addEventListener('pointerdown', unhint); win.addEventListener('keydown', unhint);
  draw();
})();
