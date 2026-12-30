'use client';

import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import type { ArticleRow, HomeData } from '@/components/admin/api';
import { primaryButton, scoreColors } from '@/components/admin/ui';
import { cn } from '@/lib/utils';

type Tab = 'rascunhos' | 'prontos' | 'no-ar';

const REVIEW_DAYS = 30;

function daysSince(iso: string): number {
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
}

function Row({ row, tab }: { row: ArticleRow; tab: Tab }) {
  const item = tab === 'no-ar' ? row.live! : row.draft!;
  const info =
    tab === 'prontos'
      ? 'Revisado, pode publicar'
      : tab === 'rascunhos'
        ? row.live
          ? 'Mudança em um artigo que já está no ar'
          : 'Ainda não publicado'
        : row.liveReviewed
          ? 'Você já leu'
          : 'Falta você ler';
  return (
    <li className="border-b border-border">
      <a href={`#/artigo/${row.slug}`} className="flex items-start gap-4 py-4">
        <span className={cn('flex size-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold', scoreColors(item.score))}>
          <span className="sr-only">Nota </span>
          {item.score}
        </span>
        <span>
          <span className="block font-semibold leading-snug" lang={row.ptTitle ? undefined : 'en'}>
            {row.ptTitle ?? item.title}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">{info}</span>
        </span>
      </a>
    </li>
  );
}

export function HomeScreen({ data }: { data: HomeData }) {
  const groups: Record<Tab, ArticleRow[]> = {
    rascunhos: data.articles.filter((a) => a.draft && !a.draftReviewed),
    prontos: data.articles.filter((a) => a.draft && a.draftReviewed),
    'no-ar': data.articles.filter((a) => a.live),
  };
  const [picked, setPicked] = useState<Tab | null>(null);
  const tab = picked ?? (groups.rascunhos.length > 0 ? 'rascunhos' : 'no-ar');
  const tabs: [Tab, string][] = [['rascunhos', 'Rascunhos'], ['prontos', 'Prontos'], ['no-ar', 'No ar']];
  const empty: Record<Tab, string> = {
    rascunhos: 'Nenhum rascunho agora. Toque em "Novo artigo" para começar um.',
    prontos: 'Quando você marcar "Li e revisei" em um rascunho, ele aparece aqui.',
    'no-ar': 'Nenhum artigo no ar ainda.',
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">Artigos</h1>
        <a href="#/novo" className={primaryButton}>
          <Plus className="size-5" aria-hidden="true" />
          Novo artigo
        </a>
      </div>

      <div>
        <div className="flex gap-1.5 rounded-2xl bg-muted p-1">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setPicked(id)}
              className={cn(
                'min-h-11 flex-1 rounded-xl text-sm font-semibold',
                tab === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground',
              )}
            >
              {label} ({groups[id].length})
            </button>
          ))}
        </div>
        {groups[tab].length > 0 ? (
          <ul className="mt-2">
            {groups[tab].map((row) => (
              <Row key={row.slug} row={row} tab={tab} />
            ))}
          </ul>
        ) : (
          <p className="py-6 text-muted-foreground">{empty[tab]}</p>
        )}
        <p className="mt-3 text-sm text-muted-foreground">O número é a nota de SEO, de 0 a 100. A partir de 85 está bom.</p>
      </div>

      <section>
        <h2 className="text-xl font-semibold tracking-tight">Guias de ferramentas</h2>
        <p className="mt-1 text-muted-foreground">Leia em português. Para mudar um guia, peça na conversa com o Claude.</p>
        <ul className="mt-2">
          {data.guides.map((g) => {
            const days = daysSince(g.lastReviewed);
            return (
              <li key={g.slug} className="border-b border-border">
                <a href={`#/guia/${g.slug}`} className="flex min-h-16 items-center justify-between gap-3 py-3">
                  <span>
                    <span className="block font-semibold leading-snug">{g.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {days > REVIEW_DAYS ? `Conferir preços: última revisão há ${days} dias` : `Preços revisados há ${Math.max(0, days)} dias`}
                    </span>
                  </span>
                  <span className={cn('flex shrink-0 items-center gap-1 text-sm font-medium', g.reviewed ? 'text-primary' : 'text-muted-foreground')}>
                    {g.reviewed ? <Check className="size-4" aria-hidden="true" /> : null}
                    {g.reviewed ? 'Lido' : 'Falta ler'}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
