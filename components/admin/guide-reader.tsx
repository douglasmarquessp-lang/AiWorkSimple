'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { apiGet, apiPost, type PtText } from '@/components/admin/api';
import { Notice, plainButton, primaryButton } from '@/components/admin/ui';
import { LocalArticleBody } from '@/components/local-article-body';

export function GuideReader({ slug }: { slug: string }) {
  const [guide, setGuide] = useState<(PtText & { reviewed: boolean }) | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiGet<PtText & { reviewed: boolean }>('guide', slug).then(setGuide, (e: Error) => setError(e.message));
  }, [slug]);

  if (error && !guide) return <Notice tone="bad">{error}</Notice>;
  if (!guide) return <p role="status" className="text-muted-foreground">Abrindo o guia…</p>;

  const review = async () => {
    setError('');
    try {
      await apiPost('review-guide', { slug });
      setGuide({ ...guide, reviewed: true });
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <article>
      <h1 className="text-3xl font-semibold leading-tight tracking-tight">{guide.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{guide.description}</p>
      <a href={`/resources/${slug}`} target="_blank" rel="noopener" className={`${plainButton} mt-5`}>
        Ver a página em inglês
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
      <div className="mt-4">
        <LocalArticleBody markdown={guide.body} />
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6">
        {error ? <Notice tone="bad">{error}</Notice> : null}
        {guide.reviewed ? (
          <Notice tone="good">Você já leu e aprovou este guia.</Notice>
        ) : (
          <button type="button" className={primaryButton} onClick={() => void review()}>
            <Check className="size-5" aria-hidden="true" />
            Li e está certo
          </button>
        )}
      </div>
    </article>
  );
}
