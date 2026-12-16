const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const REQUEST_TIMEOUT_MS = 15000;

export interface FormEmailPayload {
  subject: string;
  replyTo?: string;
  fields: Record<string, string>;
}

/**
 * Sends a form submission directly from the browser (no backend required).
 * Uses Formspree when VITE_FORMSPREE_ENDPOINT is set, otherwise Web3Forms
 * via VITE_WEB3FORMS_ACCESS_KEY.
 */
export async function sendFormEmail({
  subject,
  replyTo,
  fields,
}: FormEmailPayload): Promise<void> {
  const formspreeEndpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim();
  const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();

  if (!formspreeEndpoint && !web3FormsKey) {
    throw new Error('Email service is not configured.');
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    if (formspreeEndpoint) {
      response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          ...(replyTo ? { _replyto: replyTo } : {}),
          ...fields,
        }),
        signal: controller.signal,
      });
    } else {
      const formData = new FormData();
      formData.append('access_key', web3FormsKey);
      formData.append('subject', subject);
      formData.append('from_name', fields.name || 'Digivision Technologies Website');
      if (replyTo) {
        formData.append('replyto', replyTo);
      }
      for (const [key, value] of Object.entries(fields)) {
        formData.append(key, value);
      }
      response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      });
    }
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

  const succeeded = formspreeEndpoint
    ? response.ok && data.ok !== false
    : response.ok && (data.success === true || data.success === 'true');

  if (!succeeded) {
    throw new Error(data.message || data.error || 'Unable to send email right now. Please try again.');
  }
}
