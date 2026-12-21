import Link from 'next/link';
import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Short, visible affiliate disclosure for review, comparison and recommendation pages. */
export function AffiliateNotice({ className }: { className?: string }) {
  return (
    <aside
      aria-label="Affiliate disclosure"
      className={cn(
        'flex items-start gap-2.5 rounded-xl border border-border bg-muted/50 px-4 py-3 text-sm leading-relaxed text-muted-foreground',
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
      <p>
        <strong className="font-medium text-foreground">Disclosure:</strong> some links on this page may be affiliate
        links. If you buy through them we may earn a commission, at no extra cost to you. It never affects what we
        recommend.{' '}
        <Link href="/affiliate-disclosure" className="font-medium text-primary underline underline-offset-2">
          Read our affiliate disclosure
        </Link>
      </p>
    </aside>
  );
}
