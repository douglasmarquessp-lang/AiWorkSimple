import Link from 'next/link';
import type { Metadata } from 'next';
import { getNexoraArticles, NexoraApiError } from '@/lib/nexora';
import { ArticleCard } from '@/components/article-card';
import { ArticleErrorState } from '@/components/article-error-state';

export const metadata: Metadata = {
  title: 'Articles',
  description:
    'Latest articles about AI tools, workflows, and productivity strategies to help you work smarter with AI.',
};

const PAGE_SIZE = 12;

interface ArticlesPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const params = await searchParams;
  const rawPage = Number.parseInt(params.page ?? '1', 10);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1;
  const offset = (page - 1) * PAGE_SIZE;

  const result = await getNexoraArticles({ limit: PAGE_SIZE, offset }).then(
    (data) => ({ ok: true as const, data }),
    (error: unknown) => ({ ok: false as const, error }),
  );

  if (!result.ok) {
    const message =
      result.error instanceof NexoraApiError
        ? result.error.message
        : 'Something went wrong while fetching articles from the content service.';
    return (
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <ArticleErrorState message={message} />
      </div>
    );
  }

  const { articles, total } = result.data;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">AI & Productivity</p>
        <h1 className="mt-3 text-pretty text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Articles
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Practical guides, AI tool breakdowns, and productivity strategies — written to help you work smarter.
        </p>
      </header>

      {articles.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-20 text-center">
          <p className="text-4xl">📝</p>
          <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">No articles yet</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            New articles are on the way. Check back soon.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {totalPages > 1 ? (
        <nav className="mt-12 flex items-center justify-center gap-4" aria-label="Pagination">
          <Link
            href={page > 1 ? `/articles?page=${page - 1}` : '/articles'}
            aria-disabled={page <= 1}
            className="inline-flex h-10 items-center rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted aria-disabled:pointer-events-none aria-disabled:opacity-40"
          >
            ← Previous
          </Link>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Link
            href={`/articles?page=${page + 1}`}
            aria-disabled={page >= totalPages}
            className="inline-flex h-10 items-center rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted aria-disabled:pointer-events-none aria-disabled:opacity-40"
          >
            Next →
          </Link>
        </nav>
      ) : null}
    </div>
  );
}
