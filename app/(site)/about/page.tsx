import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { pageMetadata } from '@/lib/seo';
import { SITE_OWNER } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'AIWorkSimple is an independent publication that explains AI tools and workflows in plain language, so you can decide what is actually worth your time.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <LegalPage
      eyebrow="About us"
      title="Practical AI, without the hype"
      intro="AIWorkSimple is an independent publication that explains AI tools and workflows in plain language, so you can decide what is actually worth your time."
    >
      <h2>Why this site exists</h2>
      <p>
        New AI tools launch every week, and most of the coverage around them is either breathless marketing or
        dense technical detail. Busy professionals, freelancers and small teams need something in between: a clear
        explanation of what a tool does, who it is for, what it costs to get started and where it falls short.
      </p>
      <p>That is what we try to publish. Our goal is to help you work a little smarter, not to sell you a miracle.</p>

      <h2>Who runs this site</h2>
      <p>
        AIWorkSimple is an independent website run by <strong>{SITE_OWNER}</strong>, who is responsible for everything
        published here.
      </p>

      <h2>What we publish</h2>
      <ul>
        <li>
          <strong>Resource guides</strong> that compare tools in a category, such as{' '}
          <Link href="/resources/ai-writing">AI writing</Link> or <Link href="/resources/ai-automation">automation</Link>.
        </li>
        <li>
          <strong>Articles and how-to guides</strong> on building realistic AI workflows. Browse them on the{' '}
          <Link href="/articles">articles page</Link>.
        </li>
      </ul>

      <h2>How our content is made</h2>
      <p>
        We use AI tools to help research, draft and edit what we publish. {SITE_OWNER} reviews every guide and article
        before it goes live and is responsible for the final version.
      </p>
      <p>
        Our comparisons are based mainly on public information, such as each vendor&apos;s product, pricing and help
        pages. When we describe results from our own testing, we say so on the page.
      </p>

      <h2>How we evaluate tools</h2>
      <p>When we compare tools we look at the same handful of questions every time:</p>
      <ol>
        <li>What job does it do, and how well does it fit into a normal working day?</li>
        <li>How easy is it to get started, and is there a free plan or trial?</li>
        <li>How is it priced, and does the price scale sensibly as you grow?</li>
        <li>What happens to your data, and does the vendor explain it clearly?</li>
        <li>What are the honest limitations?</li>
      </ol>
      <p>
        Features and prices change quickly, so every guide shows the date it was last reviewed. Always confirm
        current details on the vendor&apos;s own website before you buy.
      </p>

      <h2>How we make money</h2>
      <p>
        AIWorkSimple is free to read. Some links on the site may be affiliate links, which means we may earn a
        commission if you buy through them, at no extra cost to you. Commissions never decide whether a tool is
        included or how it is described. Read the full <Link href="/affiliate-disclosure">affiliate disclosure</Link>{' '}
        for details. We also plan to show ads. Advertisers will have no say in what we write.
      </p>

      <h2>Get in touch</h2>
      <p>
        Spotted an error, or want to suggest a tool? We would love to hear from you on the{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
