import { cache } from 'react';
import { LOCAL_ARTICLES } from '@/content/articles';
import { emptyRecord, mergeArticle, repoVersion, type ArticleRecord } from '@/lib/cms/merge';
import { cmsStore } from '@/lib/cms/store';
import type { LocalArticle } from '@/lib/local-articles';

const key = (slug: string) => `article/${slug}`;
const historyKey = (slug: string) => `history/${slug}`;
const MAX_HISTORY = 10;

function repoArticle(slug: string) {
  return LOCAL_ARTICLES.find((a) => a.slug === slug);
}

export async function getRecord(slug: string): Promise<ArticleRecord | null> {
  const store = await cmsStore();
  const saved = await store.get<ArticleRecord>(key(slug));
  const repo = repoArticle(slug);
  return saved || repo ? mergeArticle(repo, saved) : null;
}

export async function listRecords(): Promise<ArticleRecord[]> {
  const store = await cmsStore();
  const keys = await store.list('article/');
  const saved = (await Promise.all(keys.map((k) => store.get<ArticleRecord>(k)))).filter((r): r is ArticleRecord => r !== null);
  const bySlug = new Map(saved.map((r) => [r.slug, r]));
  const slugs = new Set([...LOCAL_ARTICLES.map((a) => a.slug), ...bySlug.keys()]);
  return [...slugs].map((slug) => mergeArticle(repoArticle(slug), bySlug.get(slug) ?? null));
}

export async function saveRecord(record: ArticleRecord): Promise<void> {
  await (await cmsStore()).set(key(record.slug), record);
}

function seen(slug: string, current: string | null): string | null {
  const repo = repoArticle(slug);
  return repo ? repoVersion(repo) : current;
}

export async function saveDraft(slug: string, draft: LocalArticle): Promise<ArticleRecord> {
  const record = (await getRecord(slug)) ?? emptyRecord(slug);
  const next = { ...record, draft, draftReviewedAt: null };
  await saveRecord(next);
  return next;
}

export async function publishDraft(record: ArticleRecord, now: Date): Promise<ArticleRecord> {
  if (!record.draft) throw new Error('nothing to publish');
  const store = await cmsStore();
  const today = now.toISOString().slice(0, 10);
  if (record.live) {
    const past = (await store.get<LocalArticle[]>(historyKey(record.slug))) ?? [];
    await store.set(historyKey(record.slug), [record.live, ...past].slice(0, MAX_HISTORY));
  }
  const live: LocalArticle = {
    ...record.draft,
    status: undefined,
    publishedAt: record.live?.publishedAt ?? today,
    updatedAt: record.live ? today : undefined,
  };
  const next: ArticleRecord = {
    slug: record.slug,
    draft: null,
    draftReviewedAt: null,
    live,
    liveReviewedAt: now.toISOString(),
    seenRepoVersion: seen(record.slug, record.seenRepoVersion),
  };
  await saveRecord(next);
  return next;
}

/** Puts the previous live version back and keeps the replaced one as a draft. */
export async function restorePrevious(record: ArticleRecord): Promise<ArticleRecord | null> {
  const store = await cmsStore();
  const [previous, ...rest] = (await store.get<LocalArticle[]>(historyKey(record.slug))) ?? [];
  if (!previous) return null;
  await store.set(historyKey(record.slug), rest);
  const next: ArticleRecord = {
    ...record,
    draft: record.draft ?? record.live,
    draftReviewedAt: null,
    live: previous,
    seenRepoVersion: seen(record.slug, record.seenRepoVersion),
  };
  await saveRecord(next);
  return next;
}

export async function hasHistory(slug: string): Promise<boolean> {
  return ((await (await cmsStore()).get<LocalArticle[]>(historyKey(slug))) ?? []).length > 0;
}

export async function discardDraft(record: ArticleRecord): Promise<void> {
  const store = await cmsStore();
  if (!record.live && !repoArticle(record.slug)) {
    await store.remove(key(record.slug));
    return;
  }
  await saveRecord({
    ...record,
    draft: null,
    draftReviewedAt: null,
    seenRepoVersion: seen(record.slug, record.seenRepoVersion),
  });
}

/**
 * Articles visible on the site. If the storage is not reachable during the build,
 * the repository copy is used; at run time a storage error is thrown on purpose so
 * the last good page keeps being served.
 */
export const liveArticles = cache(async (): Promise<LocalArticle[]> => {
  const fromRepo = () => LOCAL_ARTICLES.filter((a) => a.status !== 'draft');
  if (process.env.VERCEL) return fromRepo();
  try {
    return (await listRecords()).flatMap((r) => (r.live ? [r.live] : []));
  } catch (error) {
    if (process.env.NEXT_PHASE === 'phase-production-build') return fromRepo();
    throw error;
  }
});

const GUIDES_KEY = 'guides-reviewed';

export async function guideReviews(): Promise<Record<string, string>> {
  return (await (await cmsStore()).get<Record<string, string>>(GUIDES_KEY)) ?? {};
}

export async function setGuideReviewed(slug: string, at: string): Promise<void> {
  await (await cmsStore()).set(GUIDES_KEY, { ...(await guideReviews()), [slug]: at });
}
