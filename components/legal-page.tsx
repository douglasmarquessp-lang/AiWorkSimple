import { formatDate } from '@/lib/site';

interface LegalPageProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  lastUpdated?: string;
  children: React.ReactNode;
}

/** Text-first layout shared by the About, Contact and legal pages. */
export function LegalPage({ eyebrow, title, intro, lastUpdated, children }: LegalPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <header className="border-b border-border pb-8">
        {eyebrow ? <p className="text-sm font-semibold uppercase tracking-wide text-primary">{eyebrow}</p> : null}
        <h1 className="mt-3 text-pretty text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h1>
        {intro ? <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{intro}</p> : null}
        {lastUpdated ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
          </p>
        ) : null}
      </header>
      <div className="article-body mt-8">{children}</div>
    </div>
  );
}
