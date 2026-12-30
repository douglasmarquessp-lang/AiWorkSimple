import { describe, expect, it } from 'vitest';
import { LOCAL_ARTICLES } from '@/content/articles';
import { PT_ARTICLES } from '@/content/pt/articles';
import { PT_GUIDES } from '@/content/pt/guides';
import { makeSlug, mergeArticle } from '@/lib/cms/merge';
import { READY_SCORE, scoreArticle } from '@/lib/cms/seo-score';
import { imageExtension } from '@/lib/cms/validate';
import { RESOURCE_CATEGORIES } from '@/lib/resources';

const base = LOCAL_ARTICLES[0];
const failed = (a: typeof base) => scoreArticle(a).checks.filter((c) => !c.ok).map((c) => c.id);

describe('SEO score', () => {
  it('adds up to 100', () => {
    expect(scoreArticle(base).checks.reduce((n, c) => n + c.points, 0)).toBe(100);
  });
  it('published articles are ready', () => {
    for (const a of LOCAL_ARTICLES) expect(scoreArticle(a).score, `${a.slug}: ${failed(a)}`).toBeGreaterThanOrEqual(READY_SCORE);
  });
  it('spots what is missing', () => {
    const bad = failed({ ...base, title: 'Hi', metaTitle: undefined, image: undefined, body: 'We organise it for $5.' });
    for (const id of ['title', 'words', 'external', 'image', 'price-date', 'spelling']) expect(bad).toContain(id);
  });
  it('does not flag American words', () => {
    expect(failed({ ...base, body: `${base.body} advertising optimist promising specialist exercise` })).not.toContain('spelling');
  });
});

describe('panel data', () => {
  it('has a Portuguese version of every article and guide', () => {
    for (const a of LOCAL_ARTICLES) expect(PT_ARTICLES[a.slug]?.source).toBe(a.body);
    for (const c of RESOURCE_CATEGORIES) expect(PT_GUIDES[c.slug]).toBeDefined();
  });
  it('keeps repository drafts off the site', () => {
    const merged = mergeArticle({ ...base, status: 'draft' }, null);
    expect(merged.live).toBeNull();
    expect(merged.draft?.slug).toBe(base.slug);
  });
  it('offers a newer repository version as a draft and keeps the live one', () => {
    const saved = { ...mergeArticle(base, null), seenRepoVersion: '2026-12-30' };
    const merged = mergeArticle({ ...base, updatedAt: '2027-02-01', title: 'New' }, saved);
    expect(merged.live?.title).toBe(base.title);
    expect(merged.draft?.title).toBe('New');
  });
  it('does not bring a discarded version back', () => {
    const merged = mergeArticle(base, { ...mergeArticle(base, null), seenRepoVersion: '2026-12-30' });
    expect(merged.draft).toBeNull();
  });
  it('creates unique slugs', () => {
    expect(makeSlug('Olá, World!', [])).toBe('ola-world');
    expect(makeSlug('Olá, World!', ['ola-world'])).toBe('ola-world-2');
  });
  it('accepts only real images', () => {
    expect(imageExtension(new Uint8Array([0xff, 0xd8, 0xff, 0]), 'image/jpeg')).toBe('jpg');
    expect(imageExtension(new TextEncoder().encode('<svg onload=1>'), 'image/png')).toBeNull();
  });
});
