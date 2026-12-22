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
  {
    slug: 'ai-media-machine',
    // Keep as a draft until the real hoplink below is pasted in. Then set draft to false (or remove it).
    draft: true,
    productName: 'AI Media Machine',
    headline: 'AI Media Machine Review: 20+ AI Video & Marketing Tools for a One-Time Price?',
    subheadline:
      'An independent look at what the bundle includes, how the credits work, what it costs and who it actually suits.',
    description:
      'Independent look at AI Media Machine (AI Super Bundle): included tools, credits, pricing, pros, limitations and who should skip it.',
    // TODO: replace with your own ClickBank hoplink (Get Affiliate Link). The tid is added automatically.
    hoplink: 'https://YOUR_NICKNAME.BLUEFX01.hop.clickbank.net',
    ctaLabel: 'See the current price & what’s included',
    highlights: [
      'Lifetime access to 20+ AI video and marketing tools, according to the vendor',
      '5,000 credits that do not expire (described by the vendor as enough for about 100 video ads), with optional recharge packs from $9.99',
      'One payment for the toolset instead of a separate subscription for each app',
      '30-day money-back guarantee (requested through the vendor’s support)',
    ],
    body: `
## What is AI Media Machine?

AI Media Machine (sold as the AI Super Bundle) is a collection of AI tools for creating video and marketing content, sold by BlueFX. Tools named on the vendor’s page include a script-to-video generator, AI avatars, an AI voiceover studio, a music maker, a thumbnail maker, an AI cinematographer and an ebook writer, among others. Instead of subscribing to several separate apps, you pay once for access to the toolset and use a pool of credits to generate content.

The vendor’s page highlights 12 of the 20+ tools it says are included. Details can change, so check the official page for the current list.

## How the credits work

- The bundle comes with 5,000 credits that, according to the vendor, never expire.
- Some tools have monthly usage quotas, while others are described as unlimited. Examples of the caps listed on the vendor’s page: about 100 AI Cinematographer videos, 20 avatar videos and 50 thumbnails. Check which limit applies to the tools you care about.
- Extra credit packs are available, starting at $9.99.

Before you buy, write down the two or three tools you would actually use and check their limits on the official page.

## What we like

- **One payment for the toolset.** If you would otherwise pay for several separate AI apps, a single purchase can be simpler to manage.
- **Variety under one roof.** Video, creative and marketing tools in one place makes it easier to try different formats.
- **Credits that do not expire.** You can use them at your own pace.
- **A refund window.** The vendor offers a 30-day money-back guarantee.

## What to keep in mind

- **Price.** At the time of writing the offer was shown at around $297. The vendor also displays a higher “regular” price, so judge it by what you would actually pay today, and confirm the current price on the official page.
- **Credits are finite.** Heavy use may mean buying recharge packs.
- **Extra offers at checkout.** The funnel includes optional add-ons (order bumps reported at $67 and $37, and a $99 upsell). Read each one carefully before adding anything to your cart.
- **Mixed limits.** “Unlimited” on some tools and monthly caps on others can be confusing, so read the details.
- **Output quality varies.** AI-generated video depends on your prompts and your use case. Try it on a real project early in the refund window.
- **More tools is not always better.** A bundle only pays off if you use several of the tools regularly.

## Is it worth it?

A simple way to decide: add up what you currently pay, or would pay, for separate tools, then compare with the one-time price and the credit limits. If you make video or marketing content often and would use several tools, a bundle can make sense. If you only need one specific tool, a dedicated app may fit better.

## Before you buy

1. Confirm the current price and the list of included tools on the official page.
2. Read the refund terms.
3. Check the credit and quota limits for the tools you need.
4. Plan to test it early, so you can still request a refund if it is not for you.
`,
    notFor: [
      'Anyone who only needs one specific tool or a one-off video',
      'People expecting income or guaranteed results: this is software, not a business plan',
      'Anyone who prefers a monthly plan to a larger upfront payment',
      'Anyone not willing to spend time learning the tools',
    ],
    disclaimer:
      'BlueFX does not own or operate this website and is not responsible for its contents. We have not tested every tool in this bundle. Details come from the vendor’s own information and may change, so check the official page for the current price, included tools and refund terms. Results vary and depend on how you use the tools.',
  },
];

export function getPressel(slug: string): Pressel | undefined {
  return visiblePressels().find((p) => p.slug === slug);
}

export function visiblePressels(): Pressel[] {
  const isProd = process.env.NODE_ENV === 'production' && process.env.SHOW_DRAFT_PRESSELS !== 'true';
  return PRESSELS.filter((p) => !(isProd && p.draft));
}
