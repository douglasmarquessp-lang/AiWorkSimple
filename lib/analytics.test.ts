import { describe, expect, it, vi } from 'vitest';
import { trackPresselClick } from '@/lib/analytics';

describe('trackPresselClick', () => {
  it('fires a pressel_click event when gtag exists', () => {
    const gtag = vi.fn();
    expect(trackPresselClick('ai-media-machine', { gtag })).toBe(true);
    expect(gtag).toHaveBeenCalledWith('event', 'pressel_click', { pressel: 'ai-media-machine' });
  });

  it('does nothing when gtag is missing or not a function', () => {
    expect(trackPresselClick('x', {})).toBe(false);
    expect(trackPresselClick('x', { gtag: 'nope' })).toBe(false);
    expect(trackPresselClick('x', undefined)).toBe(false);
  });

  it('never throws if gtag throws', () => {
    const gtag = vi.fn(() => {
      throw new Error('blocked');
    });
    expect(trackPresselClick('x', { gtag })).toBe(false);
  });
});
