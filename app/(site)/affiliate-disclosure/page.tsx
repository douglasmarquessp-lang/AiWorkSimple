import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Affiliate Disclosure',
  description:
    'AIWorkSimple may earn a commission when you buy through some links on this site, at no extra cost to you. Here is how that works.',
  path: '/affiliate-disclosure',
});

export default function AffiliateDisclosurePage() {
  return (
    <LegalPage
      eyebrow="Transparency"
      title="Affiliate Disclosure"
      intro="AIWorkSimple is reader-supported. When you buy through some of the links on this site, we may earn a commission, at no extra cost to you."
      lastUpdated={LEGAL_LAST_UPDATED}
    >
      <h2>What an affiliate link is</h2>
      <p>
        An affiliate link is a tracked link to a product or service. If you click it and then make a purchase, the
        seller may pay us a commission. The price you pay is the same as if you had gone to the seller directly.
        Some affiliate programmes we may take part in include those run by software vendors directly and affiliate
        networks such as ClickBank.
      </p>

      <h2>Where you will see them</h2>
      <ul>
        <li>In our <Link href="/resources">resource guides</Link> and tool reviews.</li>
        <li>In articles that mention specific products.</li>
        <li>On product recommendation pages under <code>/recomenda/</code>.</li>
        <li>Occasionally in our newsletter.</li>
      </ul>
      <p>
        Pages that contain affiliate links show a short notice near the top of the page and link back to this
        disclosure.
      </p>

      <h2>Our editorial rules</h2>
      <ul>
        <li>Commissions do not decide which tools we include, how we rank them or what we say about them.</li>
        <li>We include tools that do not have an affiliate programme when they are a good fit for readers.</li>
        <li>We describe limitations and downsides, not just benefits.</li>
        <li>Vendors cannot pay to change a review or buy a place in a guide.</li>
        <li>We avoid income claims and promises of guaranteed results.</li>
      </ul>

      <h2>FTC and similar rules</h2>
      <p>
        This disclosure is made in line with the U.S. Federal Trade Commission&apos;s Guides Concerning the Use of
        Endorsements and Testimonials in Advertising, and similar consumer protection rules in other countries.
      </p>

      <h2>Questions</h2>
      <p>
        If you have questions about a specific link or relationship, email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
