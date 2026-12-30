import type { LocalArticle } from '@/lib/local-articles';

export interface ArticleRow {
  slug: string;
  draft: { title: string; score: number } | null;
  draftReviewed: boolean;
  live: { title: string; score: number } | null;
  liveReviewed: boolean;
  ptTitle: string | null;
}

export interface GuideRow {
  slug: string;
  title: string;
  lastReviewed: string;
  reviewed: boolean;
}

export interface HomeData {
  demo: boolean;
  articles: ArticleRow[];
  guides: GuideRow[];
}

export interface PtText {
  title: string;
  description: string;
  body: string;
}

export interface ArticleDetails {
  slug: string;
  article: LocalArticle;
  isDraft: boolean;
  isLive: boolean;
  reviewed: boolean;
  canRestore: boolean;
  pt: (PtText & { source: string }) | null;
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function read<T>(request: Promise<Response>): Promise<T> {
  let res: Response;
  try {
    res = await request;
  } catch {
    throw new ApiError('Sem conexão. Confira a internet e tente de novo.', 0);
  }
  const data = (await res.json().catch(() => null)) as (T & { error?: string }) | null;
  if (!res.ok || !data) throw new ApiError(data?.error ?? 'Algo deu errado. Tente de novo.', res.status);
  return data;
}

export const apiGet = <T>(action: string, slug?: string) =>
  read<T>(fetch(`/api/admin/${action}${slug ? `?slug=${encodeURIComponent(slug)}` : ''}`, { cache: 'no-store' }));

export const apiPost = <T>(action: string, body: object) =>
  read<T>(
    fetch(`/api/admin/${action}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  );

/** Shrinks a photo from the phone before sending it, so pages stay fast. */
export async function uploadImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) throw new ApiError('Não consegui abrir essa imagem. Tente JPG ou PNG.', 0);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d')!;
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  if (!blob) throw new ApiError('Não consegui preparar essa imagem.', 0);
  const { url } = await read<{ url: string }>(
    fetch('/api/admin/upload', { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: blob }),
  );
  return url;
}
