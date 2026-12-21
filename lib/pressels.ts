/**
 * Pressel (pre-sell) pages served at /recomenda/[slug].
 *
 * Each entry produces one static page. The visitor's `?tid=` parameter is
 * appended to `hoplink` on the call-to-action buttons. Pages are noindex and
 * excluded from the sitemap because they are meant for paid/direct traffic.
 *
 * Content rules (also required by most networks and ad platforms):
 * - no income claims, guaranteed results or fake scarcity;
 * - no fabricated testimonials or reviews;
 * - health/finance offers need extra care and their own disclaimers;
 * - keep the affiliate notice visible (rendered automatically).
 */

export interface Pressel {
  slug: string;
  /** Hidden from production builds when true (for examples and drafts). */
  draft?: boolean;
  productName: string;
  /** Meta title and H1. */
  headline: string;
  subheadline: string;
  /** Meta description. */
  description: string;
  /** Affiliate hoplink (https). The `tid` parameter is added at click time. */
  hoplink: string;
  ctaLabel: string;
  image?: { src: string; alt: string };
  /** Short benefit bullets: describe features, not promised outcomes. */
  highlights: string[];
  /** Main copy in Markdown. */
  body: string;
  /** Who it is probably not for: builds trust and reduces refunds. */
  notFor?: string[];
  /** Extra disclaimer shown under the CTA (e.g. results vary, health notice). */
  disclaimer?: string;
}

export const PRESSELS: Pressel[] = [
  {
    slug: 'exemplo',
    draft: true,
    productName: 'Example Product',
    headline: 'Example Product: what it is and who it is for',
    subheadline: 'A template page showing how a recommendation page is structured. Replace this entry with a real offer.',
    description: 'Template recommendation page for AIWorkSimple. Not a real offer.',
    hoplink: 'https://example.com/?affiliate=YOUR_ID&vendor=VENDOR_ID',
    ctaLabel: 'Visit the official site',
    highlights: [
      'Explain the main feature in plain language',
      'Say what the buyer gets (format, access, support)',
      'Mention the refund policy if the vendor offers one',
    ],
    body: `
## What is Example Product?

Describe the product honestly in two or three short paragraphs: what problem it addresses, how it works and what the buyer actually receives.

## What we like

- A concrete feature and why it matters.
- Another concrete feature.

## What to keep in mind

- A real limitation or requirement.
- Pricing or subscription details the reader should check before buying.
`,
    notFor: ['People looking for a guaranteed result', 'Anyone who needs a feature it does not have'],
    disclaimer: 'Individual results vary. Check the vendor’s terms and refund policy before you buy.',
  },
];

export function getPressel(slug: string): Pressel | undefined {
  return visiblePressels().find((p) => p.slug === slug);
}

export function visiblePressels(): Pressel[] {
  const isProd = process.env.NODE_ENV === 'production' && process.env.SHOW_DRAFT_PRESSELS !== 'true';
  return PRESSELS.filter((p) => !(isProd && p.draft));
}
