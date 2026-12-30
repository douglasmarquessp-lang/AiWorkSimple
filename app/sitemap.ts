import type { MetadataRoute } from 'next';
import { localArticles } from '@/lib/articles';
import { RESOURCE_CATEGORIES } from '@/lib/resources';
import { LEGAL_LAST_UPDATED, SITE_URL } from '@/lib/site';

export const revalidate = 300;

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

  for (const a of await localArticles()) {
    entries.push({
      url: `${SITE_URL}/articles/${a.slug}`,
      lastModified: new Date(a.updatedAt ?? a.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  return entries;
}
