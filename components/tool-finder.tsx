'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Bookmark, Search } from 'lucide-react'
import { ResourceIcon } from '@/components/resource-icon'
import { HOME_ACTION_EVENT, isHomeAction, type HomeAction } from '@/lib/home-actions'
import { parseSavedIds, searchTools, type FinderTask, type FinderTool } from '@/lib/tool-finder'
import { cn } from '@/lib/utils'

const SAVED_KEY = 'aiws:saved-tools'

export function ToolFinder({ tasks }: { tasks: FinderTask[] }) {
  const [query, setQuery] = useState('')
  const [slug, setSlug] = useState(tasks[0].slug)
  const [showSaved, setShowSaved] = useState(false)
  const [saved, setSaved] = useState<string[]>([])
  const input = useRef<HTMLInputElement>(null)
  const results = useRef<HTMLDivElement>(null)

  const run = useCallback((action: HomeAction) => {
    if (action === 'search') {
      window.scrollTo({ top: 0 })
      input.current?.focus({ preventScroll: true })
      return
    }
    setQuery('')
    setShowSaved(true)
    results.current?.scrollIntoView()
  }, [])

  useEffect(() => {
    try {
      setSaved(parseSavedIds(localStorage.getItem(SAVED_KEY)))
    } catch {
      // Storage blocked: saving still works until the page closes.
    }
    const fromHash = window.location.hash.slice(1)
    if (isHomeAction(fromHash)) {
      run(fromHash)
      window.history.replaceState(window.history.state, '', window.location.pathname)
    }
    const onAction = (event: Event) => {
      const action = (event as CustomEvent<unknown>).detail
      if (isHomeAction(action)) run(action)
    }
    window.addEventListener(HOME_ACTION_EVENT, onAction)
    return () => window.removeEventListener(HOME_ACTION_EVENT, onAction)
  }, [run])

  const toggleSaved = (id: string) => {
    const next = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id]
    setSaved(next)
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(next))
    } catch {
      // Storage blocked: see above.
    }
  }

  const searching = query.trim() !== ''
  const found = useMemo(() => searchTools(tasks, query), [tasks, query])
  const savedTools = tasks.flatMap((t) => t.tools).filter((t) => saved.includes(t.id))
  const browsing = !searching && !showSaved
  const list = (tools: FinderTool[]) => <ToolList tools={tools} saved={saved} onToggle={toggleSaved} />

  return (
    <div className="mt-6">
      <label htmlFor="tool-search" className="block text-sm font-semibold text-foreground">
        Search tools or tasks
      </label>
      <div className="relative mt-2 max-w-2xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5.5 -translate-y-1/2 text-primary" aria-hidden="true" />
        <input
          id="tool-search"
          ref={input}
          type="search"
          autoComplete="off"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setShowSaved(false)
          }}
          placeholder="Try: email, research, Zapier"
          className="h-14 w-full rounded-2xl border border-field bg-card pl-12 pr-4 text-lg text-foreground placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </div>

      <div role="group" aria-label="Choose a task" className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {tasks.map((task) => {
          const on = browsing && task.slug === slug
          return (
            <button
              key={task.slug}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setSlug(task.slug)
                setQuery('')
                setShowSaved(false)
              }}
              className={cn(
                'flex min-h-17 items-center gap-2 rounded-2xl border p-2 text-left text-[0.9375rem] sm:gap-2.5 sm:p-2.5 sm:text-base font-semibold transition-colors',
                on ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-foreground hover:bg-muted',
              )}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <ResourceIcon slug={task.slug} className="size-5.5" />
              </span>
              <span className="min-w-0">{task.label}</span>
            </button>
          )
        })}
      </div>

      <div ref={results} className="scroll-mt-20 pt-8">
        {/* Every task stays in the HTML so search engines can follow its links. */}
        {tasks.map((task) => (
          <section key={task.slug} hidden={!browsing || task.slug !== slug} aria-label={`${task.title} tools`}>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">AI tools for {task.label.toLowerCase()}</h2>
            {list(task.tools)}
            <Link
              href={`/resources/${task.slug}`}
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
            >
              Compare {task.tools.length} {task.label.toLowerCase()} tools
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </section>
        ))}

        {searching && (
          <section aria-label="Search results">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">Search results</h2>
            {list(found)}
          </section>
        )}
        {!searching && showSaved && (
          <section aria-label="Saved tools">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">Your saved tools</h2>
            {savedTools.length > 0 ? (
              list(savedTools)
            ) : (
              <p className="mt-3 text-muted-foreground">
                Nothing saved yet. Tap the bookmark next to a tool to keep it here.
              </p>
            )}
          </section>
        )}
        <p role="status" className={cn(searching && found.length === 0 ? 'mt-3 text-muted-foreground' : 'sr-only')}>
          {searching && (found.length === 0 ? 'Nothing matches that search. Try one word, like “email”.' : `${found.length} tools found`)}
        </p>
      </div>
    </div>
  )
}

function ToolList({ tools, saved, onToggle }: { tools: FinderTool[]; saved: string[]; onToggle: (id: string) => void }) {
  return (
    <ul className="mt-1 grid gap-x-10 md:grid-cols-2">
      {tools.map((tool) => {
        const isSaved = saved.includes(tool.id)
        return (
          <li key={tool.id} className="flex gap-3 border-b border-border py-4">
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold text-foreground">
                <Link href={tool.href} className="underline-offset-4 hover:underline">
                  {tool.name}
                </Link>
              </h3>
              <p className="mt-0.5 text-muted-foreground">{tool.bestFor}</p>
              <p className="mt-1.5 text-sm font-medium text-primary">Free plan: {tool.freePlan}</p>
            </div>
            <button
              type="button"
              aria-pressed={isSaved}
              aria-label={`Save ${tool.name}`}
              onClick={() => onToggle(tool.id)}
              className="flex size-11 shrink-0 items-center justify-center rounded-full text-primary transition-colors hover:bg-muted"
            >
              <Bookmark className={cn('size-6', isSaved && 'fill-current')} aria-hidden="true" />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
