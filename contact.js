// Where the contact form is sent. "/api/contact" is this site's own relay (api/contact.js), which
// passes the message on to GoHighLevel. The GoHighLevel address itself is kept in Vercel
// (environment variable GHL_WEBHOOK_URL), never in this file, because this file is public.
const CONTACT_ENDPOINT = '/api/contact';

/* Divinify 2027: contact form.
   - CONTACT_ENDPOINT set: POST the fields as JSON to the relay. Success is shown only after a 2xx response,
     and the relay answers 2xx only after GoHighLevel has accepted the message.
   - CONTACT_ENDPOINT empty: open the visitor's email app with the message filled in.
   The form never claims a message was sent unless the endpoint confirmed it.
   Every field is sent as plain text (no lists), because GoHighLevel cannot map lists to contact fields.

   Fields sent: firstName, lastName, fullName, email, phone, company, website, foundUs,
   interests, timeline, message, source, page. */
(function () {
  var EMAIL = 'info@divinify.io';
  var form = document.getElementById('contactForm');
  if (!form) return;

  // With JavaScript on, this script checks the fields and shows its own messages.
  // Without it, the browser's built-in checks on the required fields still apply.
  form.noValidate = true;

  var status = form.querySelector('.ct-status');
  var submit = form.querySelector('.ct-submit');
  var group = document.getElementById('interests');
  var chips = Array.prototype.slice.call(form.querySelectorAll('[data-interest]'));

  function value(name) { return (form.elements[name] && form.elements[name].value || '').trim(); }
  function selected() { return chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }); }

  // ---- Inline errors ----
  function setError(el, errId, message) {
    var err = document.getElementById(errId);
    if (message) {
      el.setAttribute('aria-invalid', 'true');
      err.textContent = message;
      err.hidden = false;
    } else {
      el.removeAttribute('aria-invalid');
      err.textContent = '';
      err.hidden = true;
    }
  }

  function phoneOk(v) {
    return /^[0-9\s+\-().]+$/.test(v) && v.replace(/\D/g, '').length >= 10;
  }

  // Each rule returns an error message, or '' when the field is fine.
  var rules = [
    { el: form.elements.fullName, err: 'fullName-err', check: function () { return value('fullName') ? '' : 'Enter your name.'; } },
    { el: form.elements.email, err: 'email-err', check: function () {
        return value('email') && form.elements.email.validity.valid ? '' : 'Enter an email address we can reply to.'; } },
    { el: form.elements.phone, err: 'phone-err', check: function () { return phoneOk(value('phone')) ? '' : 'Enter a phone number we can reach you on.'; } },
    { el: form.elements.foundUs, err: 'foundUs-err', check: function () { return value('foundUs') ? '' : 'Choose one.'; } },
    { el: group, err: 'interests-err', focus: function () { chips[0].focus(); }, check: function () { return selected().length ? '' : 'Pick at least one.'; } },
    { el: form.elements.timeline, err: 'timeline-err', check: function () { return value('timeline') ? '' : 'Choose one.'; } }
  ];

  function validate() {
    var first = null;
    rules.forEach(function (r) {
      var msg = r.check();
      setError(r.el, r.err, msg);
      if (msg && !first) first = r;
    });
    if (first) { if (first.focus) first.focus(); else first.el.focus(); }
    return !first;
  }

  // Once a field has been flagged, clear its message as soon as it is fixed.
  rules.forEach(function (r) {
    if (r.el === group) return;
    ['input', 'change'].forEach(function (type) {
      r.el.addEventListener(type, function () {
        if (r.el.getAttribute('aria-invalid') === 'true' && !r.check()) setError(r.el, r.err, '');
      });
    });
  });

  // Multi-select tiles. They are <button>s, so Enter and Space work from the keyboard.
  // "Not sure yet" stands alone: picking it clears the others, and picking another clears it.
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var active = chip.getAttribute('aria-pressed') !== 'true';
      if (active && chip.getAttribute('data-interest') === 'unsure') chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      else if (active) chips.forEach(function (c) { if (c.getAttribute('data-interest') === 'unsure') c.setAttribute('aria-pressed', 'false'); });
      chip.setAttribute('aria-pressed', String(active));
      if (group.getAttribute('aria-invalid') === 'true' && selected().length) setError(group, 'interests-err', '');
    });
  });

  // contact.html?interest=websites|software|automation|video|social preselects a tile.
  // "content" is the older name still used by links on the site; it means video.
  var wanted = (new URLSearchParams(window.location.search).get('interest') || '').toLowerCase();
  if (wanted === 'content') wanted = 'video';
  if (wanted) chips.forEach(function (chip) {
    if (chip.getAttribute('data-interest') === wanted) chip.setAttribute('aria-pressed', 'true');
  });

  // "example.com" becomes "https://example.com" so the address is usable as a link.
  function webAddress(v) {
    if (!v) return '';
    return /^https?:\/\//i.test(v) ? v : 'https://' + v.replace(/^\/+/, '');
  }

  function collect() {
    var full = value('fullName').replace(/\s+/g, ' ');
    var cut = full.indexOf(' ');
    return {
      firstName: cut === -1 ? full : full.slice(0, cut),
      lastName: cut === -1 ? '' : full.slice(cut + 1),
      fullName: full,
      email: value('email'),
      phone: value('phone'),
      company: value('company'),
      website: webAddress(value('site')),
      foundUs: value('foundUs'),
      interests: selected().map(function (c) { return c.textContent.trim(); }).join(', '),
      timeline: value('timeline'),
      message: value('message'),
      source: 'Divinify website contact form',
      page: window.location.href
    };
  }

  // Writes a message into the status line, with the email address as a link.
  function say(before, after) {
    status.textContent = '';
    status.appendChild(document.createTextNode(before));
    var a = document.createElement('a');
    a.href = 'mailto:' + EMAIL;
    a.textContent = EMAIL;
    status.appendChild(a);
    status.appendChild(document.createTextNode(after));
  }

  function openEmail(d) {
    var subject = 'New inquiry from ' + d.fullName + (d.company ? ' (' + d.company + ')' : '');
    var lines = [
      'Name: ' + d.fullName,
      'Email: ' + d.email,
      'Phone: ' + d.phone,
      'Company: ' + (d.company || '-'),
      'Website: ' + (d.website || '-'),
      'How they found us: ' + d.foundUs,
      'What can we help with: ' + d.interests,
      'When they want to start: ' + d.timeline,
      '',
      d.message
    ];
    window.location.href = 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\r\n'));
    say("Your email app should open with your message ready to send. If it doesn't, write to us at ", '.');
  }

  function send(d) {
    var label = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Sending';
    status.textContent = '';
    fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(d)
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var done = document.createElement('p');
      done.className = 'ct-done';
      done.setAttribute('role', 'status');
      done.tabIndex = -1;
      done.textContent = "Thanks. We got your message and we'll be in touch.";
      form.replaceWith(done);
      done.focus();
    }).catch(function () {
      // Keep everything the person typed.
      submit.disabled = false;
      submit.textContent = label;
      say("That didn't send. Please email us at ", '.');
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (value('hpField')) return; // Hidden trap filled in: a bot. Send nothing.
    status.textContent = '';
    if (!validate()) return;
    var d = collect();
    if (CONTACT_ENDPOINT) send(d);
    else openEmail(d);
  });
})();
