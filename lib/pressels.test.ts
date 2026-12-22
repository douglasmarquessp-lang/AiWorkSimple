import { describe, expect, it } from 'vitest';
import { isValidHoplink } from '@/lib/hoplink';
import { isRichPressel, PRESSELS } from '@/lib/pressels';

const VENDOR_FOOTER =
  'BlueFX does not own or operate this website and is not responsible for its contents. This website is owned by Douglas Marques, an independent marketing affiliate.';

// Claims the content rules forbid on any pressel.
const BANNED = [
  /\b997\b/,
  /%\s*off/i,
  /\d+\s*%\s*discount/i,
  /countdown/i,
  /only\s+\d+\s+(left|spots|copies)/i,
  /limited[-\s]time/i,
  /expires?\s+(today|tonight|soon)/i,
  /\bguaranteed\s+(income|profits?|earnings)/i,
  /\bwe guarantee\b/i,
  /\$\s?\d[\d,]*\s*(per|\/)\s*(day|week|month)\s+(income|profit)/i,
  /ad cloner/i,
  /testimonial/i,
];

describe('pressels', () => {
  it('slugs are unique and URL-safe', () => {
    const slugs = PRESSELS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/);
  });

  it('every hoplink is a valid http(s) URL', () => {
    for (const p of PRESSELS) expect(isValidHoplink(p.hoplink), p.slug).toBe(true);
  });

  it('no pressel uses banned claims', () => {
    for (const p of PRESSELS) {
      const text = JSON.stringify(p);
      for (const re of BANNED) expect(text, `${p.slug} matches ${re}`).not.toMatch(re);
    }
  });
});

describe('ai-media-machine (rich)', () => {
  const p = PRESSELS.find((x) => x.slug === 'ai-media-machine');

  it('uses the rich layout and stays a draft until the real hoplink is set', () => {
    expect(p && isRichPressel(p)).toBe(true);
    if (p?.hoplink.includes('YOUR_NICKNAME')) expect(p.draft).toBe(true);
  });

  it('includes the vendor-required footer text verbatim', () => {
    if (!p || !isRichPressel(p)) throw new Error('missing');
    expect(p.rich.vendorFooter).toBe(VENDOR_FOOTER);
  });

  it('labels illustrations and states that not every tool was tested', () => {
    if (!p || !isRichPressel(p)) throw new Error('missing');
    expect(p.rich.hero.illustrationCaption).toBe('Illustrative graphic, not a product screenshot');
    expect(JSON.stringify(p.rich)).toMatch(/not tested every tool/);
  });

  it('calculator matches the spec', () => {
    if (!p || !isRichPressel(p)) throw new Error('missing');
    expect(p.rich.calculator).toMatchObject({ price: 297, min: 10, max: 200, step: 5, initial: 50 });
    expect(p.rich.calculator.disclaimer).toBe(
      'Illustrative — assumes the bundle replaces those subscriptions and excludes extra credit packs.',
    );
  });

  it('lists the 12 highlighted tools exactly once', () => {
    if (!p || !isRichPressel(p)) throw new Error('missing');
    const tools = p.rich.inside.groups.flatMap((g) => g.tools);
    expect(tools).toHaveLength(12);
    expect(new Set(tools).size).toBe(12);
  });
});
