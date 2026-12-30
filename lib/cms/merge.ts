import type { LocalArticle } from '@/lib/local-articles';

/** What the panel stores for one article. Articles in the repository are the starting point. */
export interface ArticleRecord {
  slug: string;
  draft: LocalArticle | null;
  /** Set when Douglas confirms he read the current draft; any edit clears it. */
  draftReviewedAt: string | null;
  live: LocalArticle | null;
  liveReviewedAt: string | null;
  /** Repository version the owner chose to discard or already published over. */
  seenRepoVersion: string | null;
}

export function repoVersion(a: LocalArticle): string {
  return a.updatedAt ?? a.publishedAt;
}

export function emptyRecord(slug: string): ArticleRecord {
  return { slug, draft: null, draftReviewedAt: null, live: null, liveReviewedAt: null, seenRepoVersion: null };
}

/**
 * Combines the repository copy with what was saved in the panel. The panel wins
 * for what is live; a newer repository version shows up as a suggested draft.
 */
export function mergeArticle(repo: LocalArticle | undefined, saved: ArticleRecord | null): ArticleRecord {
  const slug = saved?.slug ?? repo!.slug;
  const record = { ...emptyRecord(slug), ...saved };
  if (!repo) return record;

  const isNew = record.seenRepoVersion === null || repoVersion(repo) > record.seenRepoVersion;
  if (record.live) {
    if (!record.draft && isNew && repoVersion(repo) > repoVersion(record.live)) record.draft = repo;
    return record;
  }
  if (repo.status === 'draft') {
    if (!record.draft && isNew) record.draft = repo;
    return record;
  }
  record.live = repo;
  return record;
}

/** Turns a title into a URL slug, avoiding ones already in use. */
export function makeSlug(title: string, taken: Iterable<string>): string {
  const used = new Set(taken);
  const base =
    title
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 70)
      .replace(/-+$/, '') || 'article';
  let slug = base;
  for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
  return slug;
}
