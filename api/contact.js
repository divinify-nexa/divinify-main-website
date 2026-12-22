/* Divinify contact form relay.

   The contact page sends the form here, and this function passes it on to the
   GoHighLevel "Inbound Webhook" for the contact form workflow.

   Why it exists: this repo is public and so is every script the browser loads.
   The GoHighLevel address works like a password (anyone who has it can add
   contacts), so it lives in the Vercel environment variable GHL_WEBHOOK_URL
   and never appears in the code or in the page.

   Field names: the page sends its own names (fullName, foundUs, timeline...).
   GoHighLevel receives the names the existing workflow "General Website Form
   Completed" is already mapped to (full_name, referral_source,
   start_timeline...), the same names the previous website's form sent. That
   way the workflow needs no remapping. If you rename a field in the "lead" list
   further down, the workflow in GoHighLevel has to be remapped too.

   Rules:
   - Only a POST from this site's own pages is accepted.
   - Every field is checked again here. The checks in the browser can be skipped.
   - Only the known fields are passed on, as plain text.
   - It answers 200 only after GoHighLevel has accepted the message. If the
     address is missing or GoHighLevel refuses, it answers with an error and
     the page tells the visitor it did not send.
   - Nothing a visitor typed is written to the logs. */

const FORWARD_TIMEOUT_MS = 8000;

// The longest each field may be. Anything longer is refused, not cut.
const MAX = {
  fullName: 200, email: 200, phone: 40, company: 160, website: 300,
  foundUs: 80, interests: 200, timeline: 80, message: 5000, page: 500
};

// Campaign labels (utm_source and so on) are read from the address of the page
// the form was sent from, so ads and links can be traced later.
function campaign(page, name) {
  try { return (new URL(page).searchParams.get(name) || '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 120); }
  catch (e) { return ''; }
}

function fail(res, status, error) {
  return res.status(status).json({ ok: false, error: error });
}

// A field must be a string (or missing, for optional ones). Control characters
// are removed, except line breaks inside the message.
function text(body, key, multiline) {
  var v = body[key];
  if (v === undefined || v === null) return '';
  if (typeof v !== 'string') return null;
  v = multiline
    ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    : v.replace(/[\u0000-\u001F\u007F]/g, ' ');
  v = v.trim();
  return v.length > MAX[key] ? null : v;
}

function sameSite(req) {
  var origin = req.headers.origin;
  var host = req.headers['x-forwarded-host'] || req.headers.host;
  if (!origin || !host) return false; // No answer is not a yes.
  try { return new URL(origin).host === String(host).split(',')[0].trim(); }
  catch (e) { return false; }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(res, 405, 'method');
  }
  if (!sameSite(req)) return fail(res, 403, 'origin');
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return fail(res, 415, 'type');

  var body;
  try { body = req.body; } catch (e) { return fail(res, 400, 'json'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return fail(res, 400, 'json');

  var d = {};
  var keys = Object.keys(MAX);
  for (var i = 0; i < keys.length; i++) {
    var v = text(body, keys[i], keys[i] === 'message');
    if (v === null) return fail(res, 400, 'field:' + keys[i]);
    d[keys[i]] = v;
  }

  // The same required fields as the form.
  if (!d.fullName) return fail(res, 400, 'field:fullName');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return fail(res, 400, 'field:email');
  var digits = d.phone.replace(/\D/g, '').length;
  if (!/^[0-9\s+\-().]+$/.test(d.phone) || digits < 10 || digits > 15) return fail(res, 400, 'field:phone');
  if (!d.foundUs) return fail(res, 400, 'field:foundUs');
  if (!d.interests) return fail(res, 400, 'field:interests');
  if (!d.timeline) return fail(res, 400, 'field:timeline');
  if (d.website && !/^https?:\/\/[^\s]+$/i.test(d.website)) return fail(res, 400, 'field:website');

  // What GoHighLevel receives. These names match the workflow's saved mapping.
  var lead = {
    inquiry_type: 'general_contact',
    form_source: 'contact_page',
    utm_source: campaign(d.page, 'utm_source'),
    utm_medium: campaign(d.page, 'utm_medium'),
    utm_campaign: campaign(d.page, 'utm_campaign'),
    page_url: d.page,
    full_name: d.fullName,
    email: d.email,
    phone: d.phone,
    company: d.company,
    website: d.website,
    referral_source: d.foundUs,
    interests: d.interests,
    start_timeline: d.timeline,
    message: d.message
  };

  var target = (process.env.GHL_WEBHOOK_URL || '').trim();
  if (!/^https:\/\/[^\s]+$/.test(target)) {
    console.error('contact: GHL_WEBHOOK_URL is not set for this deployment');
    return fail(res, 503, 'not_configured');
  }

  var timer;
  try {
    var ctl = new AbortController();
    timer = setTimeout(function () { ctl.abort(); }, FORWARD_TIMEOUT_MS);
    var reply = await fetch(target, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(lead),
      signal: ctl.signal,
      redirect: 'error'
    });
    if (!reply.ok) {
      console.error('contact: GoHighLevel answered ' + reply.status);
      return fail(res, 502, 'upstream');
    }
  } catch (e) {
    console.error('contact: could not reach GoHighLevel (' + (e && e.name) + ')');
    return fail(res, 502, 'upstream');
  } finally {
    clearTimeout(timer);
  }

  return res.status(200).json({ ok: true });
};
