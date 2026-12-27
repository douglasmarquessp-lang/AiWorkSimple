import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { CONTACT_EMAIL, SITE_OWNER } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Get in touch with AIWorkSimple: corrections, tool suggestions, partnership questions and privacy requests.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <LegalPage
      eyebrow="Contact"
      title="Get in touch"
      intro="We read every message. The fastest way to reach us is by email."
    >
      <div className="my-8 rounded-2xl border border-border bg-card p-6">
        <p className="text-sm text-muted-foreground">Responsible for this site</p>
        <p className="mb-5 mt-1 text-xl font-semibold text-foreground">{SITE_OWNER}</p>
        <p className="text-sm text-muted-foreground">Email</p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-1 inline-block break-all text-xl font-semibold text-primary no-underline hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        <p className="mt-3 text-sm text-muted-foreground">We usually reply within a few business days.</p>
      </div>

      <h2>What to write to us about</h2>
      <ul>
        <li>
          <strong>Corrections.</strong> If something in a guide is wrong or out of date, tell us which page and what
          changed. We fix factual errors as quickly as we can.
        </li>
        <li>
          <strong>Tool suggestions.</strong> Know a tool we should look at? Send us the name and what you use it for.
        </li>
        <li>
          <strong>Partnerships.</strong> Vendors are welcome to get in touch, but payment cannot buy a place in our
          guides or a favourable description. See our <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
        </li>
        <li>
          <strong>Privacy requests.</strong> To access, correct or delete personal data we hold about you (for
          example, your newsletter subscription), email us with the subject line &quot;Privacy request&quot;. See
          the <Link href="/privacy">privacy policy</Link> for details.
        </li>
      </ul>

      <h2>Newsletter</h2>
      <p>
        Every newsletter email includes an unsubscribe link. If you have trouble unsubscribing, email us and we will
        remove you manually.
      </p>
    </LegalPage>
  );
}
