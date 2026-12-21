import { describe, expect, it } from 'vitest';
import { LOCAL_ARTICLES } from '@/content/articles';
import { countWords, publishedLocalArticles, readingTime } from '@/lib/local-articles';

describe('local articles', () => {
  it('every article has 800+ words and the required metadata', () => {
    for (const a of LOCAL_ARTICLES) {
      expect(countWords(a.body), a.slug).toBeGreaterThanOrEqual(800);
      expect(a.description.length, a.slug).toBeGreaterThan(50);
      expect(a.description.length, a.slug).toBeLessThanOrEqual(170);
      expect(a.slug).toMatch(/^[a-z0-9-]+$/);
      expect(a.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('slugs are unique', () => {
    const slugs = LOCAL_ARTICLES.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('hides future-dated articles and sorts newest first', () => {
    const base = { title: 't', description: 'd', category: 'c', tags: [], author: 'a', body: 'x' };
    const list = publishedLocalArticles(
      [
        { ...base, slug: 'old', publishedAt: '2026-01-01' },
        { ...base, slug: 'new', publishedAt: '2026-06-01' },
        { ...base, slug: 'future', publishedAt: '2027-01-01' },
      ],
      new Date('2026-07-01T00:00:00Z'),
    );
    expect(list.map((a) => a.slug)).toEqual(['new', 'old']);
  });

  it('reading time is at least one minute', () => {
    expect(readingTime('short')).toBe(1);
  });
});
