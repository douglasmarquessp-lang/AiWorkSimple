'use client'

import { useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import { THEME_KEY } from '@/lib/theme'

function savedTheme(): string | null {
  try {
    return localStorage.getItem(THEME_KEY)
  } catch {
    return null
  }
}

/** Icon visibility is driven by CSS from <html data-theme>, so there is no flash on load. */
export function ThemeToggle() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const follow = () => {
      if (!savedTheme()) document.documentElement.dataset.theme = media.matches ? 'dark' : 'light'
    }
    media.addEventListener('change', follow)
    return () => media.removeEventListener('change', follow)
  }, [])

  const toggle = () => {
    const root = document.documentElement
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // Storage blocked: the choice still applies to this page.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      className="inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
    >
      <Moon className="theme-moon size-5" aria-hidden="true" />
      <Sun className="theme-sun size-5" aria-hidden="true" />
    </button>
  )
}
