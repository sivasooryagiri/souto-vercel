import { createHash } from 'node:crypto';

const specialties = ['Digital Marketing', 'Web & E-commerce', 'Creative & Media', 'Consulting & BI', 'Other'];
const emailPattern = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;

const fields = {
  consultation: { name: 160, email: 254, phone: 64, service: 80, date: 10, time_slot: 20, message: 4000 },
  application: { name: 160, email: 254, role: 80, other_role: 160, resume_link: 2048, portfolio_link: 2048, additional_info: 4000, consent: 10 },
};

function isHttpUrl(value) {
  return URL.canParse(value) && ['https:', 'http:'].includes(new URL(value).protocol);
}

function isDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export async function readSubmission(request, kind) {
  if (Number(request.headers.get('content-length')) > 65536) return null;

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return null;
  }

  const submission = {};
  for (const [field, maxLength] of Object.entries(fields[kind])) {
    const value = formData.get(field) ?? '';
    if (typeof value !== 'string' || value.length > maxLength) return null;
    submission[field] = value.trim();
  }

  const { name, email } = submission;
  if (!name || !emailPattern.test(email)) return null;

  if (kind === 'consultation') {
    const { phone, service, date, time_slot, message } = submission;
    return phone && message && specialties.includes(service) && isDate(date)
      && ['Morning', 'Afternoon'].includes(time_slot) ? submission : null;
  }

  const { role, resume_link, portfolio_link, consent } = submission;
  return specialties.includes(role) && isHttpUrl(resume_link)
    && (!portfolio_link || isHttpUrl(portfolio_link)) && consent === 'agreed' ? submission : null;
}

export async function sendSubmission(kind, { email, subject, text, confirmationSubject, html }) {
  const { RESEND_API_KEY, EMAIL_FROM, EMAIL_RCV } = process.env;
  if (!RESEND_API_KEY || !EMAIL_FROM || !EMAIL_RCV) {
    throw new Error('Missing RESEND_API_KEY, EMAIL_FROM, or EMAIL_RCV');
  }

  const body = JSON.stringify([
    { from: EMAIL_FROM, to: [EMAIL_RCV], reply_to: email, subject, text },
    { from: EMAIL_FROM, to: [email], reply_to: EMAIL_RCV, subject: confirmationSubject, html },
  ]);
  const digest = createHash('sha256').update(body).digest('hex');
  const response = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + RESEND_API_KEY,
      'Content-Type': 'application/json',
      'Idempotency-Key': kind + '/' + digest,
      'x-batch-validation': 'strict',
    },
    body,
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) throw new Error('Resend rejected the batch (HTTP ' + response.status + ')');
}
