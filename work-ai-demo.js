/* Automation & AI work page: the "See it in action" demo.
   A visitor picks a kind of business and either clicks through one real day, step by step, or
   presses Run it and watches it play. Each step shows three things: what the owner sees, what is
   running in the background (each line marked AI, Automation or both), and what happens without it.
   The last tab shows the pieces a custom build is made from.

   Once a day is started (Run it, or a click on a step) the big map tucks into a slim bar that stays
   pinned under the site header, so the steps and the Pause button stay in view while the panel is
   read. Lines that have not arrived yet show as quiet placeholder rows, and the next one has a ring
   that fills steadily until it lands, so it reads as "more is coming" and never as a slow page.

   Rules the copy follows, so keep them when editing:
   - the AI voice agent only answers when the owner does not pick up
   - people request a time, the owner approves it; nothing books itself
   - anything written for a customer is a draft the owner reads and sends
   - in recruiting nothing is screened, scored, ranked or filtered, and people make every decision */
(function () {
  'use strict';
  var root = document.querySelector('[data-wd]');
  if (!root) return;

  var ICON = {
    doc: 'M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5',
    list: 'M9 7h10 M9 12h10 M9 17h10 M5 7h.01 M5 12h.01 M5 17h.01',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    cal: 'M5 7h14v12H5z M5 10.6h14 M9 5v3.4 M15 5v3.4',
    layers: 'M12 4l8 4-8 4-8-4z M4 12l8 4 8-4 M4 16l8 4 8-4',
    split: 'M4 12h5 M9 12c4 0 4-6 8-6h3 M9 12c4 0 4 6 8 6h3 M17.5 3.5L20 6l-2.5 2.5 M17.5 15.5L20 18l-2.5 2.5',
    mic: 'M12 4a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-5 0v-5A2.5 2.5 0 0 1 12 4z M6.5 11.5a5.5 5.5 0 0 0 11 0 M12 17v3',
    db: 'M4 6.5h16v11H4z M4 10h16 M8 14h4',
    bell: 'M7 16.4h10l-1.2-2V11a3.8 3.8 0 0 0-7.6 0v3.4z M10.7 18.4a1.4 1.4 0 0 0 2.6 0',
    spark: 'M12 4l1.8 6.2L20 12l-6.2 1.8L12 20l-1.8-6.2L4 12l6.2-1.8z',
    phone: 'M8.5 4h7a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M11 17.4h2',
    user: 'M12 11.4a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 19c.6-3 3-4.8 6-4.8s5.4 1.8 6 4.8',
    team: 'M9 11a2.8 2.8 0 1 0 0-5.6A2.8 2.8 0 0 0 9 11z M3.5 18.5c.5-2.7 2.7-4.3 5.5-4.3s5 1.6 5.5 4.3 M16 10.6a2.4 2.4 0 1 0 0-4.8 M17 14.4c2 .4 3.2 1.8 3.6 4',
    pen: 'M5 19l1-4L16 5l3 3L9 18z M14 7l3 3',
    clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M12 8v4l3 2',
    play: 'M8 5l11 7-11 7z',
    pause: 'M7 5h3.6v14H7z M13.4 5H17v14h-3.6z'
  };
  function icon(k) { return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + ICON[k] + '"/></svg>'; }
  var TAG = { ai: 'AI', auto: 'Automation', both: 'AI + Automation' };
  /* the ring beside a line that is on its way: it fills once, steadily, and the line lands when it closes */
  var ARC = '<svg class="wd-arc" viewBox="0 0 22 22"><circle cx="11" cy="11" r="10.25"/></svg>', ARC_LEN = 64.4;
  function chip(t) { return t ? '<b class="wd-chip is-' + t + '">' + TAG[t] + '</b>' : ''; }

  /* One real day per kind of business. time + moment = what the owner sees; lines = what runs in
     the background ([who does it, what it does]); without = the same moment with no system. */
  var CASES = [
    { label: 'Home services', name: 'One job, start to finish',
      end: ['One job, start to finish.', 'You approved a time, sent a quote and sent one follow-up.', 'The system organized everything for you.'],
      steps: [
        { label: 'Missed call', icon: 'phone', time: '2:14 PM', moment: 'You’re on a job. A new customer calls and you can’t pick up.',
          lines: [['ai', 'If you don’t answer, a voice agent trained on your business picks up.'], ['ai', 'It gets their name, address and what’s wrong.'], ['ai', 'It asks them to text a photo, and tells them they’ll hear back shortly.']],
          without: 'Voicemail. They call the next company on the list.' },
        { label: 'Call summary', icon: 'doc', time: '2:17 PM', moment: 'Your phone buzzes once. The whole call is written up for you.',
          lines: [['ai', 'Writes a short summary of the call.'], ['auto', 'Creates the customer in your CRM and attaches the summary and photo.'], ['auto', 'Texts the customer your open times to choose from.']],
          without: 'Maybe you remember to call them back hours later. Maybe you don’t.' },
        { label: 'Your OK', icon: 'cal', time: '2:26 PM', moment: 'The customer picked Thursday at 9. It’s waiting for your OK.',
          lines: [['auto', 'Shows the customer only the times you’ve opened up.'], ['auto', 'Holds that slot so it can’t be double-booked. Nothing goes on your calendar until you approve.'], ['auto', 'Once you approve, texts the customer the confirmed time and who’s coming, and sets a reminder for the day before.']],
          without: 'Three rounds of phone tag to agree on a time, remembering to send the confirmation yourself, and a real chance of double-booking.' },
        { label: 'Job day', icon: 'team', time: 'Thursday, 7:30 AM', moment: 'You don’t have to brief anyone. Your tech already has the job.',
          lines: [['auto', 'Sent the customer their reminder yesterday.'], ['auto', 'Sends the address, call notes and photo to your tech’s phone, so they walk in with full context.']],
          without: 'A miscommunication with your tech. You find out that morning that nobody’s covering the job, or it starts late.' },
        { label: 'Visit notes', icon: 'list', time: 'Thursday, 11:05 AM', moment: 'The visit wraps up.',
          lines: [['ai', 'Turns the notes your tech jotted down into one organized summary: what they found and what it needs.'], ['auto', 'Sends it to you with the photos, ready to build the quote from.']],
          without: 'You write the quote from what the tech told you. They forgot two important details, and now you’ve misquoted the job.' },
        { label: 'Follow-up', icon: 'pen', time: 'Monday, 9:00 AM', moment: 'The customer hasn’t answered your quote. A follow-up is ready to send.',
          lines: [['auto', 'Notices the quote has gone three days with no reply.'], ['ai', 'Writes a short, friendly follow-up in your voice. You read it and tap send.']],
          without: 'The quote sits. You find it a month later, and you’ve lost the revenue because nobody knew where it stood.' }
      ] },
    { label: 'Real estate', name: 'One buyer, from first call to back in touch',
      end: ['One buyer, from first call to back in touch.', 'You approved a showing and made the follow-up.', 'The system organized everything for you.'],
      steps: [
        { label: 'Missed call', icon: 'phone', time: 'Sunday, 8:47 PM', moment: 'You’re at dinner and can’t talk. A call comes in about your listing.',
          lines: [['ai', 'If you let it ring out, your AI voice agent picks up.'], ['ai', 'It finds out what the call is about and collects their details.'], ['ai', 'It answers their questions about the listing from details you’ve approved, and tells them you’ll call back.']],
          without: 'You see the missed call the next morning. By then they’ve moved on to another agent.' },
        { label: 'Call summary', icon: 'doc', time: 'Sunday, 8:52 PM', moment: 'Your phone buzzes once. The call is written up and sorted for you.',
          lines: [['ai', 'Writes a short summary: which listing, their price range, their timing, and whether they’re pre-approved.'], ['ai', 'Sorts the call: a serious buyer, someone just browsing, or spam.'], ['auto', 'A serious buyer becomes a contact in your CRM, tagged to that listing. Spam and sales calls go to a separate list, out of your way.'], ['auto', 'Sends the buyer a link to request a showing time from your availability. It’s a request, not a booking.']],
          without: 'A missed call and a voicemail. You call back cold, with no idea if it’s a buyer or a sales pitch.' },
        { label: 'Your OK', icon: 'cal', time: 'Sunday, 9:05 PM', moment: 'They requested Tuesday at 5:30. It’s waiting for your OK.',
          lines: [['auto', 'Shows them only the times you’ve opened up.'], ['auto', 'Nothing goes on your calendar until you approve it, or you suggest another time.'], ['auto', 'Once you approve, texts them the confirmed time and address, and sets a reminder for the client and for you, so no one forgets.']],
          without: 'A day of back-and-forth texts to find a time, and a showing that overlaps another appointment.' },
        { label: 'Showing brief', icon: 'user', time: 'Tuesday, 5:00 PM', moment: 'You walk in knowing exactly who you’re meeting.',
          lines: [['auto', 'Reminded you both yesterday.'], ['ai', 'Sends you a one-screen brief: what they’re looking for, the questions they asked, and their timing.']],
          without: 'You’re scrolling back through your call log at the front door, trying to remember who this is and what they asked.' },
        { label: 'Voice note', icon: 'mic', time: 'Tuesday, 6:15 PM', moment: 'They like it, but they’re not ready for three months. You talk for 30 seconds on the drive home.',
          lines: [['both', 'Takes your voice note, organizes it into a summary of what they liked and what worried them, and saves it to their contact to refer back to.'], ['both', 'Because you said “three months”, it schedules a follow-up task for you three months out.']],
          without: 'You mean to write it down. By Friday you can’t remember which buyer loved the kitchen and which one hated the stairs.' },
        { label: 'Back in touch', icon: 'clock', time: 'Three months later', moment: 'Your reminder comes up, with everything you need to pick it back up.',
          lines: [['auto', 'The date from your note arrives, and it brings them back to the top of your list.'], ['ai', 'Shows you the summary: what they liked, what they didn’t, and where you left off, so you know the next step. You reach out with the full context.']],
          without: 'You forget. They buy that spring, with the agent who stayed in touch.' }
      ] },
    { label: 'Professional services', name: 'One new client, from first call to work on track',
      end: ['One new client, from first call to work on track.', 'You approved a meeting, moved them forward and sent one update.', 'The system organized everything for you.'],
      steps: [
        { label: 'Missed call', icon: 'phone', time: 'Monday, 10:20 AM', moment: 'You’re in a client meeting. A potential new client calls.',
          lines: [['ai', 'If you don’t pick up, your trained AI voice agent answers.'], ['ai', 'It finds out what they need help with and collects their details.'], ['ai', 'It answers basic questions from details you’ve approved (your services, your hours, what a first meeting looks like) and tells them you’ll call back.']],
          without: 'Voicemail. You trade missed calls for two days, or they hire the firm that answered.' },
        { label: 'Call summary', icon: 'doc', time: 'Monday, 10:24 AM', moment: 'Your phone buzzes once. The call is written up and sorted for you.',
          lines: [['ai', 'Writes a short summary: who they are, what they need, and any deadline they mentioned. This lead needs a service completed by the 30th.'], ['ai', 'Categorizes the call: a potential client, an existing client, or a spam/sales call.'], ['auto', 'A potential client becomes a contact in your CRM, with the deadline saved. An existing client has their profile updated with what they inquired about. Spam/sales calls go to a separate list, out of your way.'], ['auto', 'Sends them a link to request a consultation time from your availability. It’s a request, not a booking.']],
          without: 'A list of missed calls with no notes. You call each one back to find out who’s a new lead, who’s an existing client and who’s selling something. Nothing they said gets saved to their record.' },
        { label: 'Your OK', icon: 'cal', time: 'Monday, 11:40 AM', moment: 'They requested Wednesday at 2:00. It’s waiting for your OK.',
          lines: [['auto', 'Shows them only the times you’ve opened up. Nothing goes on your calendar until you approve it.'], ['auto', 'Once you approve, the meeting is added to your calendar, and they get a confirmation and a reminder before the meeting.']],
          without: 'Four emails to agree on a time, and nobody gets a confirmation or a reminder about the meeting.' },
        { label: 'Meeting brief', icon: 'user', time: 'Wednesday, 1:45 PM', moment: 'You walk in already knowing their situation.',
          lines: [['auto', 'Sent their reminder yesterday.'], ['ai', 'Sends you a one-screen brief from the first call: who they are, what they need, and the deadline on the 30th.']],
          without: 'You spend the first 20 minutes asking questions they already answered on the phone.' },
        { label: 'Next stage', icon: 'layers', time: 'Wednesday, 3:00 PM', moment: 'They want to move forward. You talk through your notes for a minute.',
          lines: [['both', 'Turns your notes into a summary, or takes the summary from your AI notetaker tool, and saves it to their CRM profile.'], ['auto', 'Sends them the meeting summary once you’ve read it over.'], ['auto', 'When you move them to the next stage in your pipeline, it sets up their folder and task list, assigned to the right person, with the 30th as the due date.']],
          without: 'You type up the meeting notes that night, build the folder by hand, and assign the tasks from memory.' },
        { label: 'On track', icon: 'clock', time: 'The following Tuesday', moment: 'The deadline is nine days out. You already know where everything stands.',
          lines: [['auto', 'Flags that the deadline from the first call is nine days away.'], ['auto', 'Shows which tasks are done, which are still open, and who has each one.'], ['ai', 'Drafts a short progress update for the client, for you to read and send.']],
          without: 'The deadline lived in someone’s head. You find out it’s close when the client calls to ask where things stand.' }
      ] },
    { label: 'Recruiting', name: 'One new hire, from application to ready for day one',
      end: ['One new hire, from application to ready for day one.', 'You approved an interview, made the hire and sent one welcome.', 'The system organized everything for you.'],
      steps: [
        { label: 'Application', icon: 'doc', time: 'Sunday, 9:40 PM', moment: 'You’re done for the day. Someone applies for your open position.',
          lines: [['auto', 'The application lands in your applicant tracker.'], ['auto', 'Every applicant gets the same reply within minutes: what the next step is, and a link to request an interview time from your availability. It’s a request, not a booking.'], ['', 'Nothing is screened, scored or ranked. Every applicant gets the same first step.']],
          without: 'You see the application on Tuesday. By the time you call, they’ve already interviewed somewhere else.' },
        { label: 'Your OK', icon: 'cal', time: 'Monday, 8:15 AM', moment: 'They requested Tuesday at 10:00. It’s waiting for your OK.',
          lines: [['auto', 'Shows them only the times you’ve opened up. Nothing goes on your calendar until you approve it.'], ['auto', 'Once you approve, the interview is added to your calendar, and they get a confirmation and a reminder the day before.']],
          without: 'You call, they don’t pick up an unknown number, and it takes three days of phone tag to set one interview.' },
        { label: 'Missed call', icon: 'phone', time: 'Monday, 4:30 PM', moment: 'You’re in another interview. The applicant calls with a question.',
          lines: [['ai', 'If you don’t pick up, your trained AI voice agent answers.'], ['ai', 'It answers the basics from details you’ve approved (the address, where to park, what to bring, how long it takes) and takes a message for anything else. It doesn’t interview or evaluate anyone.'], ['both', 'Writes a short summary of the call and saves it to their profile.']],
          without: 'Voicemail. They never get an answer, and they don’t show up.' },
        { label: 'Interview prep', icon: 'user', time: 'Tuesday, 9:45 AM', moment: 'You walk in knowing who you’re meeting.',
          lines: [['auto', 'Sent their reminder yesterday.'], ['auto', 'Puts their application, resume and yesterday’s call summary on one screen, exactly as they sent it. Nothing is rated.']],
          without: 'You’re searching job-board emails for their resume while they wait in the lobby.' },
        { label: 'Your notes', icon: 'mic', time: 'Tuesday, 10:40 AM', moment: 'The interview wraps up. You talk through your notes for a minute.',
          lines: [['both', 'Turns your notes into a summary and saves it to their profile. Your words, organized. The decision stays with you.'], ['both', 'Because you said they can start on the 15th, it saves that as their start date.']],
          without: 'By Friday you’ve done six interviews, and you can’t remember who said what or who could start when.' },
        { label: 'Hired', icon: 'check', time: 'Thursday, 2:00 PM', moment: 'You’ve made your decision. You move them to Hired.',
          lines: [['auto', 'Sends them their new-hire paperwork to finish before their first day on the 15th.'], ['auto', 'Sets up their first-day checklist and assigns it to their trainer.'], ['ai', 'Drafts a welcome message with their first-day details, for you to read and send.']],
          without: 'Paperwork gets done on the first morning, the trainer finds out that day, and your new hire spends day one waiting around.' }
      ] }
  ];
  /* The pieces a custom build is made from. Each one points back to a moment in the days above. */
  var CAPS = { label: 'Custom build', name: 'Every system you just watched is built from the same pieces. Yours gets built from the ones you need.', steps: [
    { label: 'AI voice agent', icon: 'phone', tag: 'ai', title: 'Answers when you can’t.', body: 'If you don’t pick up, your trained AI voice agent answers, collects their details, handles the basics you’ve approved, and tells them you’ll call back.', seen: 'the 2:14 PM call you missed on the job.' },
    { label: 'Call summaries', icon: 'doc', tag: 'ai', title: 'Every call, written up.', body: 'A short summary of who called, what they need and any deadline they mentioned.', seen: '“Your phone buzzes once.”' },
    { label: 'Call sorting', icon: 'split', tag: 'ai', title: 'Know what’s worth your time.', body: 'Categorizes each call: a new lead, an existing client, or a spam/sales call. Nothing is deleted; spam goes to a separate list.', seen: 'the serious buyer, sorted from the sales calls.' },
    { label: 'CRM updates', icon: 'db', tag: 'auto', title: 'Records that keep themselves current.', body: 'New leads become contacts, existing clients get their profile updated, and the summary is attached. No retyping.', seen: 'the contact tagged to that listing.' },
    { label: 'Scheduling requests', icon: 'cal', tag: 'auto', title: 'They request, you approve.', body: 'People see only the times you’ve opened up, and nothing goes on your calendar until you say so.', seen: '“It’s waiting for your OK.”' },
    { label: 'Reminders', icon: 'bell', tag: 'auto', title: 'Nobody forgets.', body: 'Confirmations go out once you approve, and reminders go out the day before.', seen: 'the Thursday job your tech already knew about.' },
    { label: 'Voice notes', icon: 'mic', tag: 'both', title: 'Talk for a minute, and it’s organized.', body: 'Your notes become a clean summary saved to the right contact.', seen: 'the 30 seconds on the drive home.' },
    { label: 'Follow-up tasks', icon: 'clock', tag: 'auto', title: 'Dates you mention become tasks.', body: 'Say “three months” or “by the 30th,” and the reminder is set for you.', seen: 'the buyer who came back to the top of your list.' },
    { label: 'Drafts for you to send', icon: 'pen', tag: 'ai', title: 'Written in your voice, sent by you.', body: 'Follow-ups, client updates and welcome messages are drafted and waiting for you to read and send.', seen: 'the quote follow-up on Monday morning.' },
    { label: 'Stage handoffs', icon: 'layers', tag: 'auto', title: 'Move them forward, and the work is set up.', body: 'Changing a stage creates the folder and task list, assigned to the right person with the due date.', seen: 'the new hire’s first-day checklist.' }
  ] };
  var ALL = CASES.concat([CAPS]);

  var $ = function (s) { return root.querySelector(s); };
  var tabs = $('[data-wd-tabs]'), nameEl = $('[data-wd-name]'), map = $('[data-wd-map]'), detail = $('[data-wd-detail]');
  var runBtn = $('[data-wd-run]'), resetBtn = $('[data-wd-reset]'), statusEl = $('[data-wd-status]'), card = $('[data-wd-card]'), mini = $('[data-wd-mini]');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrow = window.matchMedia ? window.matchMedia('(max-width: 720px)') : { matches: false };
  var NS = 'http://www.w3.org/2000/svg', RING = 198;
  var cur = 0, sel = -1, nodes = [], minis = [], segs = [], pos = [], edges = [], svg = null;
  var mode = 'idle';            /* idle | playing | paused | done */
  var clock = null, raf = 0, last = 0, timers = [], rv = [], touched = false;
  var TRAVEL = 850, WORD = 210; /* a run: the light takes TRAVEL ms between steps; each line stays up about WORD ms per word */

  function isCustom() { return cur === CASES.length; }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  tabs.innerHTML = ALL.map(function (c, i) { return '<button type="button" class="wd-tab" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + c.label + '</button>'; }).join('');
  tabs.addEventListener('click', function (e) { var b = e.target.closest('.wd-tab'); if (b) { touched = true; show(+b.getAttribute('data-i')); } });
  runBtn.addEventListener('click', function () {
    touched = true;
    if (mode === 'playing') pause(); else if (mode === 'paused') resume(); else run();
  });
  resetBtn.addEventListener('click', function () { touched = true; show(cur); });

  /* ---------- what the panel under the map shows ---------- */
  function stepHtml(s, shown) {
    var on = shown ? ' is-in' : '';
    return '<div class="wd-moment"><p class="wd-kicker">What you see</p><p class="wd-time">' + esc(s.time) + '</p><h3>' + esc(s.moment) + '</h3></div>' +
      '<div class="wd-cols"><div class="wd-sys' + (shown ? '' : ' is-working') + '"><p class="wd-head"><span class="wd-pulse" aria-hidden="true"><i></i><i></i><i></i></span>Running in the background</p><ul class="wd-list">' +
      s.lines.map(function (l) { return '<li class="wd-rv' + on + (l[0] ? '' : ' is-rule') + '"><span class="wd-ck" aria-hidden="true">' + ARC + icon('check') + '</span><div class="wd-tx"><p>' + chip(l[0]) + esc(l[1]) + '</p></div></li>'; }).join('') +
      '</ul></div><div class="wd-wo wd-rv' + on + '"><p class="wd-head"><span class="wd-ck wd-ck-s" aria-hidden="true">' + ARC + '</span>Without it</p><div class="wd-tx"><p class="wd-wo-text">' + esc(s.without) + '</p></div></div></div>';
  }
  /* loading rows: one soft bar per line of the text that is on its way, so nothing moves when it lands */
  function skeletons() {
    rv.forEach(function (el) {
      var tx = el.querySelector('.wd-tx'), p = tx && tx.firstElementChild; if (!p || el.classList.contains('is-in')) return;
      var lh = parseFloat(getComputedStyle(p).lineHeight) || 24, n = Math.max(1, Math.round(p.offsetHeight / lh)), h = '', i;
      for (i = 0; i < n; i++) h += '<span>' + (i === 0 && p.querySelector('.wd-chip') ? '<i class="is-chip"></i>' : '') + '<i' + (i === n - 1 ? ' class="is-last"' : '') + '></i></span>';
      var sk = document.createElement('div'); sk.className = 'wd-sk'; sk.setAttribute('aria-hidden', 'true'); sk.innerHTML = h; tx.appendChild(sk);
    });
    if (rv[0]) rv[0].classList.add('is-next');
  }
  function pieceHtml(s) {
    return '<div class="wd-piece"><p class="wd-piece-tag">' + chip(s.tag) + '</p><h3>' + esc(s.title) + '</h3><p class="wd-body">' + esc(s.body) + '</p><p class="wd-seen"><b>Seen in</b> ' + esc(s.seen) + '</p></div>';
  }
  function endHtml(c) {
    return '<div class="wd-endscreen"><h3>' + esc(c.end[0]) + '</h3><p>' + esc(c.end[1]) + '</p><p class="wd-end-key">' + esc(c.end[2]) + '</p></div>';
  }
  /* the panel glides to the height of whatever it is showing, so there is never a blank gap under a short step */
  function put(html) { detail.innerHTML = '<div class="wd-in">' + html + '</div>'; }
  function fit(jump) {
    var inner = detail.firstElementChild; if (!inner) return;
    var cs = getComputedStyle(detail), h = Math.ceil(inner.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth));
    if (jump) { detail.style.transition = 'none'; detail.style.height = h + 'px'; void detail.offsetHeight; detail.style.transition = ''; }
    else detail.style.height = h + 'px';
  }

  /* ---------- the map ---------- */
  function layout(n) {
    var out = [], i;
    if (isCustom()) { for (i = 0; i < n; i++) { var a = (-90 + (i + 0.5) * 360 / n) * Math.PI / 180; out.push([50 + 42 * Math.cos(a), 46 + 37 * Math.sin(a)]); } return out; }
    for (i = 0; i < n; i++) out.push([8 + i * 84 / (n - 1), i % 2 ? 62 : 30]);
    return out;
  }
  function show(i) {
    stop(); cur = i; sel = -1; mode = 'idle';
    var c = ALL[cur], custom = isCustom();
    [].forEach.call(tabs.children, function (b, k) { b.setAttribute('aria-pressed', k === cur ? 'true' : 'false'); });
    nameEl.textContent = c.name;
    card.classList.toggle('is-custom', custom);
    map.classList.toggle('is-custom', custom);
    map.classList.toggle('is-row', narrow.matches);
    map.style.transition = 'none';                                   /* the map comes back at full size at once, so its lines are drawn right */
    card.classList.toggle('is-focus', narrow.matches && !custom);   /* phones always use the slim bar */
    void map.offsetHeight; map.style.transition = '';
    card.style.setProperty('--wd-top', headH() + 'px');
    mini.innerHTML = custom ? '' : c.steps.map(function (s, k) {
      return (k ? '<i class="wd-seg" aria-hidden="true"><b></b></i>' : '') + '<button type="button" class="wd-m" data-k="' + k + '" aria-pressed="false" aria-label="Step ' + (k + 1) + ': ' + s.label + '" title="' + s.label + '">' +
        '<svg class="wd-prog" aria-hidden="true" viewBox="0 0 66 66"><circle cx="33" cy="33" r="31.5"/></svg><span class="wd-n">' + (k + 1) + '</span><span class="wd-dn" aria-hidden="true">' + icon('check') + '</span></button>';
    }).join('');
    minis = [].slice.call(mini.querySelectorAll('.wd-m'));
    segs = [].slice.call(mini.querySelectorAll('.wd-seg b'));
    pos = layout(c.steps.length);
    map.innerHTML = (custom ? '<div class="wd-core" aria-hidden="true">' + icon('spark') + '<span>Your system</span></div>' : '') +
      c.steps.map(function (s, k) {
        return '<button type="button" class="wd-node" data-k="' + k + '" aria-pressed="false" style="left:' + pos[k][0].toFixed(2) + '%;top:' + pos[k][1].toFixed(2) + '%">' +
          '<span class="wd-ring">' + icon(s.icon) + (custom ? '' : '<svg class="wd-prog" aria-hidden="true" viewBox="0 0 66 66"><circle cx="33" cy="33" r="31.5"/></svg><i>' + (k + 1) + '</i>') + '</span><span class="wd-lab">' + s.label + '</span></button>';
      }).join('');
    nodes = [].slice.call(map.querySelectorAll('.wd-node'));
    svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'wd-lines'); svg.setAttribute('aria-hidden', 'true');
    map.insertBefore(svg, map.firstChild);
    drawLines();
    select(0, 'static');
    fit(true);
    setMode('idle');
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
    /* after a resize, keep the lines behind the steps already seen lit */
    if (!custom) nodes.forEach(function (n, k) { if (k > 0 && n.classList.contains('is-seen') && nodes[k - 1].classList.contains('is-seen') && edges[k - 1]) edges[k - 1].classList.add('is-lit'); });
    else if (sel >= 0 && edges[sel]) edges[sel].classList.add('is-lit');
  }
  function dotAt(edge, t) {
    var dot = svg && svg.querySelector('.wd-dot'); if (!dot || !edge) return;
    var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, p = edge.getPointAtLength(edge.getTotalLength() * e);
    dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); dot.classList.toggle('is-on', t < 1);
  }
  /* the big map and the slim bar show the same steps, so every state is set on both */
  function both(k) { return [nodes[k], minis[k]].filter(Boolean); }
  function lit(k, t) { if (edges[k]) edges[k].classList.toggle('is-lit', t > 0); if (segs[k]) segs[k].style.transform = 'scaleX(' + t + ')'; }
  function arc(i, p) { var c = rv[i] && rv[i].querySelector('.wd-arc circle'); if (c) c.style.strokeDashoffset = (ARC_LEN * (1 - p)).toFixed(1); }
  /* a finished step gets a green check in the slim bar */
  function done(k, on) { if (minis[k]) { minis[k].classList.toggle('is-done', on); if (on) minis[k].classList.remove('is-active'); } }
  function headH() { var h = document.querySelector('.hd'); return h && /sticky|fixed/.test(getComputedStyle(h).position) ? h.offsetHeight : 0; }
  /* tuck the map away and, if asked, bring the card to the top of the screen so the steps, the buttons and the panel are all in view */
  function focus(scroll) {
    if (isCustom()) return;
    card.style.setProperty('--wd-top', headH() + 'px');
    card.classList.add('is-focus');
    if (!scroll) return;
    var y = card.getBoundingClientRect().top + window.pageYOffset - headH() - 10;
    if (Math.abs(y - window.pageYOffset) > 4) window.scrollTo({ top: Math.max(0, y), behavior: reduced ? 'auto' : 'smooth' });
  }
  /* is enough of the panel on screen to read? If the visitor scrolled down inside it on purpose, leave them there */
  function panelInView() { var r = detail.getBoundingClientRect(); return r.bottom > headH() + 160 && r.top < window.innerHeight - 140; }
  /* during a run, each new step starts at the top of the panel. If the visitor is still on the demo but has
     scrolled so that top is hidden, bring it back; if they have left the demo, leave them alone. */
  function follow() {
    var c = card.getBoundingClientRect(), d = detail.getBoundingClientRect(), b = mini.parentNode.getBoundingClientRect();
    if (c.bottom < headH() + 80 || c.top > window.innerHeight - 80) return;
    if (d.top < b.bottom - 8 || d.top > window.innerHeight - 160) focus(true);
  }
  /* custom build: a short light from the centre out to the piece that was picked */
  function spoke(k) {
    edges.forEach(function (e) { e.classList.remove('is-lit'); });
    var edge = edges[k]; if (!edge) return;
    edge.classList.add('is-lit');
    if (reduced) return;
    var t0 = performance.now(), my = edge;
    (function tick(now) { if (edges[k] !== my || sel !== k) { dotAt(my, 1); return; } var t = Math.min(1, (now - t0) / 620); dotAt(my, t); if (t < 1) requestAnimationFrame(tick); })(t0);
  }

  /* ---------- showing one step ---------- */
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function reveal(i) {
    if (!rv[i]) return;
    rv[i].classList.remove('is-next'); rv[i].classList.add('is-in');
    if (rv[i + 1]) rv[i + 1].classList.add('is-next');
    if (i === rv.length - 1) { var sys = detail.querySelector('.wd-sys'); if (sys) sys.classList.remove('is-working'); }
  }
  /* how: 'static' = everything shown at once; 'quick' = lines tick in fast (a click);
          'timed' = lines come in at reading pace, driven by the run clock */
  function select(k, how) {
    var c = ALL[cur], s = c.steps[k], custom = isCustom();
    clearTimers(); sel = k;
    if (reduced && how === 'quick') how = 'static';
    c.steps.forEach(function (x, i) { both(i).forEach(function (n) { n.classList.toggle('is-active', i === k); n.classList.remove('is-timed'); n.setAttribute('aria-pressed', i === k ? 'true' : 'false'); if (i === k) n.classList.add('is-seen'); }); done(i, i !== k && !!minis[i] && minis[i].classList.contains('is-seen')); });
    detail.classList.toggle('is-quick', how === 'quick');
    put(custom ? pieceHtml(s) : stepHtml(s, how === 'static'));
    fit();
    detail.classList.remove('is-swap'); void detail.offsetWidth; if (how !== 'static') detail.classList.add('is-swap');
    rv = [].slice.call(detail.querySelectorAll('.wd-rv'));
    if (custom) { say(); if (how !== 'static') spoke(k); else edges.forEach(function (e, i) { e.classList.toggle('is-lit', i === k); }); return; }
    if (how !== 'static') skeletons();
    if (how === 'quick') rv.forEach(function (el, i) { timers.push(setTimeout(function () { reveal(i); }, 520 + i * 420)); });
    say();
  }
  function say() {
    if (isCustom()) { statusEl.textContent = ''; return; }
    if (mode === 'done' || sel < 0) { statusEl.textContent = mode === 'done' ? 'All ' + ALL[cur].steps.length + ' steps done' : ''; return; }
    var c = ALL[cur], t = 'tep ' + (sel + 1) + ' of ' + c.steps.length + ': ' + c.steps[sel].label;
    statusEl.textContent = mode === 'paused' ? 'Paused on step ' + (sel + 1) + ' of ' + c.steps.length + '. Press Play to keep going.' : 'S' + t;
  }
  card.addEventListener('click', function (e) {
    var n = e.target.closest('.wd-node, .wd-m');
    if (!n) return;
    var first = !card.classList.contains('is-focus');
    touched = true;
    var k = +n.getAttribute('data-k');
    focus(first);
    /* clicking a step during a run pauses the run there; Play carries on from the step after it */
    if (mode === 'playing' || mode === 'paused') { halt(); select(k, 'quick'); clock = { k: k, e: 1, D: 1, ev: [], fired: 0, phase: 'dwell', te: 0 }; setMode('paused'); return; }
    if (mode === 'done') setMode('idle');
    select(k, 'quick');
  });

  /* ---------- the run: a clock that can be paused ---------- */
  function words(s) { return s.split(/\s+/).length; }
  function read(s) { return Math.max(1500, words(s) * WORD); }
  function plan(s) {
    var t = Math.round(read(s.moment) * 0.6), ev = [];
    s.lines.forEach(function (l) { ev.push(t); t += read(l[1]); });
    ev.push(t); t += read(s.without) + 1300;
    return { ev: ev, D: t };
  }
  function ring(k, p) { both(k).forEach(function (n) { var c = n.querySelector('.wd-prog circle'); if (c) c.style.strokeDashoffset = (RING * (1 - p)).toFixed(1); }); }
  function startStep(k) {
    var p = plan(ALL[cur].steps[k]);
    select(k, 'timed');
    both(k).forEach(function (n) { n.classList.add('is-timed'); }); ring(k, 0);
    clock = { k: k, e: 0, D: p.D, ev: p.ev, fired: 0, phase: 'dwell', te: 0 };
    say();
    if (k > 0) follow();
  }
  function advance(dt) {
    var c = clock, n = ALL[cur].steps.length; if (!c) return;
    if (c.phase === 'dwell') {
      c.e += dt;
      while (c.fired < c.ev.length && c.ev[c.fired] <= c.e) { reveal(c.fired); c.fired++; }
      if (c.fired < c.ev.length) { var a0 = c.fired ? c.ev[c.fired - 1] : 0; arc(c.fired, Math.max(0, Math.min(1, (c.e - a0) / (c.ev[c.fired] - a0)))); }
      ring(c.k, Math.min(1, c.e / c.D));
      if (c.e < c.D) return;
      both(c.k).forEach(function (x) { x.classList.remove('is-timed'); });
      done(c.k, true);
      if (c.k === n - 1) { finish(); return; }
      if (reduced) { lit(c.k, 1); startStep(c.k + 1); return; }
      if (edges[c.k]) edges[c.k].classList.add('is-lit');
      c.phase = 'travel'; c.te = 0;
    } else {
      c.te += dt;
      var t = Math.min(1, c.te / TRAVEL); dotAt(edges[c.k], t);
      if (segs[c.k]) segs[c.k].style.transform = 'scaleX(' + (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2).toFixed(3) + ')';
      if (t >= 1) { lit(c.k, 1); startStep(c.k + 1); }
    }
  }
  function frame(now) {
    if (mode !== 'playing') return;
    advance(Math.min(120, now - last)); last = now;
    if (mode === 'playing') raf = requestAnimationFrame(frame);
  }
  function go() { last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
  function halt() { cancelAnimationFrame(raf); clearTimers(); var d = svg && svg.querySelector('.wd-dot'); if (d) d.classList.remove('is-on'); }
  function stop() { halt(); clock = null; }
  function setMode(m) {
    mode = m;
    var label = m === 'playing' ? 'Pause' : m === 'paused' ? 'Play' : m === 'done' ? 'Run it again' : 'Run it';
    runBtn.innerHTML = '<svg class="wd-ic" aria-hidden="true" viewBox="0 0 24 24"><path d="' + ICON[m === 'playing' ? 'pause' : 'play'] + '"/></svg><span>' + label + '</span>';
    card.setAttribute('data-wd-mode', m);
    say();
  }
  function run() {
    if (isCustom()) return;
    stop();
    ALL[cur].steps.forEach(function (x, k) { both(k).forEach(function (n) { n.classList.remove('is-active', 'is-seen', 'is-timed'); }); done(k, false); lit(k, 0); });
    focus(true);
    mode = 'playing'; startStep(0); setMode('playing'); go();
  }
  function pause() { if (mode !== 'playing') return; cancelAnimationFrame(raf); setMode('paused'); }
  function resume() { if (mode !== 'paused' || !clock) return; focus(!panelInView()); setMode('playing'); go(); }
  function finish() {
    stop(); sel = -1;
    ALL[cur].steps.forEach(function (x, k) { both(k).forEach(function (n) { n.classList.remove('is-active', 'is-timed'); n.classList.add('is-seen'); n.setAttribute('aria-pressed', 'false'); }); done(k, true); lit(k, 1); });
    put(endHtml(ALL[cur]));
    fit();
    detail.classList.remove('is-swap'); void detail.offsetWidth; detail.classList.add('is-swap');
    rv = [];
    setMode('done');
  }

  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (map.classList.contains('is-row') !== narrow.matches) show(cur); else { drawLines(); fit(true); } }, 160);
  });
  show(0);
  window.addEventListener('load', function () { fit(true); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(true); });
  /* the first time the demo scrolls into view, step one ticks in once, so the panel reads as alive */
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      if (!touched && mode === 'idle' && sel === 0) select(0, 'quick');
    }, { threshold: 0.45 });
    io.observe(card);
  }
})();
