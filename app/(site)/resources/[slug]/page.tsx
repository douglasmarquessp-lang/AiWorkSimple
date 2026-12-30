import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Check, Minus } from 'lucide-react';
import { AffiliateNotice } from '@/components/affiliate-notice';
import { ResourceIcon } from '@/components/resource-icon';
import { RESOURCE_CATEGORIES, getResourceCategory, toolLink } from '@/lib/resources';
import { pageMetadata } from '@/lib/seo';
import { absoluteUrl, formatDate } from '@/lib/site';
import { toolAnchor } from '@/lib/tool-finder';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return RESOURCE_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getResourceCategory(slug);
  if (!category) return {};
  return pageMetadata({
    title: category.headline,
    description: category.description,
    path: `/resources/${category.slug}`,
    type: 'article',
    modifiedTime: category.lastReviewed,
  });
}

export default async function ResourceCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getResourceCategory(slug);
  if (!category) notFound();

  const others = RESOURCE_CATEGORIES.filter((c) => c.slug !== category.slug);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Resources', item: absoluteUrl('/resources') },
        { '@type': 'ListItem', position: 3, name: category.title, item: absoluteUrl(`/resources/${category.slug}`) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: category.headline,
      itemListElement: category.tools.map((tool, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: tool.name,
        url: tool.url,
      })),
    },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-foreground">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/resources" className="hover:text-foreground">Resources</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">{category.title}</li>
        </ol>
      </nav>

      <header className="mt-6">
        <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
          <ResourceIcon slug={category.slug} className="size-6" />
        </span>
        <h1 className="mt-5 text-pretty text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
          {category.headline}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last reviewed <time dateTime={category.lastReviewed}>{formatDate(category.lastReviewed)}</time> · Features
          and prices change often — confirm details on each vendor&apos;s site.
        </p>
      </header>

      <AffiliateNotice className="mt-6" />

      <div className="article-body mt-8">
        {category.intro.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
      </div>

      <section aria-labelledby="comparison" className="mt-10">
        <h2 id="comparison" className="text-2xl font-semibold tracking-tight text-foreground">
          Quick comparison
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-muted/60 text-foreground">
              <tr>
                <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Tool</th>
                <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Best for</th>
                <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Free plan</th>
              </tr>
            </thead>
            <tbody>
              {category.tools.map((tool) => (
                <tr key={tool.name} className="border-t border-border align-top">
                  <th scope="row" className="px-3 py-3 font-medium sm:px-4 text-foreground">
                    <a href={`#${toolAnchor(tool.name)}`} className="hover:text-primary">{tool.name}</a>
                  </th>
                  <td className="px-3 py-3 text-muted-foreground sm:px-4">{tool.bestFor}</td>
                  <td className="px-3 py-3 text-muted-foreground sm:px-4">{tool.freePlan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="reviews" className="mt-12">
        <h2 id="reviews" className="text-2xl font-semibold tracking-tight text-foreground">
          The tools, in detail
        </h2>
        <div className="mt-6 space-y-6">
          {category.tools.map((tool, index) => {
            const link = toolLink(tool);
            return (
              <section
                key={tool.name}
                id={toolAnchor(tool.name)}
                aria-labelledby={`${toolAnchor(tool.name)}-title`}
                className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {index + 1}. {tool.vendor}
                    </p>
                    <h3 id={`${toolAnchor(tool.name)}-title`} className="mt-1 text-xl font-semibold text-foreground">
                      {tool.name}
                    </h3>
                    <p className="mt-1 text-sm text-primary">Best for: {tool.bestFor}</p>
                  </div>
                  <a
                    href={link.href}
                    target="_blank"
                    rel={link.rel}
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Visit {tool.name}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab{link.isAffiliate ? ', affiliate link' : ''})</span>
                  </a>
                </div>

                <p className="mt-4 leading-relaxed text-foreground">{tool.summary}</p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Strengths</h4>
                    <ul className="mt-2 space-y-2">
                      {tool.pros.map((pro) => (
                        <li key={pro} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Limitations</h4>
                    <ul className="mt-2 space-y-2">
                      {tool.cons.map((con) => (
                        <li key={con} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                          <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="mt-6 rounded-xl bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Pricing:</span> {tool.pricing}
                  {tool.pricingSource ? (
                    <span className="mt-1 block">
                      Source:{' '}
                      <a
                        href={tool.pricingSource.url}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="font-medium text-primary underline underline-offset-2"
                      >
                        {tool.name} pricing page
                      </a>
                      {tool.pricingSource.checked ? `, checked ${formatDate(tool.pricingSource.checked)}` : null}
                    </span>
                  ) : null}
                </p>
              </section>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="how-to-choose" className="mt-12">
        <h2 id="how-to-choose" className="text-2xl font-semibold tracking-tight text-foreground">
          How to choose
        </h2>
        <ul className="article-body mt-2">
          {category.howToChoose.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="faq" className="mt-12">
        <h2 id="faq" className="text-2xl font-semibold tracking-tight text-foreground">
          Frequently asked questions
        </h2>
        <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
          {category.faqs.map((faq) => (
            <details key={faq.q} className="group px-5 py-4">
              <summary className="cursor-pointer list-none font-medium text-foreground marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {faq.q}
                  <span className="text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="more" className="mt-12 border-t border-border pt-10">
        <h2 id="more" className="text-lg font-semibold text-foreground">More AI tool guides</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/resources/${c.slug}`}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm text-foreground transition-colors hover:bg-muted"
              >
                <ResourceIcon slug={c.slug} className="size-4 text-primary" />
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
