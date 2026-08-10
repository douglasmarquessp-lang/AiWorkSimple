import Link from 'next/link';
import type { NexoraArticle } from '@/lib/nexora';
import { getNexoraArticles } from '@/lib/nexora';
import { ArticleCard } from '@/components/article-card';

export async function LatestArticles() {
  let articles: NexoraArticle[] = [];
  try {
    const data = await getNexoraArticles({ limit: 3 });
    articles = data.articles;
  } catch {
    return null;
  }

  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <section id="latest-articles" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">From the Blog</p>
          <h2 className="mt-3 text-pretty text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Latest AI &amp; Productivity Articles
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/articles"
            className="inline-flex h-12 items-center rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            View all articles →
          </Link>
        </div>
      </div>
    </section>
  );
}
