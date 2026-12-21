import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RESOURCE_CATEGORIES } from '@/lib/resources';
import { ResourceIcon } from '@/components/resource-icon';

export function ResourceCategoryGrid({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {RESOURCE_CATEGORIES.map((category) => (
        <Link
          key={category.slug}
          href={`/resources/${category.slug}`}
          className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <ResourceIcon slug={category.slug} className="size-6" />
          </span>
          <Heading className="mt-5 text-lg font-semibold text-foreground">{category.title}</Heading>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{category.cardDescription}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
            Compare {category.tools.length} tools <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      ))}
    </div>
  );
}
