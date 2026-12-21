import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { NexoraArticle } from '@/lib/nexora';
import { getNexoraArticleBySlug, NexoraApiError } from '@/lib/nexora';
import { absoluteUrl, formatDate, SITE_NAME, SITE_URL } from '@/lib/site';
import { ArticleContent } from '@/components/article-content';
import { ArticleErrorState } from '@/components/article-error-state';
import { LocalArticleBody } from '@/components/local-article-body';
import { getLocalArticle, localArticles } from '@/lib/articles';
import { readingTime, countWords, type LocalArticle } from '@/lib/local-articles';
import { pageMetadata } from '@/lib/seo';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

const VALID_OG_TYPES = [
  'article',
  'website',
  'book',
  'profile',
  'music.song',
  'music.album',
  'music.playlist',
  'music.radio_station',
  'video.movie',
  'video.episode',
  'video.tv_show',
  'video.other',
] as const;

type OgType = (typeof VALID_OG_TYPES)[number];

function toOgType(value: string | undefined): OgType {
  for (const type of VALID_OG_TYPES) {
    if (type === value) {
      return type;
    }
  }
  return 'article';
}

const VALID_TWITTER_CARDS = ['summary', 'summary_large_image', 'player', 'app'] as const;

type TwitterCard = (typeof VALID_TWITTER_CARDS)[number];

function toTwitterCard(value: string | undefined): TwitterCard {
  for (const card of VALID_TWITTER_CARDS) {
    if (card === value) {
      return card;
    }
  }
  return 'summary_large_image';
}

/** Local articles are prerendered; CMS slugs are still rendered on demand. */
export function generateStaticParams() {
  return localArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;

  const local = getLocalArticle(slug);
  if (local) {
    return pageMetadata({
      title: local.metaTitle || local.title,
      description: local.description,
      path: `/articles/${local.slug}`,
      type: 'article',
      image: local.image,
      publishedTime: local.publishedAt,
      modifiedTime: local.updatedAt ?? local.publishedAt,
    });
  }

  let article: NexoraArticle | null = null;
  try {
    article = await getNexoraArticleBySlug(slug);
  } catch {
    return {};
  }
  if (!article) return {};

  const canonical = article.canonical_url || `${SITE_URL}/articles/${article.slug}`;
  const title = article.meta_title || article.title;
  const description = article.meta_description || article.excerpt || '';
  const image = article.og_image || article.featured_image_url;

  const languages: Record<string, string> = {};
  for (const h of article.seo?.hreflang ?? []) {
    if (h.lang && h.url) languages[h.lang] = h.url;
  }

  return {
    title,
    description,
    alternates: {
      canonical,
      ...(Object.keys(languages).length > 0 ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: toOgType(article.seo?.og_type),
      images: [{ url: image || '/og.png' }],
    },
    twitter: {
      card: toTwitterCard(article.seo?.twitter_card),
      title,
      description,
      images: [image || '/og.png'],
    },
  };
}

function jsonLdString(value: string): string {
  if (typeof value === 'string') return value;
  return JSON.stringify(value);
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
    author: { '@type': 'Organization', name: article.author },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/') },
    mainEntityOfPage: url,
    wordCount: countWords(article.body),
    ...(article.image ? { image: absoluteUrl(article.image) } : {}),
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
          <span>{article.author}</span>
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
          <img src={article.image} alt="" className="h-auto w-full" />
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

  const local = getLocalArticle(slug);
  if (local) {
    return <LocalArticleView article={local} />;
  }

  const result = await getNexoraArticleBySlug(slug).then(
    (article) => ({ ok: true as const, article }),
    (error: unknown) => ({ ok: false as const, error }),
  );

  if (!result.ok) {
    const message =
      result.error instanceof NexoraApiError
        ? result.error.message
        : 'Something went wrong while loading this article.';
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <ArticleErrorState message={message} />
      </div>
    );
  }

  const article = result.article;

  if (!article) {
    notFound();
  }

  const category = article.categories?.[0];
  const schemaBlocks = [...(article.seo?.schema_json_ld ?? []), ...(article.seo?.site_schema_json_ld ?? [])];

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      {schemaBlocks.map((block, index) => (
        <script
          key={`ld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(block) }}
        />
      ))}

      <header>
        {category ? (
          <span className="w-fit rounded-full border border-primary/20 bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            {category}
          </span>
        ) : null}

        <h1 className="mt-4 text-pretty text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
          {article.title}
        </h1>

        {article.excerpt ? (
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.excerpt}</p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border pb-6 text-sm text-muted-foreground">
          {article.published_at ? (
            <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
          ) : null}
          {article.reading_time > 0 ? <span>{article.reading_time} min read</span> : null}
          {article.word_count > 0 ? <span>{article.word_count.toLocaleString('en-US')} words</span> : null}
        </div>
      </header>

      {article.featured_image_url ? (
        <div className="mt-8 overflow-hidden rounded-2xl border border-border">
          <img
            src={article.featured_image_url}
            alt={article.title}
            className="h-auto w-full"
          />
        </div>
      ) : null}

      <div className="mt-8">
        <ArticleContent content={article.content ?? ''} />
      </div>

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
