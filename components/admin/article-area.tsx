'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ImagePlus, Moon, Sun } from 'lucide-react';
import { apiGet, apiPost, ApiError, uploadImage, type ArticleDetails } from '@/components/admin/api';
import { fieldClass, Notice, plainButton, primaryButton, scoreColors } from '@/components/admin/ui';
import { LocalArticleBody } from '@/components/local-article-body';
import { READY_SCORE, scoreArticle } from '@/lib/cms/seo-score';
import type { LocalArticle } from '@/lib/local-articles';
import { SITE_OWNER } from '@/lib/site';
import { cn } from '@/lib/utils';

type View = 'ler' | 'editar' | 'nota' | 'previa';
type SaveState = 'saved' | 'dirty' | 'saving' | 'failed';

const BLANK: LocalArticle = {
  slug: '', title: '', description: '', category: 'Guides', tags: [], author: SITE_OWNER, publishedAt: '', body: '',
};
const CATEGORIES = ['Guides', 'Automation', 'Comparisons', 'Productivity', 'Marketing'];

const TOOLS: { label: string; apply: (selected: string) => string }[] = [
  { label: 'Negrito', apply: (s) => `**${s || 'texto'}**` },
  { label: 'Subtítulo', apply: (s) => `\n\n## ${s || 'Subtítulo'}\n\n` },
  { label: 'Lista', apply: (s) => `\n\n${(s || 'item').split('\n').map((l) => `- ${l}`).join('\n')}\n\n` },
  { label: 'Link', apply: (s) => `[${s || 'texto do link'}](https://)` },
  { label: 'Tabela', apply: () => '\n\n| Tool | Price |\n| --- | --- |\n| Name | $0 |\n\n' },
];

export function ArticleArea({ slug, onSignedOut }: { slug: string | null; onSignedOut: () => void }) {
  const [data, setData] = useState<ArticleDetails | null>(null);
  const [article, setArticle] = useState<LocalArticle>(BLANK);
  const [view, setView] = useState<View>(slug ? 'ler' : 'editar');
  const [save, setSave] = useState<SaveState>('saved');
  const [message, setMessage] = useState<{ tone: 'good' | 'bad'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [dark, setDark] = useState(false);
  const latest = useRef(article);
  const slugRef = useRef(slug);
  const saving = useRef<Promise<boolean> | null>(null);

  const report = useCallback(
    (e: unknown) => {
      if (e instanceof ApiError && e.status === 401) onSignedOut();
      setMessage({ tone: 'bad', text: e instanceof Error ? e.message : 'Algo deu errado.' });
    },
    [onSignedOut],
  );

  useEffect(() => {
    if (!slug) return;
    apiGet<ArticleDetails>('article', slug).then((d) => {
      setData(d);
      setArticle(d.article);
      latest.current = d.article;
      if (!d.pt) setView('editar');
    }, report);
  }, [slug, report]);

  /** Saves the newest text; repeats if something was typed while it was saving. */
  const persist = useCallback((): Promise<boolean> => {
    if (saving.current) return saving.current;
    const run = async () => {
      setSave('saving');
      try {
        let sent: LocalArticle;
        do {
          sent = latest.current;
          const d = await apiPost<ArticleDetails>('save', { slug: slugRef.current ?? '', article: sent });
          setData(d);
          if (!slugRef.current) {
            slugRef.current = d.slug;
            history.replaceState(null, '', `#/artigo/${d.slug}`);
          }
        } while (sent !== latest.current);
        setSave('saved');
        return true;
      } catch (e) {
        setSave('failed');
        report(e);
        return false;
      } finally {
        saving.current = null;
      }
    };
    saving.current = run();
    return saving.current;
  }, [report]);

  useEffect(() => {
    if (save !== 'dirty' || !article.title.trim()) return;
    const timer = setTimeout(() => void persist(), 1500);
    return () => clearTimeout(timer);
  }, [article, save, persist]);

  useEffect(() => {
    if (save === 'saved') return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener('beforeunload', warn);
    return () => removeEventListener('beforeunload', warn);
  }, [save]);

  const edit = (changes: Partial<LocalArticle>) => {
    const next = { ...latest.current, ...changes };
    latest.current = next;
    setArticle(next);
    setSave('dirty');
    setMessage(null);
  };

  const act = async (action: string, body: object, done?: string) => {
    setBusy(true);
    setMessage(null);
    try {
      if (save !== 'saved' && !(await persist())) return;
      const d = await apiPost<ArticleDetails>(action, { slug: slugRef.current ?? '', ...body });
      if (action === 'discard') {
        location.hash = '#/';
        return;
      }
      setData(d);
      setArticle(d.article);
      latest.current = d.article;
      if (done) setMessage({ tone: 'good', text: done });
    } catch (e) {
      report(e);
    } finally {
      setBusy(false);
    }
  };

  if (slug && !data) {
    return message ? <Notice tone="bad">{message.text}</Notice> : <p role="status" className="text-muted-foreground">Abrindo o artigo…</p>;
  }

  const { score, checks } = scoreArticle(article);
  const pt = data?.pt ?? null;
  const views: [View, string][] = [
    ...(pt ? ([['ler', 'Português']] as [View, string][]) : []),
    ['editar', 'Editar'],
    ['nota', `Nota ${score}`],
    ['previa', 'Prévia'],
  ];
  const saveText = { saved: data ? 'Tudo salvo' : 'Rascunho novo', dirty: 'Salvando…', saving: 'Salvando…', failed: 'Não salvou' }[save];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-1 rounded-2xl bg-muted p-1">
        {views.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            onClick={() => setView(id)}
            className={cn('min-h-11 flex-1 rounded-xl px-1 text-sm font-semibold', view === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground')}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="-mt-2 text-sm text-muted-foreground" role="status">
        {data?.isDraft ? 'Rascunho. ' : data?.isLive ? 'No ar. ' : ''}
        {saveText}.
      </p>
      {save === 'failed' ? (
        <button type="button" className={plainButton} onClick={() => void persist()}>
          Tentar salvar de novo
        </button>
      ) : null}
      {message ? <Notice tone={message.tone}>{message.text}</Notice> : null}

      {view === 'ler' && pt ? (
        <article>
          {pt.source !== article.body ? (
            <Notice tone="info">O texto em inglês mudou depois desta tradução. Peça ao Claude para atualizar o português.</Notice>
          ) : null}
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight">{pt.title}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{pt.description}</p>
          {article.image ? (
            <figure className="mt-5">
              <img src={article.image} alt={article.imageAlt ?? ''} className="h-auto w-full rounded-2xl border border-border" />
              <figcaption className="mt-2 text-sm text-muted-foreground">Imagem do artigo. No site ela aparece em inglês, como aqui.</figcaption>
            </figure>
          ) : null}
          <div className="mt-2">
            <LocalArticleBody markdown={pt.body} />
          </div>
          <ReviewAndPublish data={data} score={score} busy={busy} act={act} />
        </article>
      ) : null}

      {view === 'editar' ? <Editor article={article} edit={edit} report={report} /> : null}

      {view === 'nota' ? (
        <section>
          <div className="flex items-center gap-4">
            <p className={cn('rounded-2xl px-4 py-2 text-5xl font-bold tracking-tight', scoreColors(score))}>{score}</p>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Nota de SEO</h1>
              <p className="text-muted-foreground">{score >= READY_SCORE ? 'Está boa para publicar.' : `Mire em ${READY_SCORE} ou mais.`}</p>
            </div>
          </div>
          {checks.some((c) => !c.ok) ? (
            <>
              <h2 className="mt-7 text-lg font-semibold">Falta resolver</h2>
              <ul>
                {checks.filter((c) => !c.ok).map((c) => (
                  <li key={c.id} className="flex justify-between gap-4 border-b border-border py-3">
                    <span>
                      <span className="block font-semibold">{c.title}</span>
                      <span className="block text-sm text-muted-foreground">{c.help}</span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-muted-foreground">+{c.points}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <h2 className="mt-7 text-lg font-semibold">Já está certo</h2>
          <ul className="mt-2 space-y-2">
            {checks.filter((c) => c.ok).map((c) => (
              <li key={c.id} className="flex items-center gap-2.5">
                <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
                {c.title}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            A nota lembra o básico de SEO. Ela não garante posição no Google nem aprovação no AdSense.
          </p>
        </section>
      ) : null}

      {view === 'previa' ? (
        <section>
          <button type="button" onClick={() => setDark(!dark)} className={plainButton}>
            {dark ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
            {dark ? 'Ver no modo claro' : 'Ver no modo escuro'}
          </button>
          <div data-theme={dark ? 'dark' : 'light'} lang="en" className="mt-4 rounded-2xl border border-border bg-background px-4 py-6 text-foreground">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{article.category}</span>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight">{article.title || 'Sem título'}</h1>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{article.description}</p>
            <p className="mt-4 border-b border-border pb-5 text-sm text-muted-foreground">By {article.author}</p>
            {article.image ? (
              <img src={article.image} alt={article.imageAlt ?? ''} className="mt-6 h-auto w-full rounded-2xl border border-border" />
            ) : null}
            <LocalArticleBody markdown={article.body} />
          </div>
          <ReviewAndPublish data={data} score={score} busy={busy} act={act} />
        </section>
      ) : null}
    </div>
  );
}

function ReviewAndPublish({
  data, score, busy, act,
}: {
  data: ArticleDetails | null;
  score: number;
  busy: boolean;
  act: (action: string, body: object, done?: string) => Promise<void>;
}) {
  if (!data) return <p className="mt-6 text-muted-foreground">Escreva um título para salvar o rascunho.</p>;
  return (
    <div className="mt-8 flex flex-col gap-4 border-t border-border pt-5">
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-lg font-semibold">
        <input
          type="checkbox"
          className="size-6 accent-primary"
          checked={data.reviewed}
          disabled={busy}
          onChange={(e) => void act('review', { reviewed: e.target.checked })}
        />
        Li e revisei este artigo
      </label>
      {data.isDraft ? (
        <>
          {score < READY_SCORE ? (
            <p className="text-sm text-muted-foreground">
              A nota está em {score}. Dá para publicar assim, mas vale resolver o que falta na aba Nota.
            </p>
          ) : null}
          <button
            type="button"
            disabled={!data.reviewed || busy}
            className={primaryButton}
            onClick={() => void act('publish', {}, 'Publicado. O artigo aparece no site em alguns minutos.')}
          >
            {busy ? 'Aguarde…' : 'Publicar no site'}
          </button>
          {data.reviewed ? null : <p className="text-sm text-muted-foreground">O botão libera depois que você marca a revisão.</p>}
          <button
            type="button"
            disabled={busy}
            className="min-h-11 font-semibold text-destructive"
            onClick={() => {
              if (confirm(data.isLive ? 'Apagar esta mudança? O artigo no ar continua igual.' : 'Apagar este rascunho? Não dá para recuperar.')) {
                void act('discard', {});
              }
            }}
          >
            Apagar rascunho
          </button>
        </>
      ) : null}
      {data.canRestore ? (
        <button
          type="button"
          disabled={busy}
          className={plainButton}
          onClick={() => {
            if (confirm('Voltar o artigo no ar para a versão anterior?')) void act('restore', {}, 'A versão anterior voltou para o site.');
          }}
        >
          Voltar à versão anterior
        </button>
      ) : null}
    </div>
  );
}

function Editor({
  article, edit, report,
}: {
  article: LocalArticle;
  edit: (changes: Partial<LocalArticle>) => void;
  report: (e: unknown) => void;
}) {
  const area = useRef<HTMLTextAreaElement>(null);
  const [uploading, setUploading] = useState(false);

  const insert = (apply: (selected: string) => string) => {
    const el = area.current;
    const start = el?.selectionStart ?? article.body.length;
    const end = el?.selectionEnd ?? start;
    const text = apply(article.body.slice(start, end));
    edit({ body: article.body.slice(0, start) + text + article.body.slice(end) });
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + text.length, start + text.length);
    });
  };

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      edit({ image: await uploadImage(file) });
    } catch (e) {
      report(e);
    } finally {
      setUploading(false);
    }
  };

  const categories = CATEGORIES.includes(article.category) ? CATEGORIES : [article.category, ...CATEGORIES];
  const label = 'text-sm font-semibold';

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-semibold tracking-tight">{article.title ? 'Editar artigo' : 'Novo artigo'}</h1>
      <label className={label}>
        Título (em inglês)
        <textarea lang="en" rows={2} className={fieldClass} value={article.title} onChange={(e) => edit({ title: e.target.value.replace(/\n/g, ' ') })} />
      </label>
      <label className={label}>
        Descrição que aparece no Google
        <textarea lang="en" rows={3} className={fieldClass} value={article.description} onChange={(e) => edit({ description: e.target.value.replace(/\n/g, ' ') })} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Palavra-chave
          <input lang="en" className={fieldClass} value={article.keyword ?? ''} onChange={(e) => edit({ keyword: e.target.value })} />
        </label>
        <label className={label}>
          Categoria
          <select className={fieldClass} value={article.category} onChange={(e) => edit({ category: e.target.value })}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <div>
        <p className={label}>Imagem de capa</p>
        {article.image ? (
          <img src={article.image} alt={article.imageAlt ?? ''} className="mt-2 max-h-56 rounded-xl border border-border" />
        ) : null}
        <label className="mt-2 flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-dashed border-field bg-muted px-4 font-semibold text-primary focus-within:outline-2 focus-within:outline-ring">
          <ImagePlus className="size-6" aria-hidden="true" />
          {uploading ? 'Enviando…' : article.image ? 'Trocar imagem' : 'Escolher imagem do celular'}
          <input type="file" accept="image/*" className="sr-only" disabled={uploading} onChange={(e) => void upload(e.target.files?.[0])} />
        </label>
        {article.image ? (
          <label className={cn(label, 'mt-4 block')}>
            Descrição da imagem (em inglês)
            <input lang="en" className={fieldClass} value={article.imageAlt ?? ''} onChange={(e) => edit({ imageAlt: e.target.value })} />
          </label>
        ) : null}
      </div>
      <div>
        <label htmlFor="body" className={label}>
          Texto (em inglês)
        </label>
        <div className="mt-1.5 overflow-hidden rounded-xl border border-field bg-card">
          <div role="toolbar" aria-label="Formatação" className="flex border-b border-border bg-muted">
            {TOOLS.map((t) => (
              <button key={t.label} type="button" onClick={() => insert(t.apply)} className="min-h-11 flex-1 px-1 text-sm font-semibold">
                {t.label}
              </button>
            ))}
          </div>
          <textarea
            id="body" ref={area} lang="en" rows={18} value={article.body} onChange={(e) => edit({ body: e.target.value })}
            className="block w-full bg-transparent p-3 text-base leading-relaxed focus-visible:outline-none"
          />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Coloque as fontes como links no fim do texto, com o botão Link.</p>
      </div>
    </div>
  );
}
