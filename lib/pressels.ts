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

interface PresselBase {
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
  /** Extra disclaimer shown under the final CTA (e.g. results vary, health notice). */
  disclaimer?: string;
}

/** Original text-first layout. Entries without `layout` use it. */
export interface SimplePressel extends PresselBase {
  layout?: 'simple';
  /** Short benefit bullets: describe features, not promised outcomes. */
  highlights: string[];
  /** Main copy in Markdown. */
  body: string;
  /** Who it is probably not for: builds trust and reduces refunds. */
  notFor?: string[];
}

/** Built-in inline SVG illustrations available to rich pressels. */
export type RichIllustration = 'media-toolkit';
export type RichToolGroupIcon = 'video' | 'research' | 'audio' | 'repurpose';

/**
 * Content for the rich, sectioned layout. Every visible sentence lives here,
 * so a new offer only needs a new data entry. Only use facts the vendor
 * publishes; never invent numbers, testimonials or scarcity.
 */
export interface RichPresselContent {
  hero: {
    badge: string;
    /** e.g. "Price listed by the vendor: about $297, one-time". */
    priceNote: string;
    /** Shown under the main CTA. */
    ctaMicrotext: string;
    /** Honesty note, e.g. that not every tool was tested. */
    note: string;
    illustration: RichIllustration;
    illustrationAlt: string;
    /** Caption under every illustration: they are our own graphics, never product screenshots. */
    illustrationCaption: string;
  };
  /** Shorter label for the sticky mobile CTA bar. */
  stickyCtaLabel: string;
  facts: { items: { value: string; label: string }[]; footnote: string };
  inside: {
    heading: string;
    intro?: string;
    groups: { icon: RichToolGroupIcon; title: string; description: string; tools: string[] }[];
    caption: string;
  };
  limits: {
    heading: string;
    intro: string;
    columns: [string, string];
    rows: { tool: string; limit: string }[];
    notes: string[];
  };
  checkout: {
    heading: string;
    intro: string;
    main: { label: string; price: string; note?: string };
    addOns: { label: string; price: string }[];
    note: string;
  };
  calculator: {
    heading: string;
    intro: string;
    sliderLabel: string;
    /** One-time price used in the comparison, whole dollars. */
    price: number;
    min: number;
    max: number;
    step: number;
    initial: number;
    disclaimer: string;
  };
  prosCons: { heading: string; pros: string[]; cons: string[] };
  fit: { heading: string; goodIfHeading: string; goodIf: string[]; lookCloserHeading: string; lookCloserIf: string[] };
  faqs: { heading: string; items: { q: string; a: string }[] };
  finalCta: { heading: string; text: string };
  /** Long disclaimer paragraphs shown after the final CTA. */
  disclaimer: string[];
  /** Statement required by the vendor, shown in the page footer. */
  vendorFooter: string;
}

export interface RichPressel extends PresselBase {
  layout: 'rich';
  rich: RichPresselContent;
}

export type Pressel = SimplePressel | RichPressel;

export function isRichPressel(p: Pressel): p is RichPressel {
  return p.layout === 'rich';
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
    layout: 'rich',
    productName: 'AI Media Machine',
    headline: 'AI Media Machine: one payment for 20+ AI video & marketing tools — is it worth it?',
    subheadline:
      'An independent buyer’s guide to what the bundle includes, how the credits and limits work, what you pay at checkout and who it suits.',
    description:
      'Independent buyer’s guide to AI Media Machine (AI Super Bundle): included tools, credits and limits, checkout add-ons, pros, cons and who it suits.',
    // TODO: replace with your own ClickBank hoplink (Get Affiliate Link). The tid is added automatically.
    hoplink: 'https://YOUR_NICKNAME.BLUEFX01.hop.clickbank.net',
    ctaLabel: 'See the current price & what’s included',
    rich: {
      hero: {
        badge: 'Independent buyer’s guide',
        priceNote: 'Price listed by the vendor: about $297, one-time',
        ctaMicrotext: 'Opens the vendor’s official site. No purchase is made here.',
        note: 'We have not tested every tool in this bundle. This guide summarizes the vendor’s published information, which may change.',
        illustration: 'media-toolkit',
        illustrationAlt:
          'Abstract illustration of a video frame, an audio waveform and content tiles representing a bundle of AI media tools.',
        illustrationCaption: 'Illustrative graphic, not a product screenshot',
      },
      stickyCtaLabel: 'Check the current price',
      facts: {
        items: [
          { value: '12', label: 'highlighted tools*' },
          { value: '5,000', label: 'credits*' },
          { value: '30-day', label: 'refund window*' },
          { value: '$0/mo', label: 'base fee*' },
        ],
        footnote: '* Per the vendor. Details may change; check the official page.',
      },
      inside: {
        heading: 'What’s inside',
        intro:
          'AI Media Machine, also sold as the AI Super Bundle by BlueFX, gives lifetime access to 20+ AI tools for video and marketing. The vendor’s page highlights 12 of them:',
        groups: [
          {
            icon: 'video',
            title: 'Video creation',
            description: 'Turn scripts and ideas into video, presenters and thumbnails.',
            tools: ['Script-to-Video', 'AI Cinematographer', 'Talking AI Avatar', 'AI Thumbnail Maker'],
          },
          {
            icon: 'research',
            title: 'Ad research',
            description: 'Look at existing ads and offers before you create your own.',
            tools: ['Winning Ads Finder', 'Top Offers Finder', 'Video Analyzer'],
          },
          {
            icon: 'audio',
            title: 'Audio & voice',
            description: 'Add narration and background music to your content.',
            tools: ['AI Voiceover Studio', 'AI Music Maker'],
          },
          {
            icon: 'repurpose',
            title: 'Content repurposing',
            description: 'Reuse ideas across formats and create supporting assets.',
            tools: ['Content Multiplier', 'AI Ebook Writer', 'AI Logo Generator'],
          },
        ],
        caption: 'Summarized from the vendor’s published information. Limits vary by tool.',
      },
      limits: {
        heading: 'Credits & limits',
        intro:
          '“Lifetime access” does not mean unlimited generation. Some tools have a monthly quota and others are described by the vendor as unlimited. Examples of the monthly quotas listed by the vendor:',
        columns: ['Tool', 'Monthly quota (per vendor)'],
        rows: [
          { tool: 'AI Cinematographer', limit: 'About 100 videos' },
          { tool: 'Talking AI Avatar', limit: '20 avatar videos' },
          { tool: 'AI Thumbnail Maker', limit: '50 thumbnails' },
        ],
        notes: [
          'The bundle includes 5,000 credits that do not expire. The vendor describes this as enough for about 100 video ads.',
          'Credits are finite: once they are used up, extra credit packs are sold separately, starting at $9.99.',
          'Before buying, check the limits for the two or three tools you would actually use.',
        ],
      },
      checkout: {
        heading: 'What you pay at checkout',
        intro: 'The main offer is a one-time payment. The checkout also shows optional extras.',
        main: { label: 'AI Media Machine (one-time)', price: 'about $297', note: 'Confirm the current price on the official page.' },
        addOns: [
          { label: 'Optional order bump', price: '$67' },
          { label: 'Optional order bump', price: '$37' },
          { label: 'Optional upsell', price: '$99' },
        ],
        note: 'Read each offer before adding it to your cart.',
      },
      calculator: {
        heading: 'Would one payment make sense for you?',
        intro: 'Move the slider to what you spend each month on AI video, voice, design or ad research tools.',
        sliderLabel: 'Your monthly spend on tools',
        price: 297,
        min: 10,
        max: 200,
        step: 5,
        initial: 50,
        disclaimer: 'Illustrative — assumes the bundle replaces those subscriptions and excludes extra credit packs.',
      },
      prosCons: {
        heading: 'Pros and cons',
        pros: [
          'One payment for the toolset instead of a subscription for each app',
          'Video, audio, research and repurposing tools in one place',
          '5,000 credits that do not expire, used at your own pace',
          '30-day refund window, requested by email to the vendor’s support',
        ],
        cons: [
          'Credits are finite; heavy use means buying extra packs (from $9.99)',
          'Mixed limits: some tools have monthly quotas, others are “unlimited”',
          'Optional add-ons at checkout ($67, $37 and $99) can raise the total',
          'About $297 upfront is more than a single monthly plan',
          'We have not tested every tool; output quality depends on your prompts and use case',
        ],
      },
      fit: {
        heading: 'Is it right for you?',
        goodIfHeading: 'Worth a closer look if you…',
        goodIf: [
          'create video or marketing content regularly',
          'would use several of the included tools, not just one',
          'prefer a one-time payment to several monthly subscriptions',
          'can test it on a real project early in the 30-day refund window',
        ],
        lookCloserHeading: 'Look closer if you…',
        lookCloserIf: [
          'need unlimited generation at high volume',
          'need a specific AI model or advanced editing features',
          'have corporate licensing or privacy requirements',
          'only need one tool occasionally',
        ],
      },
      faqs: {
        heading: 'Frequently asked questions',
        items: [
          {
            q: 'What is AI Media Machine?',
            a: 'A bundle of 20+ AI tools for video and marketing content, sold by BlueFX (also as the AI Super Bundle). You pay once for lifetime access and use a pool of credits, plus monthly quotas on some tools.',
          },
          {
            q: 'Does lifetime access mean unlimited generation?',
            a: 'No. Access to the tools is lifetime, but the 5,000 included credits are finite and some tools have monthly quotas. Extra credit packs are sold separately, starting at $9.99.',
          },
          {
            q: 'Is it suitable for a beginner?',
            a: 'We have not tested every tool, so we cannot say how easy each one is. If you buy, try it on a real project early, while you are still inside the 30-day refund window.',
          },
          {
            q: 'Can I use the output for ads or client work?',
            a: 'Check the vendor’s licence terms before you buy. We cannot confirm what commercial or client use is allowed.',
          },
          {
            q: 'Who handles payment, refunds and support?',
            a: 'The vendor, on its own website. AIWorkSimple does not process payments. According to the vendor, refunds within 30 days are requested by email to its support team.',
          },
          {
            q: 'Is this a hands-on review?',
            a: 'No. This is an independent guide based on the vendor’s published information. We have not tested every tool in the bundle.',
          },
          {
            q: 'Will the price change?',
            a: 'It may. The price and the included tools are set by the vendor and can change at any time. Check the official page before you buy.',
          },
        ],
      },
      finalCta: {
        heading: 'Ready to check the details for yourself?',
        text: 'Compare the current price, the included tools and the credit limits on the vendor’s official page before you decide.',
      },
      disclaimer: [
        'AIWorkSimple is an independent website. If you buy through the links on this page, we may earn a commission at no extra cost to you.',
        'We have not tested every tool in this bundle. The information on this page summarizes the vendor’s published information and may change at any time. Check the official page for the current price, included tools, limits, licence and refund terms.',
        'Payment, delivery, refunds and support are handled by the vendor. Results vary and depend on how you use the tools. This page does not promise any income or result.',
      ],
      vendorFooter:
        'BlueFX does not own or operate this website and is not responsible for its contents. This website is owned by Douglas Marques, an independent marketing affiliate.',
    },
  },
];

export function getPressel(slug: string): Pressel | undefined {
  return visiblePressels().find((p) => p.slug === slug);
}

export function visiblePressels(): Pressel[] {
  // Drafts stay hidden in production builds, but are visible in Vercel preview deployments for review.
  const isProd =
    process.env.NODE_ENV === 'production' &&
    process.env.SHOW_DRAFT_PRESSELS !== 'true' &&
    process.env.VERCEL_ENV !== 'preview';
  return PRESSELS.filter((p) => !(isProd && p.draft));
}
