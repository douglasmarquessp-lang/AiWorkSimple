import Link from 'next/link';
import type { ArticleSummary } from '@/lib/articles';
import { formatDate } from '@/lib/site';

export function ArticleCard({ article, headingLevel = 'h3' }: { article: ArticleSummary; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
      {article.image ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-muted">
          <img
            src={article.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/9] w-full items-center justify-center border-b border-border bg-gradient-to-br from-accent to-muted/60 text-3xl"
        >
          ⚡
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        {article.category ? (
          <span className="w-fit rounded-full border border-primary/20 bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
            {article.category}
          </span>
        ) : null}

        <Heading className="mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground">
          <Link href={`/articles/${article.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {article.title}
          </Link>
        </Heading>

        {article.excerpt ? (
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {article.publishedAt ? <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time> : null}
          {article.readingTime > 0 ? <span>{article.readingTime} min read</span> : null}
        </div>
      </div>
    </article>
  );
}
