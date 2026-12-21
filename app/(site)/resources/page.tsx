import type { Metadata } from 'next';
import { ResourceCategoryGrid } from '@/components/resource-category-grid';
import { AffiliateNotice } from '@/components/affiliate-notice';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'AI Tool Resources & Comparisons',
  description:
    'Side-by-side comparisons of AI tools for writing, productivity, automation, marketing, research and design, with honest pros, cons and free-plan details.',
  path: '/resources',
});

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Resources</p>
        <h1 className="mt-3 text-pretty text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          AI tool guides &amp; comparisons
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Pick a category to see how the leading tools compare: what each one is best for, whether there is a free
          plan, and the trade-offs to know before you sign up.
        </p>
      </header>

      <AffiliateNotice className="mx-auto mt-10 max-w-3xl" />

      <div className="mt-10">
        <ResourceCategoryGrid headingLevel="h2" />
      </div>
    </div>
  );
}
