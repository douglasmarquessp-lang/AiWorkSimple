'use client'

import { useSearchParams } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { buildHoplink, TID_PARAM } from '@/lib/hoplink'
import { cn } from '@/lib/utils'

interface Props {
  hoplink: string
  label: string
  className?: string
}

/** CTA that forwards the visitor's ?tid= to the affiliate hoplink. */
export function HoplinkButton({ hoplink, label, className }: Props) {
  const searchParams = useSearchParams()
  const href = buildHoplink(hoplink, searchParams.get(TID_PARAM))
  return <HoplinkAnchor href={href} label={label} className={className} />
}

/** Static fallback (no tid) used while search params are unavailable during prerender. */
export function HoplinkAnchor({ href, label, className }: { href: string; label: string; className?: string }) {
  return (
    <a
      href={href}
      rel="sponsored nofollow noopener noreferrer"
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-center text-base font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90',
        className,
      )}
    >
      {label}
      <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
    </a>
  )
}
