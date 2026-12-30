import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED, SITE_OWNER } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'How AIWorkSimple collects, uses and protects personal data, including server logs, cookies, advertising and affiliate links.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="This policy explains what personal data AIWorkSimple.com collects, why we collect it and the choices you have."
      lastUpdated={LEGAL_LAST_UPDATED}
    >
      <h2>1. Who we are</h2>
      <p>
        AIWorkSimple.com (&quot;AIWorkSimple&quot;, &quot;we&quot;, &quot;us&quot;) is an independent website run by{' '}
        {SITE_OWNER} that publishes guides and comparisons of AI and productivity tools. For any privacy question, contact us at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>2. Data we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li>
          <strong>Emails you send us:</strong> your email address, name (if you include it) and the content of your
          message.
        </li>
      </ul>
      <h3>Information collected automatically</h3>
      <ul>
        <li>
          <strong>Server and security logs:</strong> our hosting provider, Netlify, automatically records technical data such
          as IP address, browser type, the pages requested and the time of the request. These logs are used to keep
          the site running, secure and free of abuse.
        </li>
        <li>
          <strong>Analytics:</strong> if we use an analytics service, we configure it to measure aggregate traffic
          (for example, which pages are popular) rather than to build profiles of individual visitors. We will list
          any such service here.
        </li>
      </ul>
      <p>We do not knowingly collect sensitive personal data, and we do not sell your personal data for money.</p>

      <h2>3. How we use your data</h2>
      <ul>
        <li>To reply to your messages.</li>
        <li>To operate, secure and improve the website.</li>
        <li>To comply with legal obligations.</li>
      </ul>
      <p>
        Our legal bases are your <strong>consent</strong> (for example, for optional cookies; you can withdraw it at
        any time), our{' '}
        <strong>legitimate interests</strong> in running a secure and useful website, and{' '}
        <strong>legal obligations</strong> where they apply.
      </p>

      <h2>4. Cookies and advertising</h2>
      <p>
        Strictly necessary cookies may be set by our hosting
        infrastructure for security and performance. If we add optional cookies (for example, analytics that require
        consent in your region), we will ask for your consent first where the law requires it.
      </p>
      <p>
        If you save tools or switch between light and dark mode, those choices are stored only in your own browser
        (local storage) so the site can remember them. They are not sent to us, and clearing your browser data removes
        them.
      </p>
      <h3>Google AdSense and other ad partners</h3>
      <p>
        We plan to show ads through Google AdSense to help fund the site. Ads are not active on the date shown at the
        top of this page. When they are active:
      </p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this website
          or other websites.
        </li>
        <li>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits
          to this site and other sites on the internet.
        </li>
        <li>
          You can opt out of personalized advertising from Google in{' '}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          . You can opt out of some other vendors&apos; use of cookies for personalized advertising at{' '}
          <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
            www.aboutads.info
          </a>
          .
        </li>
        <li>
          If you visit from the European Economic Area, the United Kingdom or Switzerland, we will ask for your consent
          before advertising cookies are used, and you can change your choice later.
        </li>
        <li>
          Some U.S. state laws treat personalized advertising as &quot;selling&quot; or &quot;sharing&quot; personal
          data. The opt-out links above are available to everyone, and you can also email us to exercise your rights.
        </li>
      </ul>
      <p>
        Google explains how it uses this data on its page{' '}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          How Google uses information from sites or apps that use our services
        </a>
        .
      </p>

      <h2>5. Affiliate links and third-party websites</h2>
      <p>
        Some links on this site may be affiliate links. When you click one, you leave AIWorkSimple and the merchant or
        affiliate network (for example, the vendor&apos;s own site or a network such as ClickBank) may set its own
        cookies to attribute a purchase to us. Those sites have their own privacy policies, which we do not control.
        Read more in our <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
      </p>

      <h2>6. Service providers</h2>
      <p>
        We share data only with providers that help us run the site, such as Netlify (hosting) and our email
        provider. They process data on our behalf and only for the purposes described here. Some of them
        may store data outside your country; where required, we rely on appropriate safeguards such as standard
        contractual clauses.
      </p>

      <h2>7. How long we keep data</h2>
      <ul>
        <li>Emails you send us: as long as needed to deal with your message, and then for a limited archive period.</li>
        <li>Server logs: for a short period set by our hosting provider, usually days or weeks.</li>
      </ul>

      <h2>8. Your rights</h2>
      <p>
        Depending on where you live (for example, under the EU/UK GDPR, Brazil&apos;s LGPD or California&apos;s
        CCPA/CPRA), you may have the right to access, correct, delete or port your personal data, to object to or
        restrict certain processing, and to withdraw consent. To exercise any of these rights, email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. You also have the right to complain to your local data
        protection authority.
      </p>

      <h2>9. Children</h2>
      <p>
        AIWorkSimple is intended for adults. We do not knowingly collect personal data from children under 16. If you
        believe a child has given us personal data, contact us and we will delete it.
      </p>

      <h2>10. Security</h2>
      <p>
        We use HTTPS across the site and limit access to personal data to the providers and people who need it. No
        method of transmission or storage is completely secure, but we take reasonable measures to protect your data.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &quot;Last updated&quot; date at the top shows when it last
        changed. Significant changes will be highlighted on this page.
      </p>
    </LegalPage>
  );
}
