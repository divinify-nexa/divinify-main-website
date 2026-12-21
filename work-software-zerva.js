/* Software & dashboards page: a clickable replica of Zerva, the recruiting platform.
   The layout follows the real product screen by screen. Every person, message, number and date
   in this file is made up. Nothing here is loaded from, or sent to, any real system: it is a
   static demo that lives entirely in the page. No call, text or email is ever placed.
   Kept out on purpose: ratings, scores and anything that ranks or screens applicants. */
(function () {
  'use strict';
  const win = document.querySelector('[data-sw="zerva"]');
  if (!win) return;
  const root = win.querySelector('[data-sw-root]'), tryEl = win.querySelector('[data-sw-try]');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const I = {
    menu: 'M4 7h16 M4 12h16 M4 17h16',
    home: 'M4 11l8-7 8 7 M6 10v10h12V10',
    chat: 'M5 5h14v10H10l-4 4v-4H5z',
    bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
    doc: 'M7 3h7l4 4v14H7z M14 3v4h4',
    people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 19c.6-3 2.9-4.6 6-4.6s5.4 1.6 6 4.6 M16.5 10.5a2.5 2.5 0 1 0 0-5 M17.5 14.6c2 .4 3.2 1.8 3.6 4',
    person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M5 20c.8-3.6 3.4-5.4 7-5.4s6.2 1.8 7 5.4',
    trend: 'M4 18l5-6 4 3 7-9 M15 6h5v5',
    bars: 'M5 19V9 M12 19V5 M19 19v-7',
    cal: 'M5 6h14v14H5z M5 10h14 M9 4v4 M15 4v4',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4',
    phone: 'M6 4h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2z',
    mail: 'M4 6h16v12H4z M4 7l8 6 8-6',
    x: 'M6 6l12 12 M18 6L6 18',
    send: 'M12 19V6 M6 11l6-6 6 6',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    right: 'M9 6l6 6-6 6',
    left: 'M15 6l-6 6 6 6',
    down: 'M6 9l6 6 6-6',
    arrow: 'M5 12h14 M13 6l6 6-6 6',
    plus: 'M12 5v14 M5 12h14',
    star: 'M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.8-5 2.8 1.1-5.5L4 9.7 9.6 9z',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
    filter: 'M4 5h16l-6 8v6l-4-2v-4z',
    pulse: 'M3 12h4l3-7 4 14 3-7h4',
    cols: 'M4 5h16v14H4z M12 5v14',
    tpl: 'M4 5h16v5H4z M4 14h7v5H4z M15 14h5v5h-5z',
    out: 'M7 17L17 7 M9 7h8v8',
    inn: 'M17 7L7 17 M15 17H7V9',
    merge: 'M6 5v14 M6 12c6 0 6-7 12-7 M6 12c6 0 6 7 12 7',
    hour: 'M7 4h10 M7 20h10 M8 4c0 5 8 5 8 8s-8 3-8 8 M16 4c0 5-8 5-8 8',
    list: 'M8 7h12 M8 12h12 M8 17h12 M4 7h.01 M4 12h.01 M4 17h.01',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v6 M12 7.5v.5'
  };
  const ic = (k, c) => '<svg class="sw-ic' + (c ? ' ' + c : '') + '" aria-hidden="true" viewBox="0 0 24 24"><path d="' + I[k] + '"/></svg>';
  const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');
  const first = (n) => n.split(' ')[0];

  /* ---------- made-up data ---------- */
  const ORG = 'Northline Sales';
  const ME = { name: 'Dana Miles', ini: 'DM' };
  const OWNERS = { DM: 'Dana Miles', RS: 'Riley Stone', SO: 'Sam Ortega' };
  const STG = {
    new: { label: 'New Applicants', word: 'New', c: 'grey' },
    first: { label: 'First Round', word: 'First Round', c: 'blue' },
    second: { label: 'Second Round', word: 'Second Round', c: 'violet' },
    hire: { label: 'Hires', word: 'Hire', c: 'green' }
  };
  const ORDER = ['new', 'first', 'second', 'hire'];
  const TABS = {
    first: [['scheduled', 'Scheduled', 'violet'], ['showed', 'Showed', 'green'], ['completed', 'Completed', 'white']],
    second: [['scheduled', 'Scheduled', 'violet'], ['showed', 'Showed', 'green']],
    hire: [['needs', 'Needs booking', 'violet'], ['booked', 'Booked', 'blue'], ['noshow', 'No-show', 'amber']]
  };
  const LOOPS = ['No contact', 'Loop 1', 'Loop 2', 'Loop 3'];
  /* name, stage, sub-tab, owner, source, applied, in stage, interview [day in Jan 2027, time], loop, offer */
  const RAW = [
    ['Avery Brooks', 'new', '', '', 'Indeed', '2h ago', '2h ago', null, 0],
    ['Maya Lin', 'new', '', '', 'ZipRecruiter', '5h ago', '5h ago', null, 0],
    ['Jordan Ellis', 'new', '', 'DM', 'Website', '1d ago', '1d ago', null, 0],
    ['Sofia Marin', 'new', '', '', 'Indeed', '1d ago', '1d ago', null, 0],
    ['Caleb Wright', 'new', '', 'RS', 'Referral', '2d ago', '2d ago', null, 0],
    ['Nina Patel', 'new', '', '', 'Handshake', '2d ago', '2d ago', null, 0],
    ['Tyler Reed', 'new', '', 'SO', 'Referral', '3d ago', '3d ago', null, 1],
    ['Priya Shah', 'new', '', 'DM', 'Indeed', '3d ago', '3d ago', null, 1],
    ['Owen Fischer', 'new', '', 'RS', 'Manual', '4d ago', '4d ago', null, 1],
    ['Marcus Hale', 'new', '', 'RS', 'Handshake', '6d ago', '6d ago', null, 2],
    ['Elena Cruz', 'first', 'scheduled', 'DM', 'Indeed', '6d ago', '4d ago', [12, '10:00 AM'], 0],
    ['Zoe Martin', 'first', 'scheduled', 'RS', 'ZipRecruiter', '7d ago', '5d ago', [12, '2:00 PM'], 0],
    ['Dylan Park', 'first', 'scheduled', 'SO', 'Website', '8d ago', '5d ago', [13, '11:00 AM'], 1],
    ['Hannah Cole', 'first', 'scheduled', 'DM', 'Indeed', '9d ago', '6d ago', null, 0],
    ['Isaac Bell', 'first', 'showed', 'RS', 'Referral', '10d ago', '3d ago', [8, '10:00 AM'], 0],
    ['Ruby Chen', 'first', 'showed', 'DM', 'Indeed', '11d ago', '3d ago', [8, '2:00 PM'], 0],
    ['Leo Grant', 'first', 'completed', 'SO', 'Handshake', '12d ago', '4d ago', [7, '11:00 AM'], 0],
    ['Mia Torres', 'first', 'completed', 'RS', 'Indeed', '13d ago', '5d ago', [6, '10:00 AM'], 0],
    ['Noah Kim', 'second', 'scheduled', 'DM', 'Indeed', '14d ago', '3d ago', [14, '2:00 PM'], 0, 'Pending'],
    ['Ivy Santos', 'second', 'scheduled', 'SO', 'Referral', '15d ago', '4d ago', [14, '4:00 PM'], 0, 'Pending'],
    ['Ethan Ross', 'second', 'scheduled', 'RS', 'ZipRecruiter', '16d ago', '4d ago', [15, '2:00 PM'], 1, 'Pending'],
    ['Lila Novak', 'second', 'showed', 'DM', 'Website', '18d ago', '2d ago', [9, '2:00 PM'], 0, 'Extended'],
    ['Sam Rivera', 'second', 'showed', 'RS', 'Indeed', '19d ago', '2d ago', [9, '4:00 PM'], 0, 'Extended'],
    ['Grace Liu', 'hire', 'needs', 'SO', 'Indeed', '21d ago', '1d ago', null, 0],
    ['Ben Carter', 'hire', 'booked', 'DM', 'Referral', '23d ago', '5d ago', [11, '9:00 AM'], 0],
    ['Aria Wells', 'hire', 'booked', 'RS', 'Indeed', '24d ago', '6d ago', [14, '9:00 AM'], 0],
    ['Theo Banks', 'hire', 'booked', 'DM', 'Handshake', '26d ago', '7d ago', [18, '9:00 AM'], 0],
    ['Kayla Dunn', 'hire', 'noshow', 'SO', 'ZipRecruiter', '27d ago', '8d ago', [5, '9:00 AM'], 1]
  ];
  const P = RAW.map((r, i) => ({
    id: 'a' + i, name: r[0], stage: r[1], sub: r[2], owner: r[3], src: r[4], applied: r[5], since: r[6], when: r[7], loop: r[8], offer: r[9] || '',
    phone: '(555) 010-01' + String(10 + i), email: r[0].toLowerCase().replace(' ', '.') + '@example.com',
    log: [['merge', 'Applied through ' + r[4] + '.', r[5]]], gone: false
  }));
  const by = (id) => P.find((p) => p.id === id);
  const named = (n) => P.find((p) => p.name === n);
  const whenText = (p) => p.when ? 'Jan ' + p.when[0] + ', ' + p.when[1] + ' ET' : 'Not scheduled';
  /* text threads: [mine?, text, time] */
  const T = {};
  const thread = (n, unread, when, msgs) => { T[named(n).id] = { unread: unread, when: when, msgs: msgs }; };
  thread('Maya Lin', true, '10:02 AM', [[0, 'Hi, I applied yesterday for the sales role. Is the position still open?', '10:02 AM']]);
  thread('Elena Cruz', true, '9:51 AM', [[1, 'Hi Elena, this is Dana with ' + ORG + '. Thanks for applying! Do you have a few minutes this week for a first interview?', 'Fri 9:12 AM'], [0, 'Hi Dana! Yes, Tuesday morning works for me.', 'Fri 9:40 AM'], [1, 'You’re all set: Tuesday, January 12 at 10:00 AM ET. Reply here if anything changes.', 'Fri 9:44 AM'], [0, 'Sounds good. Anything I should bring?', '9:51 AM']]);
  thread('Zoe Martin', true, '8:30 AM', [[1, 'Hi Zoe, you’re booked for your interview with ' + ORG + ' on Tuesday, January 12 at 2:00 PM ET.', 'Thu 3:05 PM'], [0, 'Could I do Wednesday instead? I work until 3 on Tuesdays.', '8:30 AM']]);
  thread('Noah Kim', false, 'Yesterday', [[1, 'Great meeting you, Noah. Your second round is Thursday, January 14 at 2:00 PM ET at our office.', 'Fri 4:15 PM'], [0, 'Thank you! I’ll be there.', 'Yesterday']]);
  thread('Ben Carter', false, 'Yesterday', [[1, 'Welcome to the team, Ben! Orientation is Monday, January 11 at 9:00 AM ET.', 'Thu 1:20 PM'], [1, 'Your onboarding paperwork is ready to sign. The link is in your email.', 'Thu 1:21 PM'], [0, 'Just signed everything. See you Monday!', 'Yesterday']]);
  thread('Tyler Reed', false, 'Friday', [[1, 'Hi Tyler, this is Sam with ' + ORG + '. Is now still a good time to talk about the role?', 'Friday']]);
  thread('Ruby Chen', false, 'Friday', [[1, 'Thanks for coming in today, Ruby. We’ll be in touch about next steps.', 'Friday']]);
  thread('Kayla Dunn', false, 'Jan 5', [[1, 'Hi Kayla, we missed you at orientation this morning. Want to pick a new day?', 'Jan 5']]);
  const TEMPLATES = [
    ['Interview reminder', (n) => 'Hi ' + n + ', a quick reminder about your interview with ' + ORG + '. Reply here if you need to reschedule.'],
    ['Offer a new time', (n) => 'Hi ' + n + ', sorry we missed each other. Would Thursday at 2:00 PM or Friday at 10:00 AM work instead?'],
    ['Directions', (n) => 'Hi ' + n + ', we’re at 100 Sample Street, Suite 200. Parking is free in the lot behind the building.']
  ];
  /* call log: name, direction, when, missed, note */
  const CALLS = [['Elena Cruz', 'out', 'Today', 0, ''], ['Tyler Reed', 'in', 'Today', 1, ''], ['Zoe Martin', 'out', 'Today', 0, 'Outcome pending'], ['Noah Kim', 'out', 'Yesterday', 0, ''], ['Priya Shah', 'out', 'Yesterday', 0, ''], ['Marcus Hale', 'in', 'Yesterday', 1, ''], ['Ben Carter', 'in', 'Jan 8', 0, ''], ['Owen Fischer', 'out', 'Jan 8', 0, ''], ['Isaac Bell', 'out', 'Jan 7', 0, ''], ['Kayla Dunn', 'out', 'Jan 5', 0, '']];
  const TEAMS = [
    { id: 't0', name: 'Keystone', lead: 'Julian Dunn', n: [44, 27, 16, 13, 2], subs: [['Tessa Hill', ['Amir Shah', 'Jo Kent']], ['Ravi Bose', ['Luke Hart']]], direct: ['Paige Lowe', 'Marco Diaz'] },
    { id: 't1', name: 'Ridgeline', lead: 'Parker Hayes', n: [31, 18, 12, 9, 1], subs: [], direct: ['Erin Wolfe', 'Dev Malik', 'Skye Tran'] }
  ];
  const LOOSE = ['Cory Vance', 'Mina Okoye'];
  const PEOPLE = [['Amir Shah', 'Keystone', 'Rep', 9, '67%', 1, 0, 'Nov 2026'], ['Cory Vance', 'No team', 'Rep', 2, '50%', 0, 0, 'Dec 2026'], ['Dev Malik', 'Ridgeline', 'Rep', 7, '71%', 1, 0, 'Oct 2026'], ['Erin Wolfe', 'Ridgeline', 'Rep', 11, '64%', 2, 0, 'Sep 2026'], ['Jo Kent', 'Keystone', 'Rep', 0, '', 0, 0, 'Jan 2027'], ['Julian Dunn', 'Keystone', 'Team Lead', 12, '75%', 3, 1, 'Mar 2026'], ['Luke Hart', 'Keystone', 'Rep', 5, '60%', 0, 0, 'Nov 2026'], ['Marco Diaz', 'Keystone', 'Rep', 6, '50%', 1, 0, 'Oct 2026'], ['Mina Okoye', 'No team', 'Rep', 0, '', 0, 0, 'Jan 2027'], ['Paige Lowe', 'Keystone', 'Rep', 4, '75%', 0, 0, 'Dec 2026'], ['Parker Hayes', 'Ridgeline', 'Team Lead', 9, '67%', 2, 1, 'May 2026'], ['Ravi Bose', 'Keystone', 'Sub-Lead', 5, '40%', 1, 0, 'Aug 2026'], ['Skye Tran', 'Ridgeline', 'Rep', 4, '50%', 0, 0, 'Dec 2026'], ['Tessa Hill', 'Keystone', 'Sub-Lead', 3, '67%', 1, 1, 'Jul 2026']];
  const STEPS = ['I-9', 'Drug Test', 'Training', 'Direct Deposit', 'Background Check', 'E-Sign'];
  /* onboarding: name, start, leader, paperwork, step states (0 open, 1 in progress, 2 done), week, list */
  const ONB = [
    { n: 'Ben Carter', start: 'Mon 1/11', lead: 'Julian Dunn', paper: 'Review', s: [2, 1, 0, 0, 2, 2], wk: 'Week of Jan 11', tab: 'progress' },
    { n: 'Aria Wells', start: 'Thu 1/14', lead: 'Parker Hayes', paper: 'Review', s: [0, 0, 0, 0, 1, 2], wk: 'Week of Jan 11', tab: 'progress' },
    { n: 'Grace Liu', start: 'Not set', lead: '', paper: 'Send', s: [0, 0, 0, 0, 0, 0], wk: 'Week of Jan 11', tab: 'progress' },
    { n: 'Theo Banks', start: 'Mon 1/18', lead: 'Julian Dunn', paper: 'Send', s: [0, 0, 0, 0, 0, 0], wk: 'Week of Jan 18', tab: 'progress' },
    { n: 'Jonah Price', start: 'Mon 1/4', lead: 'Parker Hayes', paper: 'Signed', s: [2, 2, 2, 2, 2, 2], wk: 'Week of Jan 4', tab: 'compliant' }
  ];
  const AUTOS = [
    { n: 'Welcome new applicants', i: 'person', ch: ['chat'], on: true, how: 'right away · New Applicants · text', d: 'Goes out as soon as someone applies, so every applicant hears from you the same day.', sent: 14, t: ['First text', 'Welcome and next steps'] },
    { n: 'Text people back when you miss their call', i: 'phone', ch: ['chat'], on: true, how: 'right away · everyone · text', d: 'If a call rings out, they get a text so they know you saw it and will call back.', sent: 6, t: ['First time', 'Sorry we missed you'] },
    { n: 'Follow up when they don’t answer your call', i: 'phone', ch: ['chat'], on: false, how: '', d: 'Goes out after your second try, when they miss two calls close together.', sent: 0, t: ['First time', 'Tried calling you'] },
    { n: 'Nudge people who haven’t replied', i: 'hour', ch: ['chat'], on: false, how: '', d: 'A gentle follow-up when a text has gone unanswered for two days.', sent: 0, t: ['First nudge', 'Still interested?'] },
    { n: 'Interview confirmations & reminders', i: 'cal', ch: ['chat', 'mail'], on: true, how: 'when booked, and the day before · text and email', d: 'Confirms the time when an interview is booked, then reminds them the day before.', sent: 22, t: ['Confirmation', 'You’re booked'], t2: ['Day before', 'Interview reminder'] },
    { n: 'Follow up after a no-show', i: 'cal', ch: ['chat'], on: false, how: '', d: 'Offers a new time when someone misses their interview.', sent: 0, t: ['First time', 'Offer a new time'] }
  ];

  /* ---------- report numbers for each date range (made up, kept consistent with each other) ---------- */
  const RANGES = [[7, 'Past 7 days', 0.25], [30, 'Past 30 days', 1], [90, 'Past 90 days', 2.9]];
  function numbers(days) {
    const k = RANGES.find((r) => r[0] === days)[2], r = (n) => Math.max(1, Math.round(n * k)), pct = (a, b) => b ? Math.round(a / b * 100) : 0;
    const entered = r(62), first1 = r(41), second = r(22), hires = r(9), rejected = r(5), quiet = r(4);
    const fBooked = r(36), fShowed = r(27), sBooked = r(22), sShowed = r(16), dayOne = Math.max(1, Math.round(hires * 0.78));
    const acc = r(24), rej = r(8), ns = r(7), booked = fBooked + sBooked, wait = Math.max(0, booked - acc - rej - ns), offers = hires + r(2);
    return {
      k: k, entered: entered, first: first1, second: second, hires: hires, rejected: rejected, quiet: quiet, progress: Math.max(0, entered - hires - rejected - quiet),
      fBooked: fBooked, fShowed: fShowed, sBooked: sBooked, sShowed: sShowed, dayOne: dayOne, booked: booked, acc: acc, rej: rej, ns: ns, wait: wait,
      rates: [['Hire Rate', 'of all applicants', pct(hires, entered), 'green'], ['Hire Rate', 'of decided (hired + rejected)', pct(hires, hires + rejected), 'green'], ['Offer → Hire', 'of offers extended', pct(hires, offers), 'green'], ['No-Show Rate', 'of booked interviews', pct(ns, booked), 'amber'], ['Rejection Rate', 'of applicants this period', pct(rejected, entered), 'red']],
      jobs: [['Sales Representative', r(31), Math.round(hires * 0.56)], ['Account Manager', r(18), Math.round(hires * 0.33)], ['Customer Service Associate', r(9), hires - Math.round(hires * 0.56) - Math.round(hires * 0.33)], ['No job title', Math.max(0, entered - r(31) - r(18) - r(9)), 0]],
      drops: [['New applicant', 'rejected', r(2)], ['First round', 'rejected', r(2)], ['Second round', 'rejected', Math.max(0, rejected - r(2) - r(2))], ['Interview', 'no-showed', ns], ['Post-hire', 'fired', 0]],
      sms: r(412), smsIn: r(268), mail: r(64), mailIn: r(21), dials: r(386), called: r(143), reached: r(88), fromTpl: r(139), scratch: r(337), inbound: r(97),
      calls: [['Connected', r(171), 'green'], ['Voicemail', r(62), 'blue'], ['No Answer', r(104), 'amber'], ['Check-In', r(31), 'violet']],
      pct: pct
    };
  }
  const SCORE = [['Applicants', 'violet', [['Actives', 18, 20], ['Passives', 9, 10]]], ['Outreach', 'blue', [['Calls', 142, 150], ['New Contacts', 31, 35]]], ['First round', 'indigo', [['Prelims Booked', 14, 15], ['Prelims Completed', 9, 10], ['Retention', '64%', '70%']]], ['Second round', 'pink', [['2nds Scheduled', 7, 8], ['2nd Showed', 5, 6], ['2nd Retention', '71%', '75%']]], ['New starts', 'green', [['NS Scheduled', 3, 4], ['NS Showed', 2, 3]]], ['Team', 'grey', [['Headcount', 21, 24]]]];

  /* ---------- state ---------- */
  const S = { screen: 'dashboard', range: 30, fview: 'funnel', tab: { first: 'scheduled', second: 'scheduled', hire: 'booked' }, open: null, ctab: 'profile', chat: false, conv: 'messages', cfilter: 'all', thread: null, calls: 'all', rround: 'all', team: 'teams', perf: 't0', onb: 'progress', auto: null, tpl: false, drawer: false, list: 'l0', dtab: 'look', dup: null, missed: true, reminder: true, replied: {} };
  const NAV = [
    ['dashboard', 'Dashboard', 'home', '', 'Try it: switch the funnel between Funnel, Bars and Glance, or click a stage to open it.'],
    ['conversations', 'Conversations', 'chat', '', 'Try it: open a conversation, pick a template and send a text.'],
    ['new', 'New Applicants', '', 'Funnel', 'Try it: open an applicant, then press Accept to move them to the first round.'],
    ['first', 'First Round', '', 'Funnel', 'Try it: open someone, mark their interview as Showed, and watch the tabs update.'],
    ['second', 'Second Round', '', 'Funnel', 'Try it: open someone and book or accept their second round.'],
    ['hire', 'Hires', '', 'Funnel', 'Try it: switch between Needs booking, Booked and No-show.'],
    ['lists', 'Lists', 'list', 'Tools', 'Try it: switch lists, open someone, or add a person to follow up with later.'],
    ['automations', 'Automations', 'bolt', 'Tools', 'Try it: turn an automation on or off, or open one to see what it sends.'],
    ['unresponsive', 'Unresponsive', 'clock', 'Tools', 'Try it: bring someone back into New Applicants.'],
    ['duplicates', 'Duplicates', 'cols', 'Tools', 'Try it: open a story, then keep them as two people or merge them.'],
    ['onboarding', 'Onboarding', 'doc', 'HR', 'Try it: click a circle to move a new hire’s paperwork step forward.'],
    ['team', 'Team', 'people', 'HR', 'Try it: switch between Teams, People, Performance and Team Tree.'],
    ['overview', 'Overview', 'trend', 'Reporting', 'Try it: change the date range and watch every number follow.'],
    ['messaging', 'Messaging', 'bars', 'Reporting', 'Try it: change the date range to see texts, emails and calls for that period.'],
    ['calendar', 'Calendar', 'cal', '', 'Try it: click an interview on the calendar to open that person.']
  ];
  const live = () => P.filter((p) => !p.gone);
  const inStage = (k) => live().filter((p) => p.stage === k);
  const unread = () => Object.keys(T).filter((id) => T[id].unread).length;

  /* ---------- shell ---------- */
  function shell(body) {
    let side = '', group = null, ni = 0;
    NAV.forEach((n) => {
      if (n[0] === 'calendar') return;
      if (n[3] !== group) { group = n[3]; if (group) side += '<p class="zv-grp">' + group + '</p>'; }
      const on = S.screen === n[0], u = unread();
      side += '<button type="button" class="zv-nav' + (n[3] === 'Funnel' ? ' is-step' : '') + (n[2] ? '' : ' is-plain') + '" style="--n:' + (ni++) + '" data-go="' + n[0] + '"' + (on ? ' aria-current="page"' : '') + '>' +
        (n[3] === 'Funnel' ? '<i class="zv-node"></i>' : n[2] && (group === '' || on) ? ic(n[2]) : '<i class="zv-gap"></i>') + '<span>' + n[1] + '</span>' + (n[0] === 'conversations' && u ? '<b class="zv-badge">' + u + '</b>' : '') + (n[0] === 'duplicates' ? '<em class="zv-cnt">' + DUPES.filter((d) => d.tab === 'look').length + '</em>' : '') + '</button>';
    });
    return '<div class="zv-top"><button type="button" class="zv-ham" data-drawer aria-label="Menu" aria-expanded="' + S.drawer + '">' + ic('menu') + '</button><img class="zv-logo" src="Assets/zerva-logo-white.png" alt="Zerva" width="344" height="108">' +
      '<div class="zv-find"><label>' + ic('search') + '<input type="text" data-find placeholder="Search applicants..." aria-label="Search applicants" autocomplete="off"></label><ul class="zv-found" data-found hidden></ul></div>' +
      '<button type="button" class="zv-ibtn' + (S.screen === 'calendar' ? ' is-on' : '') + '" data-go="calendar" aria-label="Calendar">' + ic('cal') + '</button>' +
      '<span class="zv-calls"><i></i>Calls: Computer</span><span class="zv-me" aria-hidden="true">' + ME.ini + '</span></div>' +
      '<div class="zv-body' + (S.drawer ? ' is-drawer' : '') + '"><aside class="zv-side"><div class="zv-org"><span>NS</span><b>' + ORG + '</b><em>Sample workspace</em></div><nav aria-label="Zerva sample">' + side + '</nav></aside>' +
      '<main class="zv-main" data-main><div class="zv-page zv-p-' + S.screen + '">' + body + '</div></main></div>';
  }
  const rangeSel = () => '<label class="zv-pick">' + ic('cal') + '<select data-range aria-label="Date range">' + RANGES.map((r) => '<option value="' + r[0] + '"' + (r[0] === S.range ? ' selected' : '') + '>' + r[1] + '</option>').join('') + '</select></label>';
  const head = (eyebrow, title, sub) => '<header class="zv-hd"><p class="zv-eye">' + eyebrow + '</p><h3>' + title + '</h3>' + (sub ? '<p class="zv-sub">' + sub + '</p>' : '') + '</header>';

  /* ---------- dashboard ---------- */
  function dashboard() {
    const n = numbers(S.range), pct = n.pct;
    const rows = [['new', 'person', n.entered, 'Applicants', '', '100%', 'of total', n.entered + ' applicants', 'blue'],
      ['first', 'cal', n.fBooked, 'First Round', n.fShowed + ' showed', pct(n.fBooked, n.entered) + '%', 'of applicants', pct(n.fShowed, n.fBooked) + '% show rate', 'indigo'],
      ['second', 'people', n.sBooked, 'Second Round', n.sShowed + ' showed', pct(n.sBooked, n.entered) + '%', 'of applicants', pct(n.sShowed, n.sBooked) + '% show rate', 'violet'],
      ['hire', 'check', n.hires, 'Hires', n.dayOne + ' showed day one', pct(n.hires, n.entered) + '%', 'of applicants', pct(n.dayOne, n.hires) + '% day-one show rate', 'pink']];
    let viz;
    if (S.fview === 'funnel') viz = '<div class="zv-funnel">' + rows.map((r, i) => '<button type="button" class="zv-fr is-' + r[8] + '" style="--w:' + (100 - i * 10.5) + '%" data-go="' + r[0] + '"><span class="zv-fi">' + ic(r[1]) + '</span><b>' + r[2] + '</b><span class="zv-fl">' + r[3] + (r[4] ? '<em>' + r[4] + '</em>' : '') + '</span><span class="zv-fp"><b>' + r[5] + '</b><em>' + r[6] + '</em></span>' + ic('right') + '</button>').join('') + '</div>';
    else if (S.fview === 'bars') viz = '<div class="zv-fbars">' + rows.map((r, i) => (i ? '<p class="zv-fstep">↓ ' + r[5] + ' ' + r[6] + '</p>' : '') + '<div class="zv-fb is-' + r[8] + '"><p><i></i><b>' + r[3] + ' ' + r[2] + '</b><span>' + r[7] + '</span></p><div class="zv-track"><span style="width:' + Math.max(4, pct(r[2], n.entered)) + '%"></span></div>' + (r[4] ? '<small>' + r[4] + '</small>' : '') + '</div>').join('') + '</div>';
    else viz = '<div class="zv-glance">' + rows.map((r) => '<div class="zv-gl is-' + r[8] + '"><p><i></i><b>' + r[3] + '</b><span><b>' + r[2] + '</b> this period</span></p><dl><div><dt>' + r[3] + '</dt><dd>' + r[2] + '</dd></div>' + (r[4] ? '<div><dt>' + r[4].replace(/^\d+ /, '') + '</dt><dd>' + r[4].match(/^\d+/)[0] + '</dd></div><div class="is-rate"><dt>' + r[7].replace(/^\d+% /, '') + '</dt><dd>' + r[7].match(/^\d+%/)[0] + '</dd></div>' : '') + '</dl></div>').join('') + '</div>';
    const tiles = [['Applicants', n.entered, 'applicants', 'entered in this window', 'blue'], ['First round', pct(n.fShowed, n.fBooked) + '%', 'show rate', n.fShowed + ' of ' + n.fBooked, 'indigo'], ['Second round', pct(n.sShowed, n.sBooked) + '%', 'show rate', n.sShowed + ' of ' + n.sBooked, 'violet'], ['Hires', pct(n.dayOne, n.hires) + '%', 'day-one show rate', n.dayOne + ' of ' + n.hires, 'pink']];
    const ev = live().filter((p) => p.when && p.when[0] >= 11 && p.stage !== 'new').sort((a, b) => a.when[0] - b.when[0]).slice(0, 6);
    const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], dow = (d) => DOW[(d + 4) % 7];
    return '<div class="zv-title"><h3>Dashboard</h3>' + rangeSel() + '</div>' +
      '<div class="zv-strip"><b>Interview Bookings</b><span>First round <b>' + n.fBooked + '</b> · Second round <b>' + n.sBooked + '</b> · Total <b>' + n.booked + '</b></span></div>' +
      '<section class="zv-card zv-fcard"><div class="zv-chd"><h4>Hiring Funnel</h4><div class="zv-seg" role="group" aria-label="Funnel view">' + [['funnel', 'Funnel', 'filter'], ['bars', 'Bars', 'list'], ['glance', 'Glance', 'cols']].map((v) => '<button type="button" data-fview="' + v[0] + '" aria-pressed="' + (S.fview === v[0]) + '">' + ic(v[2]) + v[1] + '</button>').join('') + '</div></div>' + viz +
      '<div class="zv-tiles">' + tiles.map((t) => '<div class="zv-tile is-' + t[4] + '"><p><i></i>' + t[0] + '</p><b>' + t[1] + '<span>' + t[2] + '</span></b><em>' + t[3] + '</em></div>').join('') + '</div>' +
      '<div class="zv-warn"><p><b>Unresponsive</b>dropped out of contact, from this window’s intake</p><b>' + n.quiet + '</b></div></section>' +
      '<div class="zv-two"><section class="zv-card"><div class="zv-chd"><h4><span class="zv-ct is-red">' + ic('phone') + '</span>Missed Calls<b class="zv-n is-red">' + (S.missed ? 1 : 0) + '</b></h4></div>' +
      (S.missed ? '<div class="zv-miss"><p><b>Tyler Reed</b><span class="zv-chip">New Applicants</span><button type="button" class="zv-xs" data-missed aria-label="Dismiss">' + ic('x') + '</button></p><em>Called today at 8:26 AM</em><div><button type="button" class="zv-btn is-green" data-call="Tyler Reed">Call back</button><button type="button" class="zv-btn" data-remind>' + ic('clock') + 'Set callback reminder</button></div></div>' : '<p class="zv-none">No missed calls.</p>') + '</section>' +
      '<section class="zv-card"><div class="zv-chd"><h4><span class="zv-ct is-violet">' + ic('clock') + '</span>Callback Reminders<b class="zv-n">' + (S.reminder === 2 ? 2 : 1) + '</b></h4></div><p class="zv-k">Upcoming</p>' +
      '<div class="zv-rem"><p><b>Priya Shah</b><em>You set this for Tue, Jan 12 at 9:10 AM</em></p><button type="button" class="zv-btn is-solid" data-call="Priya Shah">Call</button></div>' + (S.reminder === 2 ? '<div class="zv-rem"><p><b>Tyler Reed</b><em>You set this for today at 1:00 PM</em></p><button type="button" class="zv-btn is-solid" data-call="Tyler Reed">Call</button></div>' : '') + '</section></div>' +
      '<section class="zv-card"><div class="zv-chd"><h4>What’s Next</h4></div><div class="zv-next"><div><p class="zv-k is-violet">' + ic('cal') + 'Upcoming events</p><ul class="zv-evs">' + ev.map((p) => '<li><button type="button" data-open="' + p.id + '"><span><em>' + (p.when[0] === 11 ? 'Today' : dow(p.when[0])) + '</em><b>' + p.when[1] + '</b></span><span>' + (p.stage === 'hire' ? 'Orientation' : STG[p.stage].label + ' Interview') + ' · ' + p.name + '</span></button></li>').join('') + '</ul><button type="button" class="zv-link" data-go="calendar">Open calendar ' + ic('arrow') + '</button></div>' +
      '<div><p class="zv-k is-violet">' + ic('list') + 'Recommended next actions</p><div class="zv-recs"><button type="button" class="is-red" data-go="hire" data-tab="noshow">' + ic('cal') + '<span>Reschedule Kayla Dunn, who no-showed</span><b>1</b>' + ic('arrow') + '</button><button type="button" class="is-amber" data-go="first" data-tab="showed">' + ic('cal') + '<span>Log outcomes for ' + inStage('first').filter((p) => p.sub === 'showed').length + ' interviews that already happened</span><b>' + inStage('first').filter((p) => p.sub === 'showed').length + '</b>' + ic('arrow') + '</button><button type="button" class="is-amber" data-go="new">' + ic('filter') + '<span>Biggest bottleneck: New Applicants, ' + inStage('new').length + ' awaiting a decision. Clear these first.</span><b>' + inStage('new').length + '</b>' + ic('arrow') + '</button></div></div></div></section>';
  }

  /* ---------- the four funnel pages ---------- */
  const loopSel = (p) => '<select class="zv-loop' + (p.loop ? ' is-on' : '') + '" data-loop="' + p.id + '" aria-label="Loop for ' + esc(p.name) + '">' + LOOPS.map((l, i) => '<option value="' + i + '"' + (i === p.loop ? ' selected' : '') + '>' + l + '</option>').join('') + '</select>';
  const owner = (p) => p.owner ? '<span class="zv-own" title="' + OWNERS[p.owner] + '">' + p.owner + '</span>' : '<span class="zv-own is-none" title="Unassigned">' + ic('person') + '</span>';
  function row(p, cols) {
    return '<div class="zv-tr" data-name="' + esc(p.name.toLowerCase()) + '"><span class="zv-c-name"><button type="button" class="zv-name" data-open="' + p.id + '"><i></i>' + p.name + '</button><span class="zv-acts"><button type="button" data-call="' + esc(p.name) + '" aria-label="Call ' + esc(p.name) + '">' + ic('phone') + '</button><button type="button" data-text="' + p.id + '" aria-label="Text ' + esc(p.name) + '">' + ic('chat') + '</button></span></span>' +
      '<span class="zv-c-own">' + owner(p) + '</span>' + cols.map((c) => c === 'when' ? '<span class="zv-c-when' + (p.when ? '' : ' is-dim') + '">' + whenText(p) + '</span>' : c === 'src' ? '<span class="zv-c-src">' + p.src + '</span>' : c === 'applied' ? '<span class="zv-c-ap">' + p.applied + '</span>' : c === 'since' ? '<span class="zv-c-st">' + p.since + '</span>' : c === 'offer' ? '<span class="zv-c-of"><span class="zv-chip' + (p.offer === 'Extended' ? ' is-green' : '') + '">' + p.offer + '</span></span>' : '<span class="zv-c-loop">' + loopSel(p) + '</span>').join('') + '</div>';
  }
  const COLS = { new: [['src', 'Source'], ['applied', 'Applied'], ['loop', 'Loop']], first: [['when', 'Interview'], ['applied', 'Applied'], ['since', 'In stage'], ['loop', 'Loop']], second: [['when', 'Interview'], ['applied', 'Applied'], ['since', 'In stage'], ['loop', 'Loop'], ['offer', 'Offer']], hire: [['when', 'Orientation'], ['applied', 'Applied'], ['since', 'In stage'], ['loop', 'Loop']] };
  function stagePage(k) {
    const all = inStage(k), cols = COLS[k], keys = cols.map((c) => c[0]);
    const th = '<div class="zv-th"><span class="zv-c-name">Name</span><span class="zv-c-own">Owner</span>' + cols.map((c) => '<span class="zv-c-' + ({ when: 'when', src: 'src', applied: 'ap', since: 'st', offer: 'of', loop: 'loop' })[c[0]] + '">' + c[1] + '</span>').join('') + '</div>';
    let top = '', rows;
    if (k === 'new') {
      rows = LOOPS.map((l, i) => { const g = all.filter((p) => p.loop === i); return g.length ? '<p class="zv-gr">' + ic('down') + '<b>' + (i ? l : 'No contact yet') + '</b><span>' + g.length + ' applicant' + (g.length === 1 ? '' : 's') + '</span></p>' + g.map((p) => row(p, keys)).join('') : ''; }).join('');
    } else {
      const tab = S.tab[k], list = all.filter((p) => p.sub === tab);
      top = '<div class="zv-tabs3" role="group" aria-label="' + STG[k].label + ' status">' + TABS[k].map((t) => '<button type="button" class="is-' + t[2] + '" data-tab="' + t[0] + '" aria-pressed="' + (t[0] === tab) + '"><span>' + t[1] + '</span><b>' + all.filter((p) => p.sub === t[0]).length + '</b></button>').join('') + '</div>';
      rows = list.length ? list.map((p) => row(p, keys)).join('') : '<div class="zv-empty"><b>No one here</b><span>Pick another tab, or move someone forward from their card.</span></div>';
    }
    const sub = k === 'first' ? all.filter((p) => p.sub === 'scheduled').length + ' interviews scheduled · ' + all.filter((p) => p.sub !== 'scheduled').length + ' need a second round' : '';
    return '<div class="zv-title"><div><h3>' + STG[k].label + '</h3>' + (sub ? '<p class="zv-sub">' + sub + '</p>' : '') + '</div></div>' + top +
      '<div class="zv-tools"><label class="zv-search">' + ic('search') + '<input type="text" data-q placeholder="Search by name..." aria-label="Search this list" autocomplete="off"></label><span class="zv-count">Showing ' + (k === 'new' ? all.length : all.filter((p) => p.sub === S.tab[k]).length) + ' of ' + all.length + '</span></div>' +
      '<div class="zv-table is-' + k + '">' + th + rows + '</div>';
  }

  /* ---------- applicant card ---------- */
  const NEXT = { new: 'first', first: 'second', second: 'hire' };
  const ROUND = { first: 'First Round', second: 'Second Round', hire: 'Orientation' };
  const STATUS = { first: [['scheduled', 'Awaiting outcome'], ['showed', 'Showed'], ['completed', 'Completed']], second: [['scheduled', 'Awaiting outcome'], ['showed', 'Showed']], hire: [['needs', 'Needs booking'], ['booked', 'Booked'], ['noshow', 'No-show']] };
  function chatPane(p, inCard) {
    const th = T[p.id] || { msgs: [] };
    return '<section class="zv-chat" aria-label="Conversation with ' + esc(p.name) + '"><header>' + (inCard ? '<button type="button" class="zv-cback" data-chat aria-label="Back to the card">' + ic('left') + '</button>' : '') + '<span class="zv-av is-' + STG[p.stage].c + '">' + initials(p.name) + '</span><p><b>' + p.name + '</b><em>Text messages</em></p><span class="zv-chip is-violet">SMS</span><button type="button" class="zv-rbtn" data-call="' + esc(p.name) + '" aria-label="Call ' + esc(p.name) + '">' + ic('phone') + '</button></header>' +
      '<div class="zv-msgs" data-msgs>' + (th.msgs.length ? th.msgs.map((m) => '<p class="' + (m[0] ? 'is-me' : '') + '"><span>' + esc(m[1]) + '</span><em>' + (m[0] ? 'SMS · ' : '') + m[2] + '</em></p>').join('') : '<p class="zv-none">No messages yet. Send the first one below.</p>') + '</div>' +
      '<form class="zv-compose" data-send="' + p.id + '"><p>To: ' + p.phone + '</p><div class="zv-crow"><textarea rows="1" aria-label="Write a text message" placeholder="Write a text message..."></textarea><button type="submit" class="zv-sendb" aria-label="Send">' + ic('send') + '</button><span class="zv-tplw"><button type="button" class="zv-btn" data-tplmenu aria-expanded="' + S.tpl + '">' + ic('tpl') + 'Templates</button>' + (S.tpl ? '<span class="zv-menu">' + TEMPLATES.map((t, i) => '<button type="button" data-tpl="' + i + '">' + t[0] + '</button>').join('') + '</span>' : '') + '</span></div></form></section>';
  }
  function card() {
    if (!S.open) return '';
    const p = by(S.open), k = p.stage, hasRound = k !== 'new', tab = hasRound ? S.ctab : (S.ctab === 'activity' ? 'activity' : 'profile');
    const rounds = [['first', 'First Round'], ['second', 'Second Round'], ['hire', 'Hire / Orientation']].map((r) => { const cur = r[0] === k, done = ORDER.indexOf(k) > ORDER.indexOf(r[0]); return '<div class="zv-iv' + (cur ? ' is-cur' : '') + '"><p><b>' + r[1] + '</b><em>' + (cur ? whenText(p) : done ? 'Completed' : 'Not booked') + '</em></p>' + (cur ? '<span class="zv-chip is-blue">' + STATUS[k].find((s) => s[0] === p.sub)[1] + '</span>' : done ? '<span class="zv-chip is-green">Done</span>' : '') + '</div>'; }).join('');
    let body;
    if (tab === 'activity') body = '<ul class="zv-log">' + p.log.slice().reverse().map((l) => '<li><span>' + ic(l[0]) + '</span><p>' + esc(l[1]) + '<em>' + l[2] + '</em></p></li>').join('') + '</ul>';
    else if (tab === 'round') body = '<p class="zv-k">' + ROUND[k] + (k === 'hire' ? '' : ' submission') + '</p><div class="zv-rline"><span>' + ic('cal') + ROUND[k] + (k === 'hire' ? '' : ' Interview') + ' · ' + whenText(p) + '</span><select class="zv-stat" data-sub="' + p.id + '" aria-label="Interview status">' + STATUS[k].map((s) => '<option value="' + s[0] + '"' + (s[0] === p.sub ? ' selected' : '') + '>' + s[1] + '</option>').join('') + '</select></div><p class="zv-lc">Loop count: <b>' + p.loop + '</b></p>';
    else body = '<div class="zv-pgrid"><div><p class="zv-k">Owner</p><p class="zv-ow">' + owner(p) + (p.owner ? OWNERS[p.owner] : '<em>Unassigned</em>') + '</p></div><dl><div><dt>Applied</dt><dd>' + p.applied + '</dd></div><div><dt>In stage</dt><dd>' + p.since + '</dd></div><div><dt>Source</dt><dd>' + p.src + '</dd></div></dl></div><p class="zv-k">Contact</p><p class="zv-contact">' + ic('phone') + p.phone + '<span></span>' + ic('mail') + p.email + '</p><p class="zv-k">Interviews</p>' + rounds;
    return '<div class="zv-scrim" data-close></div><div class="zv-modal' + (S.chat ? ' is-wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(p.name) + '"><section class="zv-ap"><header><div class="zv-aph"><h4>' + p.name + '</h4><span class="zv-apbtns"><button type="button" class="zv-btn is-ghost" data-ctab="activity" aria-pressed="' + (tab === 'activity') + '">' + ic('pulse') + 'Activity<b>' + p.log.length + '</b></button><button type="button" class="zv-btn is-solid" data-chat>' + ic('cols') + (S.chat ? 'Hide chat' : 'Conversation') + '</button><button type="button" class="zv-x" data-close aria-label="Close">' + ic('x') + '</button></span></div>' +
      '<p class="zv-apm"><span class="zv-chip is-violet">' + STG[k].word + '</span></p>' +
      '<div class="zv-apa"><span class="zv-grpb"><button type="button" data-chat aria-label="Text">' + ic('chat') + '</button><button type="button" data-say="Sample data: no email is sent." aria-label="Email">' + ic('mail') + '</button><button type="button" data-call="' + esc(p.name) + '" aria-label="Call">' + ic('phone') + '</button></span>' + (k !== 'new' && !p.when ? '<button type="button" class="zv-btn" data-book="' + p.id + '">' + ic('cal') + 'Book Interview</button>' : k === 'new' ? '<button type="button" class="zv-btn" data-move="' + p.id + '">' + ic('cal') + 'Book Interview</button>' : '') + (k !== 'hire' ? '<button type="button" class="zv-btn is-vtext" data-hire="' + p.id + '">' + ic('star') + 'Convert to New Hire</button>' : '') + '</div></header>' +
      '<div class="zv-ctabs" role="group" aria-label="Card sections"><button type="button" data-ctab="profile" aria-pressed="' + (tab === 'profile') + '">Profile</button>' + (hasRound ? '<button type="button" data-ctab="round" aria-pressed="' + (tab === 'round') + '">' + ROUND[k] + '</button>' : '') + '</div><div class="zv-cbody">' + body + '</div>' +
      '<footer><label>Loop: ' + loopSel(p) + '</label><span>' + (NEXT[k] ? '<button type="button" class="zv-btn is-green" data-move="' + p.id + '">Accept</button>' : '') + '<button type="button" class="zv-btn is-reject" data-reject="' + p.id + '">Reject</button></span></footer></section>' + (S.chat ? chatPane(p, true) : '') + '</div>';
  }

  /* ---------- conversations ---------- */
  function conversations() {
    const ids = Object.keys(T), un = unread(), unas = ids.filter((id) => !by(id).owner).length;
    let pane;
    if (S.conv === 'calls') {
      const list = CALLS.filter((c) => S.calls === 'all' || c[3]);
      pane = '<section class="zv-card zv-calllog"><div class="zv-chd"><h4><span class="zv-ct is-violet">' + ic('phone') + '</span><span>Call Log<em>' + CALLS.length + ' calls · ' + CALLS.filter((c) => c[3]).length + ' missed</em></span></h4></div><div class="zv-seg is-pad" role="group" aria-label="Calls shown"><button type="button" data-calls="all" aria-pressed="' + (S.calls === 'all') + '">All</button><button type="button" data-calls="missed" aria-pressed="' + (S.calls === 'missed') + '">Missed</button></div>' +
        list.map((c) => { const p = named(c[0]); return '<button type="button" class="zv-cl' + (c[3] ? ' is-missed' : '') + '" data-open="' + p.id + '"><span class="zv-av is-violet">' + initials(c[0]) + '</span><span><b>' + c[0] + '</b><em>' + ic(c[1] === 'in' ? 'inn' : 'out') + (c[3] ? 'Missed · ' : c[4] ? c[4] + ' · ' : '') + STG[p.stage].label + '</em></span><i>' + c[2] + '</i></button>'; }).join('') + '</section>';
      return '<div class="zv-title"><h3>Conversations</h3></div>' + convTabs() + pane;
    }
    const shown = ids.filter((id) => S.cfilter === 'all' || (S.cfilter === 'unread' ? T[id].unread : !by(id).owner));
    const list = '<div class="zv-inl"><div class="zv-chips"><button type="button" data-cfilter="all" aria-pressed="' + (S.cfilter === 'all') + '">All</button><button type="button" data-cfilter="unread" aria-pressed="' + (S.cfilter === 'unread') + '">Unread · ' + un + '</button><button type="button" data-cfilter="unassigned" aria-pressed="' + (S.cfilter === 'unassigned') + '">Unassigned · ' + unas + '</button></div>' +
      '<p class="zv-legend"><span class="is-grey">New</span><span class="is-blue">First Round</span><span class="is-violet">Second Round</span><span class="is-green">Hire</span></p><div class="zv-threads">' +
      (shown.length ? shown.map((id) => { const p = by(id), t = T[id], last = t.msgs[t.msgs.length - 1]; return '<button type="button" class="zv-thr' + (t.unread ? ' is-unread' : '') + '" data-thread="' + id + '" aria-pressed="' + (S.thread === id) + '"><span class="zv-av is-' + STG[p.stage].c + '">' + initials(p.name) + '</span><span class="zv-tt"><b>' + p.name + '<em>' + STG[p.stage].word + '</em></b><span>' + (last[0] ? 'You: ' : '') + esc(last[1]) + '</span></span><i>' + t.when + '</i></button>'; }).join('') : '<p class="zv-none">Nothing here.</p>') + '</div></div>';
    if (S.thread) pane = chatPane(by(S.thread));
    else pane = '<section class="zv-hello"><span>' + ic('chat') + '</span><h4>Good morning, ' + first(ME.name) + '</h4><p>Here’s what’s waiting. Pick a conversation to jump in.</p><div><button type="button" data-cfilter="unread">' + ic('mail') + '<span><b>Unread messages</b><em>Replies waiting on you</em></span><b>' + un + '</b>' + ic('right') + '</button><button type="button" data-go="automations">' + ic('clock') + '<span><b>Automations scheduled</b><em>Texts Zerva will send for you</em></span><b>3</b>' + ic('right') + '</button><button type="button" data-cfilter="unassigned">' + ic('person') + '<span><b>Unassigned conversations</b><em>No recruiter yet</em></span><b>' + unas + '</b>' + ic('right') + '</button></div></section>';
    return '<div class="zv-title"><h3>Conversations</h3></div>' + convTabs() + '<div class="zv-inbox' + (S.thread ? ' has-thread' : '') + '">' + list + '<div class="zv-pane">' + (S.thread ? '<button type="button" class="zv-back" data-thread="">' + ic('left') + 'All conversations</button>' : '') + pane + '</div></div>';
  }
  const convTabs = () => '<div class="zv-seg is-tabs" role="group" aria-label="Conversations view"><button type="button" data-conv="messages" aria-pressed="' + (S.conv === 'messages') + '">Messages</button><button type="button" data-conv="calls" aria-pressed="' + (S.conv === 'calls') + '">' + ic('phone') + 'Call Log</button></div>';

  /* ---------- reporting ---------- */
  function donut(parts, total, label) {
    let off = 0; const C = 2 * Math.PI * 42;
    return '<svg class="zv-donut" viewBox="0 0 100 100" role="img" aria-label="' + parts.map((p) => p[0] + ' ' + p[1]).join(', ') + '"><circle cx="50" cy="50" r="42" class="zv-dtrack"/>' + parts.map((p) => { const len = total ? p[1] / total * C : 0, s = '<circle cx="50" cy="50" r="42" class="is-' + p[2] + '" stroke-dasharray="' + Math.max(0, len - 1.2).toFixed(2) + ' ' + (C - Math.max(0, len - 1.2)).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '"/>'; off += len; return s; }).join('') + '<text x="50" y="50" class="zv-dn">' + total + '</text><text x="50" y="64" class="zv-dl">' + label + '</text></svg>';
  }
  const legend = (parts, total) => '<ul class="zv-lg">' + parts.map((p) => '<li class="is-' + p[2] + '"><i></i><span>' + p[0] + '</span><b>' + p[1] + '</b><em>' + (total ? Math.round(p[1] / total * 100) : 0) + '%</em></li>').join('') + '</ul>';
  function overview() {
    const n = numbers(S.range), pct = n.pct;
    const mix = [['Hired', n.hires, 'green'], ['In progress', n.progress, 'violet'], ['Unresponsive', n.quiet, 'amber'], ['Rejected', n.rejected, 'red']];
    const k = S.rround === 'first' ? 0.62 : S.rround === 'second' ? 0.38 : 1, rr = (v) => Math.round(v * k);
    const act = [['Accepted', rr(n.acc), 'green'], ['Rejected', rr(n.rej), 'red'], ['No-show', rr(n.ns), 'amber'], ['Awaiting outcome', rr(n.wait), 'violet']], actT = act.reduce((a, b) => a + b[1], 0);
    const stages = [[n.entered, 'Entered', pct(n.first, n.entered) + '% advanced', 'violet'], [n.first, 'First Round', pct(n.second, n.first) + '% advanced', 'violet2'], [n.second, 'Second Round', pct(n.hires, n.second) + '% advanced', 'pink'], [n.hires, 'Hires (cohort)', '', 'green']];
    const maxDrop = Math.max.apply(null, n.drops.map((d) => d[2])) || 1;
    return head('Reporting', 'Recruitment Report', 'A full view of your hiring flow: pipeline, interviews, and outcomes across every stage.') + '<div class="zv-tools is-end">' + rangeSel() + '</div>' +
      '<p class="zv-lede"><b>' + n.entered + ' applicants</b> came in. <b>' + pct(n.first, n.entered) + '%</b> reached a first round and <b class="is-green">' + n.hires + ' of them were hired.</b></p>' +
      '<div class="zv-r21"><section class="zv-card"><h4>Pipeline by stage</h4><p class="zv-sub">How candidates who entered in this period progressed through each round.</p><div class="zv-pipe">' + stages.map((s) => '<div class="is-' + s[3] + '"><i></i><b>' + s[0] + '</b><span>' + s[1] + '</span><em>' + s[2] + '</em></div>').join('') + '</div></section>' +
      '<section class="zv-card"><h4>Outcome mix</h4><div class="zv-dwrap">' + donut(mix, n.entered, 'TOTAL') + legend(mix, n.entered) + '</div></section></div>' +
      '<section class="zv-card"><h4>Weekly scoreboard</h4><p class="zv-sub">Week of Jan 10 to Jan 16</p><div class="zv-scw"><div class="zv-score">' + SCORE.map((g) => '<div class="zv-sg is-' + g[1] + '" style="--n:' + g[2].length + '"><p>' + g[0] + '</p><div>' + g[2].map((c) => '<span><em>' + c[0] + '</em><b>' + c[1] + '</b><i>' + c[2] + '</i><i>' + (typeof c[1] === 'number' ? Math.max(0, c[2] - c[1]) : '–') + '</i></span>').join('') + '</div></div>').join('') + '</div><p class="zv-scl"><span>This week</span><span>Goal</span><span>To go</span></p></div></section>' +
      '<div class="zv-three"><div class="is-green"><b>' + n.hires + '</b><p>Hired this period<em>accepted an offer in this period</em></p></div><div class="is-amber"><b>' + n.quiet + '</b><p>Unresponsive<em>dropped out of contact</em></p></div><div class="is-red"><b>0</b><p>Fired<em>terminated in this period</em></p></div></div>' +
      '<div class="zv-r11"><section class="zv-card"><div class="zv-chd"><div><h4>Interview activity</h4><p class="zv-sub">Interviews booked on the calendar in this period and how they turned out.</p></div><div class="zv-seg" role="group" aria-label="Rounds shown">' + [['all', 'All rounds'], ['first', '1st Round'], ['second', '2nd Round']].map((r) => '<button type="button" data-rround="' + r[0] + '" aria-pressed="' + (S.rround === r[0]) + '">' + r[1] + '</button>').join('') + '</div></div><div class="zv-dwrap">' + donut(act, actT, 'BOOKED') + legend(act, actT) + '</div></section>' +
      '<section class="zv-card"><h4>Conversion rates</h4><p class="zv-sub">Quick health checks on the funnel.</p><ul class="zv-rates">' + n.rates.map((r) => '<li><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14"/><circle cx="18" cy="18" r="14" class="is-' + r[3] + '" stroke-dasharray="' + (r[2] * 0.88).toFixed(1) + ' 88"/></svg><p><b>' + r[0] + '</b><em>' + r[1] + '</em></p><b>' + r[2] + '%</b></li>').join('') + '</ul></section></div>' +
      '<section class="zv-card"><h4>Applicants by job title</h4><p class="zv-sub">Who came in this period under each job title, and how many of them were hired.</p><p class="zv-lede is-sm"><b>' + n.jobs[0][0] + '</b> brings in the most people.</p><div class="zv-jobs">' + n.jobs.map((j) => '<div><p>' + j[0] + '</p><div><span><b>' + j[1] + '</b>entered</span>' + ic('arrow') + '<span><b>' + j[2] + '</b>hired</span></div><em>' + pct(j[2], j[1]) + '% hire rate</em></div>').join('') + '</div></section>' +
      '<section class="zv-card"><h4>Where candidates dropped out</h4><p class="zv-sub">Each stage of the journey, shaded by how many candidates left there.</p><div class="zv-drops">' + n.drops.map((d) => '<div style="--h:' + (d[2] / maxDrop).toFixed(2) + '"><b>' + d[2] + '</b><span>' + d[0] + '</span><em>' + d[1] + '</em></div>').join('') + '</div></section>';
  }
  function messaging() {
    const n = numbers(S.range), pct = n.pct, tagged = n.calls.reduce((a, b) => a + b[1], 0), calls = n.calls.concat([['Untagged', Math.max(0, n.dials - tagged), 'grey']]);
    return head('Reporting', 'Messaging Report', 'Outreach volume across SMS and email, and which templates are doing the work.') + '<div class="zv-tools is-end">' + rangeSel() + '</div>' +
      '<p class="zv-lede"><b>' + (n.sms + n.mail) + ' messages</b> out, <b>' + (n.smsIn + n.mailIn) + ' replies</b> back. <b>' + n.dials + ' dials</b> · <b>' + n.called + ' people called</b> · <b class="is-green">' + n.reached + ' reached.</b></p>' +
      '<div class="zv-ch3"><section class="zv-card"><h4><span class="zv-ct is-violet">' + ic('chat') + '</span>SMS</h4><p class="zv-big"><b>' + n.sms + '</b>sent</p><p><b>' + n.smsIn + '</b> received</p></section><section class="zv-card"><h4><span class="zv-ct is-pink">' + ic('mail') + '</span>Email</h4><p class="zv-big"><b>' + n.mail + '</b>sent</p><p><b>' + n.mailIn + '</b> received</p></section><section class="zv-card"><h4><span class="zv-ct is-green">' + ic('phone') + '</span>Calls</h4><p class="zv-big"><b>' + n.dials + '</b>dials</p><p><b>' + n.called + '</b> people called · <b class="is-green">' + n.reached + '</b> reached</p><p class="zv-dimp">' + pct(n.reached, n.called) + '% answer rate</p></section></div>' +
      '<div class="zv-rel"><p><span><b>' + pct(n.fromTpl, n.fromTpl + n.scratch) + '%</b> template reliance</span><span><b>' + n.fromTpl + '</b> from templates · <b>' + n.scratch + '</b> written from scratch · Most used: <b>Interview reminder</b></span></p><div class="zv-track is-green"><span style="width:' + pct(n.fromTpl, n.fromTpl + n.scratch) + '%"></span></div></div>' +
      '<section class="zv-card"><h4><span class="zv-ct is-green">' + ic('phone') + '</span>Calls</h4><p class="zv-sub">Outbound and inbound calls handled through Zerva this period, with recruiter-confirmed outcomes.</p><div class="zv-callrep"><div class="zv-dwrap">' + donut(calls, n.dials, 'CALLS') + legend(calls, n.dials) + '</div><div class="zv-stats6">' + [[n.dials, 'Dials', ''], [pct(n.reached, n.called) + '%', 'Answer rate', 'green'], [n.inbound, 'Inbound', ''], [n.calls[3][1], 'Check-ins', ''], ['2%', 'Bad numbers', ''], [pct(calls[4][1], n.dials) + '%', 'Untagged', '']].map((s) => '<p><b class="is-' + s[2] + '">' + s[0] + '</b>' + s[1] + '</p>').join('') + '</div></div></section>';
  }

  /* ---------- team tracker ---------- */
  function team() {
    const seg = '<div class="zv-seg is-tabs" role="group" aria-label="Team Tracker view">' + [['teams', 'Teams'], ['people', 'People'], ['performance', 'Performance'], ['tree', 'Team Tree']].map((t) => '<button type="button" data-team="' + t[0] + '" aria-pressed="' + (S.team === t[0]) + '">' + t[1] + '</button>').join('') + '</div>';
    let body;
    const L = ['Int', 'Off', 'Acc', 'Show', 'Prom'];
    if (S.team === 'teams') body = '<div class="zv-teams">' + TEAMS.map((t) => '<button type="button" class="zv-team" data-perf="' + t.id + '"><b>' + t.name + '</b><span class="zv-led"><i>' + initials(t.lead) + '</i>Led by ' + t.lead + ' · ' + (1 + t.direct.length + t.subs.reduce((a, s) => a + 1 + s[1].length, 0)) + ' members</span><span class="zv-pct">' + Math.round(t.n[2] / t.n[1] * 100) + '%</span><em>offers accepted · ' + t.n[2] + ' of ' + t.n[1] + '</em><span class="zv-five">' + t.n.map((v, i) => '<span><b>' + v + '</b>' + L[i] + '</span>').join('') + '</span></button>').join('') + '<div class="zv-team is-loose"><b>Unassigned</b><span class="zv-led">Not on a team</span><span class="zv-pct">' + LOOSE.length + '</span><em>members unassigned</em></div></div>';
    else if (S.team === 'people') body = '<div class="zv-table is-people"><div class="zv-th"><span>Name</span><span>Team</span><span>Role</span><span>Interviews</span><span>Accepted</span><span>New hires</span><span>Promoted</span><span>Since</span></div>' + PEOPLE.map((p) => '<div class="zv-tr"><span class="zv-pn"><i class="zv-av">' + initials(p[0]) + '</i><b>' + p[0] + '</b></span><span>' + p[1] + '</span><span class="zv-dimc">' + p[2] + '</span><span>' + p[3] + '</span><span' + (p[4] ? '' : ' class="zv-dimc"') + '>' + (p[4] || 'No offers') + '</span><span>' + p[5] + '</span><span><i class="zv-box' + (p[6] ? ' is-on' : '') + '">' + (p[6] ? ic('check') : '') + '</i></span><span class="zv-dimc">' + p[7] + '</span></div>').join('') + '</div>';
    else if (S.team === 'performance') {
      const t = TEAMS.find((x) => x.id === S.perf), B = ['Interviews', 'Offered', 'Accepted', 'Showed', 'Promoted'];
      body = '<div class="zv-tools"><label class="zv-fld">Team<select data-perfsel aria-label="Team">' + TEAMS.map((x) => '<option value="' + x.id + '"' + (x.id === S.perf ? ' selected' : '') + '>' + x.name + '</option>').join('') + '</select></label></div><section class="zv-card"><p class="zv-sub">' + t.name + ' · all time</p><div class="zv-tri">' + t.n.map((v, i) => '<div style="--i:' + i + '"><span>' + B[i] + '</span><b>' + v + '</b></div>').join('') + '</div><div class="zv-conv">' + [0, 1, 2, 3].map((i) => '<div><p>' + B[i] + ' → ' + B[i + 1] + '</p><b>' + Math.round(t.n[i + 1] / t.n[i] * 100) + '%</b><em>' + t.n[i + 1] + ' of ' + t.n[i] + '</em></div>').join('') + '</div></section>';
    } else body = '<div class="zv-tree">' + TEAMS.map((t) => '<div class="zv-tbox"><p>' + t.name + '</p><div class="zv-lead"><i>' + initials(t.lead) + '</i><span><b>' + t.lead + '</b>' + t.name + '</span></div><div class="zv-kids">' + t.subs.map((s) => '<div><div class="zv-sub2"><b>' + s[0] + '</b>Sub-lead</div><ul>' + s[1].map((r) => '<li>' + r + '</li>').join('') + '</ul></div>').join('') + '<div><div class="zv-sub2 is-dash"><b>Reports to ' + first(t.lead) + '</b></div><ul>' + t.direct.map((r) => '<li>' + r + '</li>').join('') + '</ul></div></div></div>').join('') + '<div class="zv-tbox is-dash"><p>Unassigned</p><div class="zv-sub2 is-dash"><b>Unassigned</b>' + LOOSE.length + ' members</div><ul>' + LOOSE.map((r) => '<li>' + r + '</li>').join('') + '</ul></div></div>';
    return head('HR', 'Team Tracker', '') + seg + body;
  }

  /* ---------- onboarding ---------- */
  function onboarding() {
    const tabs = [['progress', 'In progress'], ['compliant', 'Compliant'], ['left', 'Didn’t finish']], list = ONB.filter((o) => o.tab === S.onb), weeks = [];
    list.forEach((o) => { if (weeks.indexOf(o.wk) < 0) weeks.push(o.wk); });
    return '<div class="zv-title"><h3>Onboarding</h3></div><div class="zv-utabs" role="group" aria-label="Onboarding status">' + tabs.map((t) => '<button type="button" data-onb="' + t[0] + '" aria-pressed="' + (S.onb === t[0]) + '">' + t[1] + '<b>' + ONB.filter((o) => o.tab === t[0]).length + '</b></button>').join('') + '</div>' +
      '<div class="zv-table is-onb"><div class="zv-th"><span>Name</span><span>Starts</span><span>Leader</span><span>Paperwork</span>' + STEPS.map((s) => '<span>' + s + '</span>').join('') + '</div>' +
      (list.length ? weeks.map((w) => '<p class="zv-gr">' + ic('down') + '<span>' + w + ' · ' + list.filter((o) => o.wk === w).length + '</span></p>' + list.filter((o) => o.wk === w).map((o) => { const i = ONB.indexOf(o); return '<div class="zv-tr"><span class="zv-on"><b>' + o.n + '</b></span><span>' + o.start + '</span><span>' + (o.lead || '–') + '</span><span class="zv-paper is-' + o.paper.toLowerCase() + '">' + o.paper + '</span>' + o.s.map((v, j) => '<span data-l="' + STEPS[j] + '"><button type="button" class="zv-stp is-' + v + '" data-step="' + i + ':' + j + '" aria-label="' + STEPS[j] + ' for ' + o.n + ': ' + ['not started', 'in progress', 'done'][v] + '">' + (v === 2 ? ic('check') : '') + '</button></span>').join('') + '</div>'; }).join('')).join('') : '<div class="zv-empty"><b>No one here</b><span>New hires show up here as their paperwork moves.</span></div>') + '</div>';
  }

  /* ---------- automations ---------- */
  function automations() {
    const sent = AUTOS.reduce((a, x) => a + (x.on ? x.sent : 0), 0);
    return '<div class="zv-title"><div><h3>Automations</h3><p class="zv-sub">Zerva texts and emails people for you at the right moment. Pick one, choose what it says, done.</p></div></div>' +
      '<p class="zv-astats"><span>Messages sent this week <b>' + sent + '</b></span><span>Scheduled in next 24h <b>' + (AUTOS[4].on ? 3 : 0) + '</b></span><span>Time saved <b>' + Math.round(sent * 1.5) + ' min</b></span></p><p class="zv-k">Your automations · ' + AUTOS.length + '</p><div class="zv-autos">' +
      AUTOS.map((a, i) => '<div class="zv-auto' + (S.auto === i ? ' is-open' : '') + '"><div class="zv-arow"><span class="zv-ct">' + ic(a.i) + '</span><p><b>' + a.n + '</b>' + a.ch.map((c) => ic(c)).join('') + '<em>' + (a.on ? 'On' + (a.how ? ' · ' + a.how : '') : 'Off') + '</em></p><button type="button" class="zv-tog" role="switch" data-auto="' + i + '" aria-checked="' + a.on + '" aria-label="' + esc(a.n) + '"><i></i></button><button type="button" class="zv-car" data-autoopen="' + i + '" aria-expanded="' + (S.auto === i) + '" aria-label="Details for ' + esc(a.n) + '">' + ic('down') + '</button></div>' +
        (S.auto === i ? '<div class="zv-adet"><p>' + a.d + '</p><p class="zv-dimp">Sent ' + (a.on ? a.sent : 0) + ' texts this week</p>' + [a.t, a.t2].filter(Boolean).map((t) => '<div class="zv-atpl"><span>' + ic('check') + '</span><b>' + t[0] + '</b><em>Text: ' + t[1] + '</em></div>').join('') + '</div>' : '') + '</div>').join('') + '</div>';
  }

  /* ---------- calendar: January 2027 (the 1st is a Friday) ---------- */
  function calendar() {
    const cells = [];
    for (let i = 0; i < 42; i++) { const d = i - 4; cells.push(d < 1 ? [27 + i, 0] : d > 31 ? [d - 31, 0] : [d, 1]); }
    const hour = (t) => (parseInt(t, 10) % 12) + (/PM/.test(t) ? 12 : 0);
    const ev = (d) => live().filter((p) => p.when && p.when[0] === d && p.stage !== 'new').sort((a, b) => hour(a.when[1]) - hour(b.when[1]));
    return head('Schedule', 'Calendar', 'All scheduled interviews across funnels.') + '<div class="zv-tools is-end"><span class="zv-month">January 2027</span></div>' +
      '<div class="zv-cal"><div class="zv-dow">' + ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => '<span>' + d + '</span>').join('') + '</div><div class="zv-grid">' + cells.map((c, i) => '<div class="' + (c[1] ? '' : 'is-out') + (c[1] && c[0] === 11 ? ' is-today' : '') + (c[1] && ev(c[0]).length ? ' has-ev' : '') + '"><b data-d="' + ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i % 7] + '">' + c[0] + '</b>' + (c[1] ? ev(c[0]).map((p) => '<button type="button" class="is-' + STG[p.stage].c + '" data-open="' + p.id + '">' + p.when[1].replace(':00', '') + ' · ' + p.name + '</button>').join('') : '') + '</div>').join('') + '</div></div>' +
      '<p class="zv-legend is-cal"><span class="is-blue">First Round</span><span class="is-violet">Second Round</span><span class="is-green">Orientation</span></p>';
  }

  /* ---------- tools: lists, unresponsive, duplicates ---------- */
  const LISTS = [
    { id: 'l0', name: 'May 2027 Grads', dot: 'green', desc: 'Graduating in May. Follow up after finals.', rows: [['Nina Patel', 'Jan 9', 'May 10, 2027', 'Can talk after finals week'], ['Sofia Marin', 'Jan 10', 'May 17, 2027', 'Wants a summer start'], ['Hannah Cole', 'Jan 5', 'Jun 1, 2027', 'Has a friend who is interested too']] },
    { id: 'l1', name: 'Call back in spring', dot: 'blue', desc: 'Not ready now, asked us to check back.', rows: [['Marcus Hale', 'Jan 5', 'Mar 15, 2027', 'Finishing a seasonal job first'], ['Kayla Dunn', 'Jan 6', 'Mar 22, 2027', 'Moving in February']] }
  ];
  const QUIET = [['Devon Hart', 'devon.hart@example.com', '(555) 010-0181', 'Indeed', 'Dec 28, 2026'], ['Lena Brooks', 'lena.brooks@example.com', '(555) 010-0182', 'Indeed', 'Dec 28, 2026'], ['Omar Reid', 'omar.reid@example.com', '(555) 010-0183', 'Manual', 'Dec 14, 2026'], ['Tess Nolan', 'tess.nolan@example.com', '(555) 010-0184', 'Website', 'Dec 14, 2026']];
  const DUPES = [
    { id: 'd0', why: 'Applied twice', title: 'Maya Lin', line: 'Maya applied twice on the same day', when: 'Applied Jan 10', tab: 'look', story: [['Jan 10', 'Maya Lin applied through ZipRecruiter', 'New Applicants'], ['Jan 10', 'Maya Lin applied through Indeed', 'New Applicants']] },
    { id: 'd1', why: 'Shared phone', title: 'Tyler Reed and Jenna Reed', line: 'Same phone, different names. They may be two people sharing a phone', when: 'Applied Jan 8', tab: 'look', story: [['Jan 8', 'Tyler Reed was added by a teammate', 'New Applicants'], ['Jan 9', 'Jenna Reed came in through another source', 'New Applicants']] },
    { id: 'd2', why: 'New contact info', title: 'Priya Shah', line: 'New email this time. Same phone as their December entry', when: 'Applied Jan 8', tab: 'look', story: [['Dec 2', 'Priya Shah applied through Indeed', 'Unresponsive'], ['Jan 8', 'Priya Shah applied again with a new email', 'New Applicants']] },
    { id: 'd3', why: 'Previously deleted', title: 'Dale Mercer', line: 'Deleted and added again on Jan 5', when: 'Applied Jan 5', tab: 'look', story: [['Nov 18', 'Dale Mercer was added by a teammate', 'Recently Deleted'], ['Jan 5', 'Dale Mercer came in through another source', 'New Applicants']] },
    { id: 'd4', why: 'Shared phone', title: 'Ivy Santos and Rosa Santos', line: 'Same phone, different names. They may be two people sharing a phone', when: 'Applied Dec 27', tab: 'kept', story: [['Dec 27', 'Ivy Santos applied through a referral', 'Second Round'], ['Dec 27', 'Rosa Santos applied through a referral', 'New Applicants']] },
    { id: 'd5', why: 'Applied twice', title: 'Ethan Ross', line: 'Ethan applied twice in the same week', when: 'Applied Dec 26', tab: 'merged', story: [['Dec 26', 'Ethan Ross applied through ZipRecruiter', 'Second Round'], ['Dec 28', 'Ethan Ross applied through Indeed', 'Merged']] }
  ];
  const DTABS = [['look', 'Needs a look'], ['kept', 'Kept separate'], ['merged', 'Merged']];
  function lists() {
    const l = LISTS.find((x) => x.id === S.list) || LISTS[0];
    return '<div class="zv-title"><h3>Lists</h3></div><div class="zv-ltabs" role="group" aria-label="Lists">' + LISTS.map((x) => '<button type="button" data-list="' + x.id + '" aria-pressed="' + (x.id === l.id) + '"><i class="is-' + x.dot + '"></i>' + esc(x.name) + '<b>' + x.rows.length + '</b></button>').join('') + '<button type="button" class="is-new" data-newlist>' + ic('plus') + 'New list</button></div>' +
      '<div class="zv-lhead"><div><h4><i class="is-' + l.dot + '"></i>' + esc(l.name) + '</h4><p class="zv-sub">' + l.desc + '</p><p class="zv-lchips"><span>Also in the funnel</span><span>Whole office</span><span>' + l.rows.length + ' ' + (l.rows.length === 1 ? 'person' : 'people') + '</span></p></div><button type="button" class="zv-btn is-solid" data-addp>' + ic('plus') + 'Add people</button></div>' +
      '<div class="zv-table is-list"><div class="zv-th"><span>Name</span><span>Contact</span><span>Owner</span><span>Added</span><span>Follow up</span><span>Note</span></div>' + (l.rows.length ? '<p class="zv-gr"><b>Later</b><span>' + l.rows.length + '</span></p>' + l.rows.map((r) => { const p = named(r[0]); return '<div class="zv-tr"><span class="zv-pn"><i class="zv-av is-violet">' + initials(r[0]) + '</i><button type="button" class="zv-lname" data-open="' + p.id + '"><b>' + r[0] + '</b><em>from ' + STG[p.stage].label + '</em></button></span><span class="zv-acts is-in"><button type="button" data-call="' + esc(r[0]) + '" aria-label="Call ' + esc(r[0]) + '">' + ic('phone') + '</button><button type="button" data-text="' + p.id + '" aria-label="Text ' + esc(r[0]) + '">' + ic('chat') + '</button></span><span>' + owner(p) + '</span><span class="zv-dimc">' + r[1] + '</span><span><i class="zv-date">' + r[2] + '</i></span><span class="zv-note">' + esc(r[3]) + '</span></div>'; }).join('') : '<div class="zv-empty"><b>No one on this list yet</b><span>Add people to follow up with them later.</span></div>') + '</div>';
  }
  function unresponsive() {
    return '<div class="zv-title"><div><h3>Unresponsive</h3><p class="zv-sub">People who stopped answering. Nothing is deleted: bring anyone back when they reply.</p></div></div><div class="zv-tools"><label class="zv-search">' + ic('search') + '<input type="text" data-q placeholder="Search by name..." aria-label="Search this list" autocomplete="off"></label></div>' +
      '<div class="zv-table is-quiet"><div class="zv-th"><span>Name</span><span>Email</span><span>Phone</span><span>Source</span><span>Marked</span><span></span></div>' + (QUIET.length ? QUIET.map((q, i) => '<div class="zv-tr" data-name="' + esc(q[0].toLowerCase()) + '"><span class="zv-qn"><i>' + ic('clock') + '</i><b>' + q[0] + '</b></span><span class="zv-dimc">' + q[1] + '</span><span>' + q[2] + '</span><span>' + q[3] + '</span><span class="zv-dimc">' + q[4] + '</span><span><button type="button" class="zv-btn" data-back="' + i + '">Bring back</button></span></div>').join('') : '<div class="zv-empty"><b>No one is unresponsive</b><span>Everyone you have reached out to is still in the funnel.</span></div>') + '</div>';
  }
  function duplicates() {
    const list = DUPES.filter((d) => d.tab === S.dtab);
    return '<div class="zv-title"><div><h3>Duplicates</h3><p class="zv-sub">When the same person shows up twice, you decide. Nothing is merged or deleted on its own.</p></div></div><div class="zv-seg is-tabs" role="group" aria-label="Duplicates shown">' + DTABS.map((t) => '<button type="button" data-dtab="' + t[0] + '" aria-pressed="' + (S.dtab === t[0]) + '">' + t[1] + ' (' + DUPES.filter((d) => d.tab === t[0]).length + ')</button>').join('') + '</div>' +
      '<div class="zv-dlist">' + (list.length ? list.map((d) => '<div class="zv-dup"><span class="zv-chip is-violet">' + d.why + '</span><p><b>' + d.title + '</b><em>' + d.line + '</em></p><span class="zv-dimc">' + d.when + '</span><button type="button" class="zv-link" data-dup="' + d.id + '">See their story</button></div>').join('') : '<div class="zv-empty"><b>Nothing here</b><span>Duplicates you decide on show up under the other two tabs.</span></div>') + '</div>';
  }
  function dupDrawer() {
    if (!S.dup) return '';
    const d = DUPES.find((x) => x.id === S.dup);
    return '<div class="zv-scrim" data-close></div><aside class="zv-drawer" role="dialog" aria-modal="true" aria-label="' + esc(d.title) + '"><header><span class="zv-chip is-violet">' + d.why + '</span><button type="button" class="zv-x" data-close aria-label="Close">' + ic('x') + '</button><h4>' + d.title + '</h4><p class="zv-sub">' + d.line + '.</p></header><p class="zv-k">Their story with you</p><ol class="zv-story">' + d.story.map((s, i) => '<li class="' + (i === d.story.length - 1 ? 'is-now' : '') + '"><b>' + s[0] + '</b><span>' + s[1] + '</span><em>' + s[2] + '</em></li>').join('') + '</ol>' +
      (d.tab === 'look' ? '<p class="zv-sub">Nothing is deleted. All ' + d.story.length + ' entries stay in this history.</p><div class="zv-dbtns"><button type="button" class="zv-btn is-keep" data-dupdo="kept">Keep as two people</button><button type="button" class="zv-btn" data-dupdo="merged">Same person, merge</button></div>' : '<p class="zv-sub">' + (d.tab === 'kept' ? 'You kept these as two people.' : 'You merged these into one person.') + ' Nothing was deleted.</p><div class="zv-dbtns"><button type="button" class="zv-btn" data-dupdo="look">Undo</button></div>') + '</aside>';
  }

  /* ---------- drawing and events ---------- */
  let toastT;
  function toast(msg) { let t = win.querySelector('.sw-toast'); if (!t) { t = document.createElement('p'); t.className = 'sw-toast'; t.setAttribute('role', 'status'); win.appendChild(t); } t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2800); }
  const SCREENS = { dashboard: dashboard, conversations: conversations, new: () => stagePage('new'), first: () => stagePage('first'), second: () => stagePage('second'), hire: () => stagePage('hire'), lists: lists, automations: automations, unresponsive: unresponsive, duplicates: duplicates, onboarding: onboarding, team: team, overview: overview, messaging: messaging, calendar: calendar };
  let lastScreen = '';
  function draw(keep) {
    const main = root.querySelector('[data-main]'), y = main && lastScreen === S.screen ? main.scrollTop : 0;
    root.innerHTML = shell(SCREENS[S.screen]()) + card() + dupDrawer();
    lastScreen = S.screen;
    const m2 = root.querySelector('[data-main]'); if (m2) m2.scrollTop = y;
    tryEl.textContent = NAV.find((n) => n[0] === S.screen)[4]; syncGuide();
    root.querySelectorAll('[data-msgs]').forEach((m) => { m.scrollTop = m.scrollHeight; });
    if (keep) { const f = root.querySelector(keep); if (f) f.focus({ preventScroll: true }); }
  }
  function go(screen, focus) { S.screen = screen; S.dup = null; S.open = null; S.chat = false; S.tpl = false; S.drawer = false; if (screen !== 'conversations') S.thread = null; draw(focus || '[data-go="' + screen + '"]'); }
  function openCard(id, focus) { const p = by(id); S.open = id; S.ctab = p.stage === 'new' ? 'profile' : 'round'; S.chat = false; S.tpl = false; draw(focus || '.zv-x'); }
  function closeCard() { if (S.dup) { const d = S.dup; S.dup = null; draw('[data-dup="' + d + '"]'); return; } const id = S.open; S.open = null; S.chat = false; S.tpl = false; draw('[data-open="' + id + '"]'); }
  function note(p, icon, text) { p.log.push([icon, text, 'Just now']); }
  function send(id, text) {
    const p = by(id);
    if (!T[id]) T[id] = { unread: false, when: 'Now', msgs: [] };
    T[id].msgs.push([1, text, 'Just now']); T[id].when = 'Now'; note(p, 'chat', 'Text sent by ' + ME.name + '.'); S.tpl = false; draw('.zv-compose textarea');
    if (S.replied[id]) return; S.replied[id] = true;
    setTimeout(() => { T[id].msgs.push([0, 'Sounds good, thank you!', 'Just now']); const seen = (S.open === id && S.chat) || (S.screen === 'conversations' && S.thread === id && !S.open); T[id].unread = !seen; draw(seen ? '.zv-compose textarea' : null); }, 1600);
  }
  function move(p, to) {
    p.stage = to; p.since = 'Just now'; p.when = null; p.loop = 0;
    p.sub = to === 'hire' ? 'needs' : 'scheduled'; if (to === 'second') p.offer = 'Pending';
    note(p, 'arrow', 'Moved to ' + STG[to].label + ' by ' + ME.name + '.');
    if (to === 'hire' && !ONB.some((o) => o.n === p.name)) ONB.push({ n: p.name, start: 'Not set', lead: '', paper: 'Send', s: [0, 0, 0, 0, 0, 0], wk: 'Week of Jan 18', tab: 'progress' });
    S.tab[to] = p.sub; S.ctab = 'round';
    toast(p.name + ' moved to ' + STG[to].label + '.');
  }
  root.addEventListener('click', (e) => {
    const t = e.target.closest('button,[data-close]'); if (!t || !root.contains(t)) return;
    const d = t.dataset;
    if ('drawer' in d) { S.drawer = !S.drawer; draw('[data-drawer]'); }
    else if (d.found) { root.querySelector('[data-find]').value = ''; openCard(d.found); }
    else if (d.go) { if (d.tab) S.tab[d.go] = d.tab; go(d.go); }
    else if (d.fview) { S.fview = d.fview; draw('[data-fview="' + d.fview + '"]'); }
    else if (d.tab) { S.tab[S.screen] = d.tab; draw('[data-tab="' + d.tab + '"]'); }
    else if (d.open) openCard(d.open);
    else if ('close' in d) closeCard();
    else if (d.ctab) { S.ctab = S.ctab === 'activity' && d.ctab === 'activity' ? 'profile' : d.ctab; draw('[data-ctab="' + d.ctab + '"]'); }
    else if ('chat' in d) { S.chat = !S.chat; S.tpl = false; if (S.chat && T[S.open]) T[S.open].unread = false; draw(S.chat ? '.zv-compose textarea' : '.zv-apbtns [data-chat]'); }
    else if (d.text) { const p = by(d.text); S.open = d.text; S.ctab = p.stage === 'new' ? 'profile' : 'round'; S.chat = true; S.tpl = false; if (T[d.text]) T[d.text].unread = false; draw('.zv-compose textarea'); }
    else if (d.call) toast('Sample data: no call is placed to ' + d.call + '.');
    else if (d.say) toast(d.say);
    else if (d.move) { const p = by(d.move); move(p, NEXT[p.stage]); draw('.zv-x'); }
    else if (d.hire) { move(by(d.hire), 'hire'); draw('.zv-x'); }
    else if (d.book) { const p = by(d.book); p.when = [15, '10:00 AM']; if (p.stage === 'hire') p.sub = 'booked'; S.tab[p.stage] = p.sub; note(p, 'cal', (p.stage === 'hire' ? 'Orientation' : 'Interview') + ' booked for ' + whenText(p) + '.'); toast('Booked for ' + whenText(p) + '.'); draw('.zv-x'); }
    else if (d.reject) { const p = by(d.reject); p.gone = true; S.open = null; S.chat = false; toast(p.name + ' marked as rejected.'); draw('[data-go="' + S.screen + '"]'); }
    else if ('tplmenu' in d) { S.tpl = !S.tpl; draw('[data-tplmenu]'); }
    else if (d.tpl) { const id = t.closest('form').dataset.send; S.tpl = false; draw(null); const ta = root.querySelector('.zv-compose textarea'); ta.value = TEMPLATES[+d.tpl][1](first(by(id).name)); ta.focus(); }
    else if (d.conv) { S.conv = d.conv; S.thread = null; draw('[data-conv="' + d.conv + '"]'); }
    else if (d.cfilter) { S.cfilter = d.cfilter; S.thread = null; draw('[data-cfilter="' + d.cfilter + '"]'); }
    else if ('thread' in d) { S.thread = d.thread || null; S.tpl = false; if (d.thread) T[d.thread].unread = false; draw(d.thread ? '.zv-compose textarea' : '.zv-thr'); }
    else if (d.calls) { S.calls = d.calls; draw('[data-calls="' + d.calls + '"]'); }
    else if (d.rround) { S.rround = d.rround; draw('[data-rround="' + d.rround + '"]'); }
    else if (d.team) { S.team = d.team; draw('[data-team="' + d.team + '"]'); }
    else if (d.perf) { S.perf = d.perf; S.team = 'performance'; draw('[data-team="performance"]'); }
    else if (d.onb) { S.onb = d.onb; draw('[data-onb="' + d.onb + '"]'); }
    else if (d.step) { const a = d.step.split(':'), o = ONB[+a[0]]; o.s[+a[1]] = (o.s[+a[1]] + 1) % 3; if (o.s.every((v) => v === 2)) { o.tab = 'compliant'; o.paper = 'Signed'; toast(o.n + ' is fully compliant.'); draw('[data-onb="progress"]'); } else { if (o.tab === 'compliant') o.tab = 'progress'; draw('[data-step="' + d.step + '"]'); } }
    else if (d.auto) { const a = AUTOS[+d.auto]; a.on = !a.on; if (a.on && !a.how) a.how = 'right away · text'; toast(a.n + (a.on ? ' is on.' : ' is off.')); draw('[data-auto="' + d.auto + '"]'); }
    else if (d.autoopen) { S.auto = S.auto === +d.autoopen ? null : +d.autoopen; draw('[data-autoopen="' + d.autoopen + '"]'); }
    else if (d.list) { S.list = d.list; draw('[data-list="' + d.list + '"]'); }
    else if ('newlist' in d) { if (LISTS.length < 4) { const id = 'l' + LISTS.length; LISTS.push({ id: id, name: 'New list ' + (LISTS.length - 1), dot: 'amber', desc: 'A new list. Add people to it.', rows: [] }); S.list = id; draw('[data-list="' + id + '"]'); } else toast('That is plenty of lists for a sample.'); }
    else if ('addp' in d) { const l = LISTS.find((x) => x.id === S.list), nx = live().find((p) => !l.rows.some((r) => r[0] === p.name)); l.rows.push([nx.name, 'Today', 'Feb 1, 2027', 'Added from the funnel']); toast(nx.name + ' added to ' + l.name + '.'); draw('[data-addp]'); }
    else if (d.back) { const q = QUIET.splice(+d.back, 1)[0]; P.push({ id: 'a' + P.length, name: q[0], stage: 'new', sub: '', owner: '', src: q[3], applied: 'Dec', since: 'Just now', when: null, loop: 0, offer: '', phone: q[2], email: q[1], log: [['arrow', 'Brought back from Unresponsive by ' + ME.name + '.', 'Just now']], gone: false }); toast(q[0] + ' is back in New Applicants.'); draw('[data-go="unresponsive"]'); }
    else if (d.dtab) { S.dtab = d.dtab; draw('[data-dtab="' + d.dtab + '"]'); }
    else if (d.dup) { S.dup = d.dup; draw('.zv-drawer .zv-x'); }
    else if (d.dupdo) { const x = DUPES.find((k) => k.id === S.dup); x.tab = d.dupdo; S.dup = null; toast(d.dupdo === 'kept' ? 'Kept as two people.' : d.dupdo === 'merged' ? 'Merged into one person. Nothing was deleted.' : 'Moved back to Needs a look.'); draw('[data-dtab="' + S.dtab + '"]'); }
    else if ('missed' in d) { S.missed = false; draw('[data-go="dashboard"]'); }
    else if ('remind' in d) { S.missed = false; S.reminder = 2; toast('Callback reminder set for today at 1:00 PM.'); draw('[data-go="dashboard"]'); }
  });
  root.addEventListener('change', (e) => {
    const t = e.target, d = t.dataset;
    if ('range' in d) { S.range = +t.value; draw('[data-range]'); }
    else if (d.loop) { const p = by(d.loop); p.loop = +t.value; note(p, 'clock', 'Loop set to ' + LOOPS[p.loop] + '.'); draw('[data-loop="' + d.loop + '"]'); }
    else if (d.sub) { const p = by(d.sub); p.sub = t.value; S.tab[p.stage] = p.sub; note(p, 'check', 'Marked as ' + t.options[t.selectedIndex].text + '.'); toast(p.name + ': ' + t.options[t.selectedIndex].text + '.'); draw('[data-sub="' + d.sub + '"]'); }
    else if ('perfsel' in d) { S.perf = t.value; draw('[data-perfsel]'); }
  });
  /* searching filters what is already on screen, so typing never loses its place */
  root.addEventListener('input', (e) => {
    const t = e.target, v = t.value.trim().toLowerCase();
    if ('q' in t.dataset) root.querySelectorAll('.zv-table [data-name]').forEach((r) => { r.hidden = v && r.dataset.name.indexOf(v) < 0; });
    else if ('find' in t.dataset) { const box = root.querySelector('[data-found]'), hits = v ? live().filter((p) => p.name.toLowerCase().indexOf(v) >= 0).slice(0, 6) : []; box.hidden = !v; box.innerHTML = hits.length ? hits.map((p) => '<li><button type="button" data-found="' + p.id + '"><b>' + p.name + '</b><em>' + STG[p.stage].label + '</em></button></li>').join('') : '<li class="zv-none">No one by that name.</li>'; }
  });
  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target, ta = f.querySelector('textarea'), v = ta ? ta.value.trim() : '';
    if (v && f.dataset.send) send(f.dataset.send, v);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (S.tpl) { S.tpl = false; draw('[data-tplmenu]'); } else if (S.open || S.dup) closeCard(); else if (S.drawer) { S.drawer = false; draw('[data-drawer]'); } else { const b = root.querySelector('[data-found]'); if (b) b.hidden = true; } }
    if (e.key === 'Enter' && !e.shiftKey && e.target.matches('.zv-compose textarea')) { e.preventDefault(); const v = e.target.value.trim(); if (v) send(e.target.closest('form').dataset.send, v); }
  });
  /* the jump buttons above the window */
  const guide = document.querySelector('[data-sw-guide="zerva"]');
  function syncGuide() { if (!guide) return; const cur = S.open ? 'applicant' : S.screen; guide.querySelectorAll('[data-jump]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.jump === cur))); }
  if (guide) guide.addEventListener('click', (e) => {
    const b = e.target.closest('[data-jump]'); if (!b) return;
    const k = b.dataset.jump; unhint();
    S.dup = null; S.open = null; S.chat = false; S.tpl = false; S.drawer = false; S.thread = null;
    if (k === 'applicant') { S.screen = 'new'; const p = inStage('new')[0]; if (p) { S.open = p.id; S.ctab = 'profile'; } } else S.screen = k;
    draw(null);
  });

  /* the first time the window scrolls into view, the menu lights up once to show it can be clicked */
  let hinted = false;
  const unhint = () => root.classList.remove('is-hint');
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((e) => { if (hinted || !e[0].isIntersecting) return; hinted = true; io.disconnect(); root.classList.add('is-hint'); setTimeout(unhint, 3400); }, { threshold: 0.35 }); io.observe(win); }
  win.addEventListener('pointerdown', unhint); win.addEventListener('keydown', unhint);
  draw();
})();
