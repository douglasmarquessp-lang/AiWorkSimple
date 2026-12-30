import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { absoluteUrl, formatDate, SITE_NAME } from '@/lib/site';
import { LocalArticleBody } from '@/components/local-article-body';
import { getLocalArticle, localArticles } from '@/lib/articles';
import { readingTime, countWords, type LocalArticle } from '@/lib/local-articles';
import { DEFAULT_OG_IMAGE, pageMetadata } from '@/lib/seo';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

/** Articles published in the panel appear without a new deploy. */
export const dynamicParams = true;
export const revalidate = 300;

export async function generateStaticParams() {
  return (await localArticles()).map((a) => ({ slug: a.slug }));
}

/** Social networks do not show SVG files, so those articles use the default image. */
function socialImage(article: LocalArticle): string | undefined {
  return article.image?.endsWith('.svg') ? undefined : article.image;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getLocalArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.metaTitle || article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
    type: 'article',
    image: socialImage(article),
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt ?? article.publishedAt,
  });
}

function LocalArticleView({ article }: { article: LocalArticle }) {
  const url = absoluteUrl(`/articles/${article.slug}`);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { '@type': 'Person', name: article.author, url: absoluteUrl('/about') },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/') },
    mainEntityOfPage: url,
    wordCount: countWords(article.body),
    image: absoluteUrl(socialImage(article) ?? DEFAULT_OG_IMAGE),
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header>
        <span className="w-fit rounded-full border border-primary/20 bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
          {article.category}
        </span>
        <h1 className="mt-4 text-pretty text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border pb-6 text-sm text-muted-foreground">
          <span>
            By{' '}
            <Link href="/about" className="font-medium text-foreground underline-offset-2 hover:underline">
              {article.author}
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          {article.updatedAt && article.updatedAt !== article.publishedAt ? (
            <span>
              (updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>)
            </span>
          ) : null}
          <span aria-hidden="true">·</span>
          <span>{readingTime(article.body)} min read</span>
        </div>
      </header>

      {article.image ? (
        <div className="mt-8 overflow-hidden rounded-2xl border border-border">
          <img src={article.image} alt={article.imageAlt ?? ''} className="h-auto w-full" />
        </div>
      ) : null}

      <div className="mt-8">
        <LocalArticleBody markdown={article.body} />
      </div>

      {article.tags.length > 0 ? (
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tags">
          {article.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-12 border-t border-border pt-8">
        <Link
          href="/articles"
          className="inline-flex h-11 items-center rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          ← All articles
        </Link>
      </div>
    </article>
  );
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getLocalArticle(slug);
  if (!article) notFound();
  return <LocalArticleView article={article} />;
}
