// Vercel Serverless Function — Free ChatGPT visibility audit request form.
// Validates the submission and emails it to REVIEW_TO (default ansh@qlavo.co.in) via Gmail API.
// Env: GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN (gmail.send scope), REVIEW_TO.

const clean = (v, max) => (typeof v === 'string' ? v.replace(/\r/g, '').trim().slice(0, max) : '');
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(input) {
  const b = input && typeof input === 'object' ? input : {};
  // Honeypot spam trap
  if (clean(b.honeypot, 200)) return { spam: true };

  const request = {
    company: clean(b.company, 160),
    email: clean(b.email, 160),
    question: clean(b.question, 300),
    source: clean(b.source, 60) || 'website',
  };

  if (!request.company) return { error: 'Enter your website or company name.' };
  if (!request.email || !EMAIL_RE.test(request.email)) return { error: 'Enter a valid work email.' };

  return { request };
}

export function compose(r, to) {
  const subject = `Free ChatGPT audit request — ${r.company}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#111">
<p><b>New Free AI Visibility Audit request</b></p>
<table style="border-collapse:collapse">
  <tr><td style="padding:4px 16px 4px 0;color:#555">Company / URL</td><td style="padding:4px 0"><b>${esc(r.company)}</b></td></tr>
  <tr><td style="padding:4px 16px 4px 0;color:#555">Email</td><td style="padding:4px 0"><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></td></tr>
  ${r.question ? `<tr><td style="padding:4px 16px 4px 0;color:#555">Buyer question</td><td style="padding:4px 0">${esc(r.question)}</td></tr>` : ''}
</table>
<p style="color:#666;font-size:12px;margin-top:16px">Submitted ${new Date().toISOString()} via ${esc(r.source)}</p>
</div>`;

  const b64 = s => Buffer.from(s, 'utf8').toString('base64');
  const mime = [
    `To: ${to}`,
    `From: Qlavo Audit Requests <${to}>`,
    `Reply-To: ${r.email}`,
    `Subject: =?UTF-8?B?${b64(subject)}?=`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    b64(html),
  ].join('\r\n');

  return { subject, raw: Buffer.from(mime).toString('base64url') };
}

async function sendGmail(raw, env) {
  const tok = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: env.GMAIL_CLIENT_ID,
      client_secret: env.GMAIL_CLIENT_SECRET,
      refresh_token: env.GMAIL_REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
  });
  const t = await tok.json();
  if (!t.access_token) throw new Error('token');
  const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: { Authorization: `Bearer ${t.access_token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ raw }),
  });
  if (!res.ok) throw new Error(`gmail ${res.status}`);
  return (await res.json()).id;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const v = validate(body);
  if (v.spam) return res.status(200).json({ ok: true });
  if (v.error) return res.status(400).json({ ok: false, error: v.error });

  const env = process.env;
  const to = env.REVIEW_TO || 'ansh@qlavo.co.in';
  console.log('audit-request', JSON.stringify(v.request));
  try {
    const { raw } = compose(v.request, to);
    await sendGmail(raw, env);
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('audit-request-send-failed', String(e && e.message));
    return res.status(502).json({ ok: false, error: 'Could not send right now' });
  }
}
