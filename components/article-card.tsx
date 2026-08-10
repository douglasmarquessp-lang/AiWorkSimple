import Link from 'next/link';
import type { NexoraArticle } from '@/lib/nexora';
import { formatDate } from '@/lib/site';

export function ArticleCard({ article }: { article: NexoraArticle }) {
  const category = article.categories?.[0];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
      {article.featured_image_url ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-muted">
          <img
            src={article.featured_image_url}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/9] w-full items-center justify-center border-b border-border bg-muted/60 text-3xl">
          ⚡
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        {category ? (
          <span className="w-fit rounded-full border border-primary/20 bg-accent px-2.5 py-0.5 text-xs font-medium text-primary">
            {category}
          </span>
        ) : null}

        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground">
          <Link href={`/articles/${article.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {article.title}
          </Link>
        </h3>

        {article.excerpt ? (
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {article.published_at ? (
            <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
          ) : null}
          {article.reading_time > 0 ? <span>{article.reading_time} min read</span> : null}
        </div>
      </div>
    </article>
  );
}
