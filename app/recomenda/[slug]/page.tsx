import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RichPressel } from '@/components/pressel/rich-pressel';
import { SimplePressel } from '@/components/pressel/simple-pressel';
import { isValidHoplink } from '@/lib/hoplink';
import { getPressel, isRichPressel, visiblePressels } from '@/lib/pressels';
import { pageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return visiblePressels().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pressel = getPressel(slug);
  if (!pressel) return { robots: { index: false, follow: false } };
  return pageMetadata({
    title: pressel.headline,
    description: pressel.description,
    path: `/recomenda/${pressel.slug}`,
    image: pressel.image?.src,
    noindex: true,
  });
}

export default async function RecomendaPage({ params }: Props) {
  const { slug } = await params;
  const pressel = getPressel(slug);
  if (!pressel || !isValidHoplink(pressel.hoplink)) notFound();

  return isRichPressel(pressel) ? <RichPressel pressel={pressel} /> : <SimplePressel pressel={pressel} />;
}
