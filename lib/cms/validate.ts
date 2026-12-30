import type { LocalArticle } from '@/lib/local-articles';

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');

/** Accepts only the fields the editor may change; everything else comes from the stored copy. */
export function cleanDraft(input: unknown, base: LocalArticle): LocalArticle {
  const v = (input ?? {}) as Record<string, unknown>;
  const image = text(v.image, 300).trim();
  return {
    ...base,
    title: text(v.title, 200).trim(),
    metaTitle: text(v.metaTitle, 200).trim() || undefined,
    description: text(v.description, 400).trim(),
    category: text(v.category, 60).trim() || 'Guides',
    keyword: text(v.keyword, 100).trim(),
    image: /^(\/(media|articles)\/[\w.-]+|https:\/\/\S+)$/.test(image) ? image : undefined,
    imageAlt: text(v.imageAlt, 300).trim() || undefined,
    body: text(v.body, 200_000),
  };
}

const TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
export const MAX_IMAGE_BYTES = 3_000_000;

/** Checks the real file signature, not just the declared type. */
export function imageExtension(bytes: Uint8Array, type: string): string | null {
  const starts = (...sig: number[]) => sig.every((b, i) => bytes[i] === b);
  const ok =
    (type === 'image/jpeg' && starts(0xff, 0xd8, 0xff)) ||
    (type === 'image/png' && starts(0x89, 0x50, 0x4e, 0x47)) ||
    (type === 'image/webp' && starts(0x52, 0x49, 0x46, 0x46) && bytes[8] === 0x57 && bytes[9] === 0x45);
  return ok ? TYPES[type] : null;
}
