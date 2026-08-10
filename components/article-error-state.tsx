import Link from 'next/link';

export function ArticleErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-20 text-center">
      <p className="text-4xl">⚠️</p>
      <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
        We couldn&apos;t load the articles
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{message}</p>
      <Link
        href="/articles"
        className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Try again
      </Link>
    </div>
  );
}
