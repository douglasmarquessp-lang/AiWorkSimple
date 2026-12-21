import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check, X } from 'lucide-react';
import { AffiliateNotice } from '@/components/affiliate-notice';
import { HoplinkAnchor, HoplinkButton } from '@/components/hoplink-button';
import { LocalArticleBody } from '@/components/local-article-body';
import { isValidHoplink } from '@/lib/hoplink';
import { getPressel, visiblePressels, type Pressel } from '@/lib/pressels';
import { pageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return visiblePressels().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pressel = getPressel(slug);
  if (!pressel) return { robots: { index: false, follow: false } };
  return pageMetadata({
    title: pressel.headline,
    description: pressel.description,
    path: `/recomenda/${pressel.slug}`,
    image: pressel.image?.src,
    noindex: true,
  });
}

function Cta({ pressel, className }: { pressel: Pressel; className?: string }) {
  return (
    <Suspense fallback={<HoplinkAnchor href={pressel.hoplink} label={pressel.ctaLabel} className={className} />}>
      <HoplinkButton hoplink={pressel.hoplink} label={pressel.ctaLabel} className={className} />
    </Suspense>
  );
}

export default async function RecomendaPage({ params }: Props) {
  const { slug } = await params;
  const pressel = getPressel(slug);
  if (!pressel || !isValidHoplink(pressel.hoplink)) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <AffiliateNotice />

      <header className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Recommendation</p>
        <h1 className="mt-3 text-pretty text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
          {pressel.headline}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{pressel.subheadline}</p>
      </header>

      {pressel.image ? (
        <div className="mt-8 overflow-hidden rounded-2xl border border-border">
          <img src={pressel.image.src} alt={pressel.image.alt} className="h-auto w-full" fetchPriority="high" />
        </div>
      ) : null}

      <ul className="mt-8 space-y-3 rounded-2xl border border-border bg-card p-6">
        {pressel.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-base leading-relaxed text-foreground">
            <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-8 text-center">
        <Cta pressel={pressel} className="w-full sm:w-auto" />
      </div>

      <div className="mt-10">
        <LocalArticleBody markdown={pressel.body} />
      </div>

      {pressel.notFor && pressel.notFor.length > 0 ? (
        <section className="mt-10 rounded-2xl border border-border bg-muted/40 p-6" aria-labelledby="not-for">
          <h2 id="not-for" className="text-lg font-semibold text-foreground">
            Probably not for you if…
          </h2>
          <ul className="mt-3 space-y-2">
            {pressel.notFor.map((n) => (
              <li key={n} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <X className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-10 rounded-2xl border border-primary/20 bg-accent/60 p-6 text-center">
        <p className="text-base font-medium text-foreground">Ready to take a closer look at {pressel.productName}?</p>
        <div className="mt-4">
          <Cta pressel={pressel} className="w-full sm:w-auto" />
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          You will be taken to the vendor&apos;s official website. We may earn a commission if you buy.
          {pressel.disclaimer ? ` ${pressel.disclaimer}` : ''}
        </p>
      </div>
    </article>
  );
}
