// Contact form handling shared by the Express server and the Vercel function in api/contact.js.
import nodemailer from 'nodemailer';
import { ROLE_OPTIONS, TYPE_OPTIONS, VOICEMAIL_OPTIONS } from '../src/data/form-options.js';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

// Strip control characters; single-line fields also lose line breaks, which blocks header injection.
const line = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '');
const block = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '');

export function validate(body) {
  const data = {
    full_name: line(body.full_name, 120),
    phone: line(body.phone, 40),
    email: line(body.email, 200),
    voicemail: line(body.voicemail, 20),
    role: line(body.role, 40),
    investigation_type: line(body.investigation_type, 40),
    deadline: line(body.deadline, 10),
    summary: block(body.summary, 5000),
  };
  let error = '';
  if (!data.full_name) error = 'Please enter your full name.';
  else if (data.phone.replace(/\D/g, '').length < 7) error = 'Please enter a valid phone number.';
  else if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email)) error = 'Please enter a valid email address.';
  else if (!VOICEMAIL_OPTIONS.includes(data.voicemail)) error = 'Please choose a voicemail preference.';
  else if (!ROLE_OPTIONS.includes(data.role)) error = 'Please select who you are.';
  else if (!TYPE_OPTIONS.includes(data.investigation_type)) error = 'Please select an investigation type.';
  else if (data.deadline && !/^\d{4}-\d{2}-\d{2}$/.test(data.deadline)) error = 'Please enter a valid date.';
  else if (body.acknowledged !== true) error = 'Please confirm that this form does not create a client relationship.';
  return { data, error };
}

/** Returns { status, body }. Only answers ok:true once the mail server has accepted the message. */
export async function handleContact(body, ip) {
  if (!body || typeof body !== 'object') return { status: 400, body: { error: 'Invalid request.' } };
  // Honeypot: people never see this field. Answer normally so bots learn nothing.
  if (body.website) return { status: 200, body: { ok: true } };

  const { data, error } = validate(body);
  if (error) return { status: 400, body: { error } };
  if (rateLimited(ip)) return { status: 429, body: { error: 'Too many inquiries. Please call instead.' } };

  const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  if (!SMTP_HOST || !MAIL_FROM || !MAIL_TO) {
    console.error('[contact] SMTP_HOST, MAIL_FROM and MAIL_TO must be set; inquiry was not sent.');
    return { status: 503, body: {} };
  }
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      connectionTimeout: 8000,
      socketTimeout: 8000,
    });
    await transport.sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: { name: data.full_name, address: data.email },
      subject: `Confidential inquiry: ${data.investigation_type} (${data.full_name})`,
      text: [
        `Full name: ${data.full_name}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Safe to leave a voicemail: ${data.voicemail}`,
        `I am a: ${data.role}`,
        `Investigation type: ${data.investigation_type}`,
        `Deadline or court date: ${data.deadline || 'Not given'}`,
        '',
        'Summary:',
        data.summary || 'Not given',
      ].join('\n'),
    });
    return { status: 200, body: { ok: true } };
  } catch (e) {
    console.error('[contact] send failed:', e.code || e.message);
    return { status: 502, body: {} };
  }
}
