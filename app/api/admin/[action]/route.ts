import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { PT_ARTICLES } from '@/content/pt/articles';
import { PT_GUIDES } from '@/content/pt/guides';
import {
  discardDraft, getRecord, guideReviews, hasHistory, listRecords, publishDraft, restorePrevious, saveDraft, saveRecord,
  setGuideReviewed,
} from '@/lib/cms/articles';
import { acceptInvite, currentAdmin, requestRecovery, resetPassword, signIn, signOut } from '@/lib/cms/auth';
import { isDemo } from '@/lib/cms/config';
import { makeSlug, type ArticleRecord } from '@/lib/cms/merge';
import { scoreArticle } from '@/lib/cms/seo-score';
import { cmsStore } from '@/lib/cms/store';
import { cleanDraft, imageExtension, MAX_IMAGE_BYTES } from '@/lib/cms/validate';
import type { LocalArticle } from '@/lib/local-articles';
import { RESOURCE_CATEGORIES } from '@/lib/resources';
import { SITE_OWNER } from '@/lib/site';

export const dynamic = 'force-dynamic';

type Ctx = { params: Promise<{ action: string }> };

const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { 'cache-control': 'no-store' } });
const fail = (message: string, status = 400) => json({ error: message }, status);

/** Blocks requests that do not come from a page of this same site. */
function sameOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  try {
    return Boolean(origin && host && new URL(origin).host === host);
  } catch {
    return false;
  }
}

function refreshSite(slug: string) {
  for (const path of ['/', '/articles', `/articles/${slug}`, '/sitemap.xml']) revalidatePath(path);
}

function summary(r: ArticleRecord) {
  const pick = (a: LocalArticle | null) => a && { title: a.title, score: scoreArticle(a).score };
  return {
    slug: r.slug,
    draft: pick(r.draft),
    draftReviewed: Boolean(r.draftReviewedAt),
    live: pick(r.live),
    liveReviewed: Boolean(r.liveReviewedAt),
    ptTitle: PT_ARTICLES[r.slug]?.title ?? null,
  };
}

async function details(r: ArticleRecord) {
  return {
    slug: r.slug,
    article: r.draft ?? r.live,
    isDraft: Boolean(r.draft),
    isLive: Boolean(r.live),
    reviewed: Boolean(r.draft ? r.draftReviewedAt : r.liveReviewedAt),
    canRestore: await hasHistory(r.slug),
    pt: PT_ARTICLES[r.slug] ?? null,
  };
}

export async function GET(req: Request, { params }: Ctx) {
  const { action } = await params;
  const admin = await currentAdmin();
  if (!admin) return fail('Entre para continuar.', 401);
  const slug = new URL(req.url).searchParams.get('slug') ?? '';

  if (action === 'home') {
    const [records, reviews] = await Promise.all([listRecords(), guideReviews()]);
    return json({
      demo: isDemo(),
      articles: records.map(summary),
      guides: RESOURCE_CATEGORIES.map((c) => ({
        slug: c.slug,
        title: PT_GUIDES[c.slug]?.title ?? c.title,
        lastReviewed: c.lastReviewed,
        reviewed: Boolean(reviews[c.slug]),
      })),
    });
  }
  if (action === 'article') {
    const record = await getRecord(slug);
    return record ? json(await details(record)) : fail('Artigo não encontrado.', 404);
  }
  if (action === 'guide') {
    const pt = PT_GUIDES[slug];
    return pt ? json({ slug, ...pt, reviewed: Boolean((await guideReviews())[slug]) }) : fail('Guia não encontrado.', 404);
  }
  return fail('Não encontrado.', 404);
}

export async function POST(req: Request, { params }: Ctx) {
  const { action } = await params;
  if (!sameOrigin(req)) return fail('Pedido recusado.', 403);

  if (action === 'upload') {
    if (!(await currentAdmin())) return fail('Entre para continuar.', 401);
    const type = req.headers.get('content-type') ?? '';
    const data = await req.arrayBuffer();
    if (data.byteLength > MAX_IMAGE_BYTES) return fail('Imagem grande demais.', 413);
    const ext = imageExtension(new Uint8Array(data), type);
    if (!ext) return fail('Use uma imagem JPG, PNG ou WebP.');
    const id = `${crypto.randomUUID()}.${ext}`;
    await (await cmsStore()).setFile(`media/${id}`, data, type);
    return json({ url: `/media/${id}` });
  }

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return fail('Pedido inválido.');
  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string) : '');

  switch (action) {
    case 'login':
      return (await signIn(str('email').trim(), str('password'))) ? json({ ok: true }) : fail('E-mail ou senha incorretos.', 401);
    case 'recover':
      await requestRecovery(str('email').trim());
      return json({ ok: true });
    case 'password': {
      if (str('password').length < 10) return fail('Use uma senha com pelo menos 10 letras ou números.');
      const run = str('type') === 'invite' ? acceptInvite : resetPassword;
      return (await run(str('token'), str('password'))) ? json({ ok: true }) : fail('Este link já foi usado ou venceu. Peça outro.', 401);
    }
    case 'logout':
      await signOut();
      return json({ ok: true });
  }

  if (!(await currentAdmin())) return fail('Entre para continuar.', 401);
  const now = new Date();
  const slug = str('slug');

  if (action === 'save') {
    if (!slug) {
      const blank: LocalArticle = {
        slug: '', title: '', description: '', category: 'Guides', tags: [], author: SITE_OWNER,
        publishedAt: now.toISOString().slice(0, 10), body: '',
      };
      const draft = cleanDraft(body.article, blank);
      if (!draft.title) return fail('Escreva um título para salvar.');
      const created = makeSlug(draft.title, (await listRecords()).map((r) => r.slug));
      return json(await details(await saveDraft(created, { ...draft, slug: created })));
    }
    const record = await getRecord(slug);
    const base = record?.draft ?? record?.live;
    if (!base) return fail('Artigo não encontrado.', 404);
    const draft = cleanDraft(body.article, base);
    if (!draft.title) return fail('O título não pode ficar vazio.');
    return json(await details(await saveDraft(slug, draft)));
  }

  if (action === 'review-guide') {
    if (!PT_GUIDES[slug]) return fail('Guia não encontrado.', 404);
    await setGuideReviewed(slug, now.toISOString());
    return json({ ok: true });
  }

  const record = await getRecord(slug);
  if (!record) return fail('Artigo não encontrado.', 404);

  switch (action) {
    case 'review': {
      const at = body.reviewed ? now.toISOString() : null;
      const next = record.draft ? { ...record, draftReviewedAt: at } : { ...record, liveReviewedAt: at };
      await saveRecord(next);
      return json(await details(next));
    }
    case 'publish': {
      if (!record.draft) return fail('Não há rascunho para publicar.');
      if (!record.draftReviewedAt) return fail('Marque "Li e revisei" antes de publicar.');
      if (!record.draft.title || !record.draft.description || !record.draft.body.trim()) {
        return fail('Preencha título, descrição e texto antes de publicar.');
      }
      const next = await publishDraft(record, now);
      refreshSite(slug);
      return json(await details(next));
    }
    case 'restore': {
      const next = await restorePrevious(record);
      if (!next) return fail('Não há versão anterior.');
      refreshSite(slug);
      return json(await details(next));
    }
    case 'discard':
      await discardDraft(record);
      return json({ ok: true });
  }
  return fail('Não encontrado.', 404);
}
