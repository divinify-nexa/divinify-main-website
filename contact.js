const CONTACT_ENDPOINT = '';

/* Divinify 2027: contact form.
   - CONTACT_ENDPOINT set: POST the fields as JSON. Success is shown only after a 2xx response.
   - CONTACT_ENDPOINT empty: open the visitor's email app with the message filled in.
   The form never claims a message was sent unless the endpoint confirmed it. */
(function () {
  var EMAIL = 'info@divinify.io';
  var form = document.getElementById('contactForm');
  if (!form) return;

  var status = form.querySelector('.ct-status');
  var submit = form.querySelector('.ct-submit');
  var chips = Array.prototype.slice.call(form.querySelectorAll('[data-interest]'));

  // Multi-select chips. They are <button>s, so Enter and Space work from the keyboard.
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
  });

  // contact.html?interest=websites|software|automation|content preselects a chip.
  var wanted = new URLSearchParams(window.location.search).get('interest');
  if (wanted) chips.forEach(function (chip) {
    if (chip.getAttribute('data-interest') === wanted.toLowerCase()) chip.setAttribute('aria-pressed', 'true');
  });

  function value(name) { return (form.elements[name] && form.elements[name].value || '').trim(); }

  function collect() {
    return {
      firstName: value('firstName'),
      lastName: value('lastName'),
      email: value('email'),
      company: value('company'),
      interests: chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; })
        .map(function (c) { return c.textContent.trim(); }),
      engagement: value('engagement'),
      message: value('message')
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
    var name = (d.firstName + ' ' + d.lastName).trim();
    var subject = 'New inquiry from ' + name + (d.company ? ' (' + d.company + ')' : '');
    var lines = [
      'Name: ' + name,
      'Email: ' + d.email,
      'Company: ' + (d.company || '-'),
      'What can we help with: ' + (d.interests.length ? d.interests.join(', ') : '-'),
      'How would you like to work together: ' + (d.engagement || '-'),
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

  // The browser checks required fields and the email format before this runs.
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (value('website')) return; // Honeypot filled in: a bot. Send nothing.
    var d = collect();
    if (CONTACT_ENDPOINT) send(d);
    else openEmail(d);
  });
})();
