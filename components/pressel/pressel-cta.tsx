import { Suspense } from 'react';
import { HoplinkAnchor, HoplinkButton } from '@/components/hoplink-button';
import type { Pressel } from '@/lib/pressels';

/**
 * Affiliate CTA for pressels. The static HTML links to the plain hoplink; once
 * hydrated, the visitor's ?tid= is appended and clicks fire the optional gtag event.
 */
export function PresselCta({ pressel, label, className }: { pressel: Pressel; label?: string; className?: string }) {
  const text = label ?? pressel.ctaLabel;
  return (
    <Suspense fallback={<HoplinkAnchor href={pressel.hoplink} label={text} className={className} trackSlug={pressel.slug} />}>
      <HoplinkButton hoplink={pressel.hoplink} label={text} className={className} trackSlug={pressel.slug} />
    </Suspense>
  );
}
