'use client'

import { useSearchParams } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { trackPresselClick } from '@/lib/analytics'
import { buildHoplink, TID_PARAM } from '@/lib/hoplink'
import { cn } from '@/lib/utils'

interface Props {
  hoplink: string
  label: string
  className?: string
  /** Pressel slug sent with the `pressel_click` gtag event (only if gtag is already on the page). */
  trackSlug?: string
}

/** CTA that forwards the visitor's ?tid= to the affiliate hoplink. */
export function HoplinkButton({ hoplink, label, className, trackSlug }: Props) {
  const searchParams = useSearchParams()
  const href = buildHoplink(hoplink, searchParams.get(TID_PARAM))
  return <HoplinkAnchor href={href} label={label} className={className} trackSlug={trackSlug} />
}

/** Static fallback (no tid) used while search params are unavailable during prerender. */
export function HoplinkAnchor({
  href,
  label,
  className,
  trackSlug,
}: {
  href: string
  label: string
  className?: string
  trackSlug?: string
}) {
  return (
    <a
      href={href}
      rel="sponsored nofollow noopener noreferrer"
      onClick={trackSlug ? () => trackPresselClick(trackSlug) : undefined}
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-center text-base font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary',
        className,
      )}
    >
      {label}
      <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
    </a>
  )
}
