import { LOCAL_ARTICLES } from '@/content/articles';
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
}

/** Published articles from content/articles, newest first. */
export function localArticles(): LocalArticle[] {
  return publishedLocalArticles(LOCAL_ARTICLES);
}

export function getLocalArticle(slug: string): LocalArticle | undefined {
  return localArticles().find((a) => a.slug === slug);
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
  };
}

export function getArticlePage(page: number, pageSize: number): { items: ArticleSummary[]; total: number } {
  const all = localArticles();
  const start = (page - 1) * pageSize;
  return { items: all.slice(start, start + pageSize).map(toSummary), total: all.length };
}

export function getLatestArticles(limit: number): ArticleSummary[] {
  return localArticles().slice(0, limit).map(toSummary);
}
