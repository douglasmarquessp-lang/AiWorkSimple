import { cmsStore } from '@/lib/cms/store';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z0-9-]+\.(jpg|png|webp)$/.test(id)) return new Response('Not found', { status: 404 });
  const file = await (await cmsStore()).getFile(`media/${id}`);
  if (!file) return new Response('Not found', { status: 404 });
  return new Response(file.data, {
    headers: {
      'content-type': file.type,
      'cache-control': 'public, max-age=31536000, immutable',
      'x-content-type-options': 'nosniff',
    },
  });
}
