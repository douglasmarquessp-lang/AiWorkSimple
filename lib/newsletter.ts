/**
 * Newsletter sign-up helpers, shared by the form (client) and /api/subscribe (server).
 *
 * Connecting an email tool: set NEWSLETTER_WEBHOOK_URL to an endpoint that
 * accepts a JSON POST. That covers Zapier/Make/n8n webhooks, which can forward
 * to Mailchimp, Kit (ConvertKit), Brevo, Beehiiv, etc. For a native provider
 * integration, replace `deliverSubscription` below.
 */

export const EMAIL_MAX_LENGTH = 254;

// Pragmatic check: one @, no spaces, a dot in the domain, sensible TLD.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

export type EmailValidation = { ok: true; email: string } | { ok: false; error: string };

export function validateEmail(raw: unknown): EmailValidation {
  if (typeof raw !== 'string') return { ok: false, error: 'Please enter your email address.' };
  const email = raw.trim().toLowerCase();
  if (!email) return { ok: false, error: 'Please enter your email address.' };
  if (email.length > EMAIL_MAX_LENGTH || !EMAIL_RE.test(email) || email.includes('..')) {
    return { ok: false, error: 'Please enter a valid email address, like name@example.com.' };
  }
  return { ok: true, email };
}

export interface SubscriptionPayload {
  email: string;
  source: string;
  subscribedAt: string;
}

export type DeliveryResult = { ok: true; delivered: boolean } | { ok: false; error: string };

export async function deliverSubscription(payload: SubscriptionPayload): Promise<DeliveryResult> {
  const url = process.env.NEWSLETTER_WEBHOOK_URL;

  if (!url) {
    if (process.env.NODE_ENV === 'production') {
      console.error('newsletter: NEWSLETTER_WEBHOOK_URL is not configured; sign-up was not stored.');
      return { ok: false, error: 'not_configured' };
    }
    console.info('newsletter (dev, not delivered):', payload);
    return { ok: true, delivered: false };
  }

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (process.env.NEWSLETTER_WEBHOOK_SECRET) {
    headers['Authorization'] = `Bearer ${process.env.NEWSLETTER_WEBHOOK_SECRET}`;
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    if (!res.ok) {
      console.error(`newsletter: webhook responded with ${res.status}`);
      return { ok: false, error: 'provider_error' };
    }
    return { ok: true, delivered: true };
  } catch (error) {
    console.error('newsletter: webhook request failed:', error instanceof Error ? error.message : error);
    return { ok: false, error: 'provider_error' };
  }
}
