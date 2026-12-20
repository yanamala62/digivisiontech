const DEFAULT_EMAIL_ENDPOINT = '/api/send-email';
const REQUEST_TIMEOUT_MS = 15000;

export interface FormEmailPayload {
  subject: string;
  replyTo?: string;
  fields: Record<string, string>;
  honeypot?: string;
}

/**
 * Sends a form submission via the Cloudflare Worker endpoint (/api/send-email),
 * which delivers mail directly using Cloudflare Email Service (send_email binding).
 * Set VITE_EMAIL_ENDPOINT only if you need to override the endpoint URL.
 */
export async function sendFormEmail({
  subject,
  replyTo,
  fields,
  honeypot = '',
}: FormEmailPayload): Promise<void> {
  const endpoint = (import.meta.env.VITE_EMAIL_ENDPOINT || DEFAULT_EMAIL_ENDPOINT).trim();

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        subject,
        ...(replyTo ? { replyTo } : {}),
        fields,
        honeypot,
      }),
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('Email service timed out. Please try again in a moment.');
    }
    throw err;
  } finally {
    window.clearTimeout(timer);
  }

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    success?: boolean | string;
    message?: string;
    error?: string;
  };

  const succeeded = response.ok && data.ok !== false && data.success !== false;

  if (!succeeded) {
    throw new Error(data.message || data.error || 'Unable to send email right now. Please try again.');
  }
}
