'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Bookmark, BookOpen, House, LayoutGrid, Search } from 'lucide-react'
import { sendHomeAction, type HomeAction } from '@/lib/home-actions'
import { cn } from '@/lib/utils'

/** How long the page must be still before the bar comes back. */
const REST_MS = 350

const itemClass =
  'flex h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-medium text-foreground'

/** Mobile quick-access bar: slides away while the page scrolls, returns when it stops. */
export function BottomBar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const [moving, setMoving] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const onScroll = () => {
      setMoving(true)
      clearTimeout(timer)
      timer = setTimeout(() => setMoving(false), REST_MS)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const goHome = (action: HomeAction) => {
    if (pathname === '/') sendHomeAction(action)
    else router.push(`/#${action}`)
  }

  return (
    <nav
      aria-label="Quick access"
      className={cn(
        'fixed inset-x-3 bottom-[max(0.875rem,env(safe-area-inset-bottom))] z-40 mx-auto grid h-17 max-w-md grid-cols-5 items-center rounded-full border border-border bg-popover px-2 shadow-lg shadow-black/15 transition-[transform,opacity] duration-200 ease-out has-focus-visible:translate-y-0 has-focus-visible:opacity-100 md:hidden',
        moving ? 'translate-y-28 opacity-0' : 'translate-y-0 opacity-100',
      )}
    >
      <Link href="/" className={itemClass} onClick={() => pathname === '/' && window.scrollTo({ top: 0 })}>
        <House className="size-6" aria-hidden="true" />
        Home
      </Link>
      <button type="button" className={itemClass} onClick={() => goHome('search')}>
        <Search className="size-6" aria-hidden="true" />
        Search
      </button>
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Browse tasks"
        aria-haspopup="dialog"
        className="flex size-13 items-center justify-center justify-self-center rounded-full bg-primary text-primary-foreground"
      >
        <LayoutGrid className="size-6" aria-hidden="true" />
      </button>
      <Link href="/articles" className={itemClass}>
        <BookOpen className="size-6" aria-hidden="true" />
        Guides
      </Link>
      <button type="button" className={itemClass} onClick={() => goHome('saved')}>
        <Bookmark className="size-6" aria-hidden="true" />
        Saved
      </button>
    </nav>
  )
}
