import { LOCAL_ARTICLES } from '@/content/articles';
import { type LocalArticle, publishedLocalArticles, readingTime } from '@/lib/local-articles';
import { getNexoraArticleBySlug, getNexoraArticles, NexoraApiError, type NexoraArticle } from '@/lib/nexora';

/** Source-agnostic shape used by article cards and listings. */
export interface ArticleSummary {
  key: string;
  slug: string;
  title: string;
  excerpt?: string;
  category?: string;
  publishedAt?: string;
  readingTime: number;
  image?: string;
  source: 'local' | 'nexora';
}

export type ArticleLookup =
  | { source: 'local'; article: LocalArticle }
  | { source: 'nexora'; article: NexoraArticle }
  | null;

export function localArticles(): LocalArticle[] {
  return publishedLocalArticles(LOCAL_ARTICLES);
}

export function getLocalArticle(slug: string): LocalArticle | undefined {
  return localArticles().find((a) => a.slug === slug);
}

export function localToSummary(a: LocalArticle): ArticleSummary {
  return {
    key: `local:${a.slug}`,
    slug: a.slug,
    title: a.title,
    excerpt: a.description,
    category: a.category,
    publishedAt: a.publishedAt,
    readingTime: readingTime(a.body),
    image: a.image,
    source: 'local',
  };
}

export function nexoraToSummary(a: NexoraArticle): ArticleSummary {
  return {
    key: `nexora:${a.id}`,
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    category: a.categories?.[0],
    publishedAt: a.published_at,
    readingTime: a.reading_time,
    image: a.featured_image_url,
    source: 'nexora',
  };
}

function errorMessage(error: unknown): string {
  return error instanceof NexoraApiError
    ? error.message
    : 'Something went wrong while fetching articles from the content service.';
}

/**
 * One page of the combined listing: local editorial articles first (newest
 * first), followed by CMS articles. If the CMS is unavailable, local articles
 * are still returned together with `cmsError`.
 */
export async function getArticlePage(
  page: number,
  pageSize: number,
): Promise<{ items: ArticleSummary[]; total: number; cmsError?: string }> {
  const locals = localArticles();
  const localSlugs = new Set(locals.map((a) => a.slug));
  const start = (page - 1) * pageSize;
  const localSlice = locals.slice(start, start + pageSize).map(localToSummary);
  const remaining = pageSize - localSlice.length;
  const cmsOffset = Math.max(0, start - locals.length);

  try {
    // When the page is already full of local articles, still ask for one item
    // so the CMS total is known for pagination.
    const { articles, total } = await getNexoraArticles({ limit: Math.max(remaining, 1), offset: cmsOffset });
    const cmsItems =
      remaining > 0
        ? articles.filter((a) => !localSlugs.has(a.slug)).slice(0, remaining).map(nexoraToSummary)
        : [];
    return { items: [...localSlice, ...cmsItems], total: locals.length + total };
  } catch (error) {
    return { items: localSlice, total: locals.length, cmsError: errorMessage(error) };
  }
}

export async function getLatestArticles(limit: number): Promise<ArticleSummary[]> {
  const { items } = await getArticlePage(1, limit);
  return items;
}

/** Local articles take precedence; CMS errors other than 404 are re-thrown. */
export async function getArticle(slug: string): Promise<ArticleLookup> {
  const local = getLocalArticle(slug);
  if (local) return { source: 'local', article: local };
  const remote = await getNexoraArticleBySlug(slug);
  return remote ? { source: 'nexora', article: remote } : null;
}
