import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const primaryButton =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-opacity disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground';
export const plainButton =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-field bg-card px-5 font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-60';
export const fieldClass =
  'mt-1.5 w-full rounded-xl border border-field bg-card px-3 py-2.5 text-base text-foreground focus-visible:outline-2 focus-visible:outline-ring';

export function Notice({ tone, children }: { tone: 'good' | 'bad' | 'info'; children: ReactNode }) {
  return (
    <p
      role={tone === 'bad' ? 'alert' : 'status'}
      className={cn(
        'rounded-xl px-4 py-3',
        tone === 'good' && 'bg-[#d9f2e3] text-[#0f5c37]',
        tone === 'bad' && 'bg-[#fbdedb] text-[#93231a]',
        tone === 'info' && 'bg-accent text-accent-foreground',
      )}
    >
      {children}
    </p>
  );
}

export function scoreColors(score: number): string {
  if (score >= 85) return 'bg-[#d9f2e3] text-[#0f5c37]';
  if (score >= 60) return 'bg-[#fdeec8] text-[#6f4a00]';
  return 'bg-[#fbdedb] text-[#93231a]';
}
