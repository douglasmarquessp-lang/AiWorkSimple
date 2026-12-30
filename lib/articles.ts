import { liveArticles } from '@/lib/cms/articles';
import { type LocalArticle, publishedLocalArticles, readingTime } from '@/lib/local-articles';

/** Shape used by article cards and listings. */
export interface ArticleSummary {
  key: string;
  slug: string;
  title: string;
  excerpt?: string;
  category?: string;
  publishedAt?: string;
  readingTime: number;
  image?: string;
  imageAlt?: string;
}

/** Published articles (repository plus the panel), newest first. */
export async function localArticles(): Promise<LocalArticle[]> {
  return publishedLocalArticles(await liveArticles());
}

export async function getLocalArticle(slug: string): Promise<LocalArticle | undefined> {
  return (await localArticles()).find((a) => a.slug === slug);
}

export function toSummary(a: LocalArticle): ArticleSummary {
  return {
    key: a.slug,
    slug: a.slug,
    title: a.title,
    excerpt: a.description,
    category: a.category,
    publishedAt: a.publishedAt,
    readingTime: readingTime(a.body),
    image: a.image,
    imageAlt: a.imageAlt,
  };
}

export async function getArticlePage(
  page: number,
  pageSize: number,
): Promise<{ items: ArticleSummary[]; total: number }> {
  const all = await localArticles();
  const start = (page - 1) * pageSize;
  return { items: all.slice(start, start + pageSize).map(toSummary), total: all.length };
}

export async function getLatestArticles(limit: number): Promise<ArticleSummary[]> {
  return (await localArticles()).slice(0, limit).map(toSummary);
}
