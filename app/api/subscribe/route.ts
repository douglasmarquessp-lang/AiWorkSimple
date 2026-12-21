import { NextRequest, NextResponse } from 'next/server';
import { deliverSubscription, validateEmail } from '@/lib/newsletter';

// Best-effort, per-instance throttle. Use a shared store (e.g. Upstash) if abuse becomes a problem.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    if (hits.size > 5000) hits.clear();
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many attempts. Please try again in a minute.' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const result = validateEmail(body.email);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }

  const source = typeof body.source === 'string' ? body.source.slice(0, 200) : 'unknown';
  const delivery = await deliverSubscription({
    email: result.email,
    source,
    subscribedAt: new Date().toISOString(),
  });

  if (!delivery.ok) {
    return NextResponse.json(
      { ok: false, error: 'We could not complete your sign-up right now. Please try again later.' },
      { status: delivery.error === 'not_configured' ? 503 : 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
