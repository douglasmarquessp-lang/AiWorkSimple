/**
 * Affiliate hoplink helpers for /recomenda/[slug].
 *
 * The `tid` (tracking ID) query parameter from the visitor's URL is copied onto
 * the hoplink so the affiliate network (e.g. ClickBank) can report which
 * campaign or ad produced the sale. Only a conservative character set is kept
 * so the value cannot break the URL or inject extra parameters.
 * Check your network's current limits and adjust TID_MAX_LENGTH if needed.
 */

export const TID_PARAM = 'tid';
export const TID_MAX_LENGTH = 64;

export function sanitizeTid(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined;
  const clean = raw.replace(/[^A-Za-z0-9_-]/g, '').slice(0, TID_MAX_LENGTH);
  return clean || undefined;
}

export function isValidHoplink(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

/** Returns the hoplink with `tid` set (or left untouched when there is no valid tid). */
export function buildHoplink(hoplink: string, rawTid?: string | null): string {
  const tid = sanitizeTid(rawTid);
  if (!tid) return hoplink;
  const url = new URL(hoplink);
  url.searchParams.set(TID_PARAM, tid);
  return url.toString();
}
