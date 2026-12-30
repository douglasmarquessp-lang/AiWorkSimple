import Link from 'next/link';
import { getLatestArticles } from '@/lib/articles';

export async function LatestArticles() {
  const articles = await getLatestArticles(3);

  if (articles.length === 0) {
    return null;
  }

  return (
    <section id="latest-articles" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Latest guides</h2>
      <ul className="mt-1 grid gap-x-10 md:grid-cols-3">
        {articles.map((article) => (
          <li key={article.key} className="border-b border-border">
            <Link
              href={`/articles/${article.slug}`}
              className="block py-4 text-lg font-semibold leading-snug text-foreground underline-offset-4 hover:underline"
            >
              {article.title}
              {article.readingTime > 0 ? (
                <span className="mt-1 block text-sm font-normal text-muted-foreground">{article.readingTime} min read</span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/articles"
        className="mt-6 inline-flex h-12 items-center rounded-full border border-border bg-card px-6 font-medium text-foreground transition-colors hover:bg-muted"
      >
        View all articles
      </Link>
    </section>
  );
}
