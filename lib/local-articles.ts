/**
 * Articles stored in the repository (content/articles/*.ts). They power
 * /articles, /articles/[slug], the home page "latest articles" and the sitemap.
 *
 * To add an article: create content/articles/<slug>.ts exporting a
 * LocalArticle, then register it in content/articles/index.ts.
 */

export interface LocalArticle {
  slug: string;
  title: string;
  /** Optional SEO title; defaults to `title`. */
  metaTitle?: string;
  /** Meta description and card excerpt (aim for 140–160 characters). */
  description: string;
  category: string;
  tags: string[];
  author: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt?: string;
  /** Optional absolute or root-relative image URL for cards and Open Graph. */
  image?: string;
  /** Text alternative for `image`. */
  imageAlt?: string;
  /** Main search phrase, used by the panel's SEO score. */
  keyword?: string;
  /** Repository drafts only show in the panel until the owner publishes them. */
  status?: 'draft';
  /** Article body in GitHub-flavored Markdown. */
  body: string;
}

const WORDS_PER_MINUTE = 230;

export function countWords(markdown: string): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|\-]/g, ' ');
  return text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

export function readingTime(markdown: string): number {
  return Math.max(1, Math.round(countWords(markdown) / WORDS_PER_MINUTE));
}

/** Newest first; articles dated in the future are hidden until that date. */
export function publishedLocalArticles(all: LocalArticle[], now: Date = new Date()): LocalArticle[] {
  return all
    .filter((a) => new Date(`${a.publishedAt}T00:00:00Z`).getTime() <= now.getTime())
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
