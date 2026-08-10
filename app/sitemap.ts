import type { MetadataRoute } from 'next';
import { getNexoraArticles, NexoraApiError } from '@/lib/nexora';
import { SITE_URL } from '@/lib/site';

const PAGE_SIZE = 50;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: new Date() },
    { url: `${SITE_URL}/articles`, lastModified: new Date() },
  ];

  try {
    let offset = 0;
    for (;;) {
      const { articles, total } = await getNexoraArticles({ limit: PAGE_SIZE, offset });

      for (const article of articles) {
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
