'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SiteLogo } from '@/components/site-logo'
import { BottomBar } from '@/components/bottom-bar'
import { ThemeToggle } from '@/components/theme-toggle'
import { ResourceIcon } from '@/components/resource-icon'
import { MAIN_NAV, TASK_NAV } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openMenu = () => {
    if (!menu.current?.open) menu.current?.showModal()
  }
  const closeMenu = () => menu.current?.close()

  // The drawer and the bar stay outside <header>: its backdrop blur would
  // otherwise become the containing block of their fixed positioning.
  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-colors duration-300',
          scrolled
            ? 'border-b border-border/70 bg-background/90 backdrop-blur-lg'
            : 'border-b border-transparent bg-background/0',
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="AIWorkSimple home">
            <SiteLogo />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {MAIN_NAV.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <ThemeToggle />
            <Button
              render={<Link href="/resources" />}
              nativeButton={false}
              className="group hidden rounded-full md:inline-flex"
            >
              Explore AI Tools
              <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <button
              type="button"
              onClick={openMenu}
              className="inline-flex size-11 items-center justify-center rounded-full text-foreground md:hidden"
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <Menu className="size-5.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(event) => {
          // Only the backdrop reports the dialog itself as the target.
          if (event.target === event.currentTarget) closeMenu()
        }}
        className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-[min(20rem,86%)] overflow-y-auto overscroll-contain border-0 bg-popover p-0 text-popover-foreground backdrop:bg-black/50"
      >
        <div className="min-h-full px-5 pb-8 pt-3">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={closeMenu}
              className="h-11 rounded-full bg-accent px-4 text-sm font-semibold text-accent-foreground"
            >
              Close
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            <p className="mt-1.5 text-sm text-muted-foreground">Browse by task</p>
            <ul className="mt-1">
              {TASK_NAV.map((task) => (
                <li key={task.slug}>
                  <Link
                    href={`/resources/${task.slug}`}
                    onClick={closeMenu}
                    className="flex min-h-13 items-center gap-3.5 text-lg font-semibold text-foreground"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                      <ResourceIcon slug={task.slug} className="size-5.5" />
                    </span>
                    {task.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-3 border-t border-border pt-2">
              {[
                { label: 'Compare tools', href: '/resources' },
                { label: 'Guides', href: '/articles' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={closeMenu} className="flex min-h-12 items-center text-lg font-semibold text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-2 border-t border-border pt-2">
              {[
                { label: 'About', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={closeMenu} className="flex min-h-11 items-center text-base text-muted-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>

      <BottomBar onOpenMenu={openMenu} />
    </>
  )
}
