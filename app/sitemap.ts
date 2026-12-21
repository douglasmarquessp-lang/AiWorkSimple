import type { MetadataRoute } from 'next';
import { localArticles } from '@/lib/articles';
import { getNexoraArticles, NexoraApiError } from '@/lib/nexora';
import { RESOURCE_CATEGORIES } from '@/lib/resources';
import { LEGAL_LAST_UPDATED, SITE_URL } from '@/lib/site';

const PAGE_SIZE = 50;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const legalDate = new Date(LEGAL_LAST_UPDATED);

  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/articles`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${SITE_URL}/resources`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...RESOURCE_CATEGORIES.map((c) => ({
      url: `${SITE_URL}/resources/${c.slug}`,
      lastModified: new Date(c.lastReviewed),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...['/about', '/contact', '/privacy', '/terms', '/affiliate-disclosure'].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: legalDate,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];

  const seen = new Set<string>();
  for (const a of localArticles()) {
    seen.add(a.slug);
    entries.push({
      url: `${SITE_URL}/articles/${a.slug}`,
      lastModified: new Date(a.updatedAt ?? a.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  try {
    let offset = 0;
    for (;;) {
      const { articles, total } = await getNexoraArticles({ limit: PAGE_SIZE, offset });

      for (const article of articles) {
        if (seen.has(article.slug)) continue;
        entries.push({
          url: article.canonical_url || `${SITE_URL}/articles/${article.slug}`,
          ...(article.published_at ? { lastModified: new Date(article.published_at) } : {}),
        });
      }

      if (articles.length === 0) break;
      if (offset + articles.length >= total) break;
      offset += PAGE_SIZE;
    }
  } catch (error) {
    if (error instanceof NexoraApiError) {
      console.error('sitemap: failed to fetch articles from Nexora:', error.message);
    }
  }

  return entries;
}
