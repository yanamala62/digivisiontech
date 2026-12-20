interface EmailAddress {
  email: string;
  name: string;
}

interface EmailMessageBuilder {
  to: string | EmailAddress | Array<string | EmailAddress>;
  from: string | EmailAddress;
  subject: string;
  text?: string;
  html?: string;
  replyTo?: string | EmailAddress;
}

interface SendEmailBinding {
  send(message: EmailMessageBuilder): Promise<unknown>;
}

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
  SEND_EMAIL: SendEmailBinding;
  EMAIL_FROM?: string;
  EMAIL_TO?: string;
}

interface RequestPayload {
  subject?: unknown;
  replyTo?: unknown;
  fields?: unknown;
  honeypot?: unknown;
}

const DEFAULT_FROM = 'noreply@digivisiontechnologies.com';
const DEFAULT_TO = 'info@digivisiontechnologies.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELDS = 20;
const MAX_FIELD_VALUE_LENGTH = 4000;
const MAX_SUBJECT_LENGTH = 200;

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function formatLabel(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/^./, (ch) => ch.toUpperCase());
}

async function handleSendEmail(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, success: false, message: 'Method not allowed.' }, 405);
  }

  let payload: RequestPayload;
  try {
    payload = (await request.json()) as RequestPayload;
  } catch {
    return jsonResponse({ ok: false, success: false, message: 'Invalid JSON request body.' }, 400);
  }

  // Silently accept bot submissions that fill the hidden honeypot field.
  if (typeof payload.honeypot === 'string' && payload.honeypot.trim().length > 0) {
    return jsonResponse({ ok: true, success: true, message: 'Message received.' });
  }

  const rawSubject = typeof payload.subject === 'string' ? stripHeaderBreaks(payload.subject) : '';
  const subject = rawSubject.slice(0, MAX_SUBJECT_LENGTH);
  if (!subject) {
    return jsonResponse({ ok: false, success: false, message: 'Subject is required.' }, 400);
  }

  let replyTo: string | undefined;
  if (typeof payload.replyTo === 'string' && payload.replyTo.trim().length > 0) {
    const candidate = stripHeaderBreaks(payload.replyTo);
    if (!EMAIL_PATTERN.test(candidate)) {
      return jsonResponse({ ok: false, success: false, message: 'Please provide a valid email address.' }, 400);
    }
    replyTo = candidate;
  }

  const rawFields = payload.fields;
  if (!rawFields || typeof rawFields !== 'object' || Array.isArray(rawFields)) {
    return jsonResponse({ ok: false, success: false, message: 'Form fields are required.' }, 400);
  }

  const entries: Array<[string, string]> = [];
  for (const [key, value] of Object.entries(rawFields).slice(0, MAX_FIELDS)) {
    const safeKey = stripHeaderBreaks(String(key)).slice(0, 80);
    const safeVal = String(value ?? '').trim().slice(0, MAX_FIELD_VALUE_LENGTH);
    if (safeKey) {
      entries.push([safeKey, safeVal || '-']);
    }
  }

  if (entries.length === 0) {
    return jsonResponse({ ok: false, success: false, message: 'At least one form field is required.' }, 400);
  }

  const fromEmail = (env.EMAIL_FROM || DEFAULT_FROM).trim();
  const toEmail = (env.EMAIL_TO || DEFAULT_TO).trim();

  const textLines = [
    subject,
    '='.repeat(Math.min(subject.length, 60)),
    '',
    ...entries.map(([k, v]) => `${formatLabel(k)}: ${v}`),
    '',
    'Sent from Digivision Technologies website.',
  ];

  const htmlRows = entries
    .map(
      ([k, v]) =>
        `<tr>` +
        `<td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f8fafc;vertical-align:top;white-space:nowrap;">${escapeHtml(formatLabel(k))}</td>` +
        `<td style="padding:8px 12px;border:1px solid #e5e7eb;vertical-align:top;white-space:pre-wrap;">${escapeHtml(v)}</td>` +
        `</tr>`,
    )
    .join('');

  const html =
    `<div style="font-family:Arial,sans-serif;color:#1b2a41;line-height:1.5;max-width:640px;">` +
    `<h2 style="margin:0 0 12px;color:#0a1424;font-size:18px;">${escapeHtml(subject)}</h2>` +
    `<table style="border-collapse:collapse;width:100%;font-size:14px;">${htmlRows}</table>` +
    `<p style="margin:16px 0 0;font-size:12px;color:#64748b;">Sent from Digivision Technologies website.</p>` +
    `</div>`;

  try {
    await env.SEND_EMAIL.send({
      from: { email: fromEmail, name: 'Digivision Technologies Website' },
      to: toEmail,
      ...(replyTo ? { replyTo } : {}),
      subject,
      text: textLines.join('\n'),
      html,
    });
    return jsonResponse({ ok: true, success: true, message: 'Email sent successfully.' });
  } catch (err) {
    console.error('SEND_EMAIL failed:', err);
    return jsonResponse(
      { ok: false, success: false, message: 'Unable to send email right now. Please try again.' },
      502,
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/send-email') {
      return handleSendEmail(request, env);
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ ok: false, success: false, message: 'Not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
