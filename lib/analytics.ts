type Gtag = (command: 'event', eventName: string, params: Record<string, unknown>) => void;

/**
 * Sends a `pressel_click` event when Google Analytics (gtag.js) is already on
 * the page. No tracking script is loaded by default; without gtag this is a no-op.
 */
export function trackPresselClick(slug: string, target: { gtag?: unknown } | undefined = globalThis as { gtag?: unknown }): boolean {
  const gtag = target?.gtag;
  if (typeof gtag !== 'function') return false;
  try {
    (gtag as Gtag)('event', 'pressel_click', { pressel: slug });
    return true;
  } catch {
    return false;
  }
}
