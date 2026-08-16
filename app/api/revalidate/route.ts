import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_TAGS: ReadonlySet<string> = new Set(['articles']);

function digestHex(value: string): Promise<string> {
  return crypto.subtle
    .digest('SHA-256', new TextEncoder().encode(value))
    .then((hash) =>
      Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join(''),
    );
}

function constantTimeEquals(a: string, b: string): boolean {
  let diff = 0;
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i += 1) {
    diff |= (a.charCodeAt(i) ?? 0) ^ (b.charCodeAt(i) ?? 0);
  }
  return diff === 0 && a.length === b.length;
}

async function tokensEqual(a: string, b: string): Promise<boolean> {
  const [aDigest, bDigest] = await Promise.all([digestHex(a), digestHex(b)]);
  return constantTimeEquals(aDigest, bDigest);
}

function unauthorized(): NextResponse {
  return NextResponse.json({ revalidated: false, message: 'Invalid token' }, { status: 401 });
}

function badRequest(message: string): NextResponse {
  return NextResponse.json({ revalidated: false, message }, { status: 400 });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const secret = process.env.SITE_REVALIDATE_TOKEN;
  if (!secret) {
    return NextResponse.json(
      { revalidated: false, message: 'Server not configured for revalidation (SITE_REVALIDATE_TOKEN missing)' },
      { status: 500 },
    );
  }

  const headerToken = request.headers.get('x-revalidate-token');
  const queryToken = new URL(request.url).searchParams.get('secret');
  const provided = headerToken ?? queryToken;
  if (!provided || !(await tokensEqual(provided, secret))) {
    return unauthorized();
  }

  let tags: unknown;
  let slug: unknown;
  try {
    const body = await request.json();
    tags = (body as { tags?: unknown })?.tags;
    slug = (body as { slug?: unknown })?.slug;
  } catch {
    return badRequest('Invalid JSON body');
  }

  if (!Array.isArray(tags) || tags.length === 0) {
    if (typeof slug === 'string' && slug.length > 0 && slug.length <= 200) {
      tags = ['articles'];
    } else {
      return badRequest('Missing "tags" array or valid "slug" string in request body');
    }
  }

  const allowed: string[] = [];
  for (const tag of tags as unknown[]) {
    if (typeof tag === 'string' && ALLOWED_TAGS.has(tag) && !allowed.includes(tag)) {
      allowed.push(tag);
    }
  }

  if (allowed.length === 0) {
    return badRequest('No allowed tags provided');
  }

  try {
    for (const tag of allowed) {
      revalidateTag(tag, { expire: 0 });
    }
  } catch (error) {
    return NextResponse.json(
      { revalidated: false, message: 'Failed to revalidate', error: error instanceof Error ? error.message : String(error) },
      { status: 500 },
    );
  }

  return NextResponse.json({ revalidated: true, now: Date.now(), tags: allowed });
}
