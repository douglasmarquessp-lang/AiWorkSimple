import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Use',
  description: 'The terms that apply when you use AIWorkSimple.com, its guides, newsletter and links to third-party tools.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      intro="By using AIWorkSimple.com you agree to these terms. Please read them carefully."
      lastUpdated={LEGAL_LAST_UPDATED}
    >
      <h2>1. About these terms</h2>
      <p>
        These terms govern your use of AIWorkSimple.com (the &quot;site&quot;), including its articles, resource
        guides and newsletter. If you do not agree with them, please do not use the site.
      </p>

      <h2>2. Information only, not professional advice</h2>
      <p>
        Everything on the site is published for general information and education. It is not legal, financial, tax,
        security or other professional advice. AI tools change quickly: features, prices, plans and policies may
        differ from what we describe. Always check the vendor&apos;s official website before making a decision, and
        consult a qualified professional where appropriate.
      </p>
      <p>
        We do not promise any particular result from using a tool or following a guide. Examples of time saved or
        output produced are illustrative and will vary from person to person.
      </p>

      <h2>3. Third-party tools and links</h2>
      <p>
        The site links to third-party websites and products. We do not own or control them and are not responsible
        for their content, availability, pricing, data practices or the outcome of any purchase. Your relationship
        with any vendor is governed by that vendor&apos;s own terms. Some links are affiliate links; see our{' '}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
      </p>

      <h2>4. Intellectual property</h2>
      <p>
        Unless stated otherwise, the text, design and graphics on the site belong to AIWorkSimple. You may share links
        to our pages and quote short excerpts with attribution and a link back. You may not republish whole articles,
        scrape the site in bulk or use our content to train or build a competing product without written permission.
        Product names and logos belong to their respective owners and are used only to identify those products.
      </p>

      <h2>5. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the site in any way that breaks the law or infringes anyone&apos;s rights;</li>
        <li>attempt to gain unauthorised access to the site, its servers or related systems;</li>
        <li>submit forms with someone else&apos;s email address or automated, abusive traffic.</li>
      </ul>

      <h2>6. Newsletter</h2>
      <p>
        If you subscribe to our newsletter, you agree to receive emails from us. You can unsubscribe at any time using
        the link in any email. How we handle your email address is described in our{' '}
        <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>7. Disclaimer of warranties</h2>
      <p>
        The site is provided &quot;as is&quot; and &quot;as available&quot;. To the fullest extent permitted by law,
        we make no warranties, express or implied, about the accuracy, completeness or availability of the site or its
        content.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, AIWorkSimple will not be liable for any indirect, incidental or
        consequential loss arising from your use of the site or of any third-party product mentioned on it. Nothing
        in these terms limits rights you have as a consumer that cannot be limited by law.
      </p>

      <h2>9. Changes</h2>
      <p>
        We may update these terms from time to time. The &quot;Last updated&quot; date shows the latest version.
        Continued use of the site after a change means you accept the updated terms.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
