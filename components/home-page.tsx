import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ToolFinder } from '@/components/tool-finder'
import { RESOURCE_CATEGORIES, getResourceCategory } from '@/lib/resources'
import { buildFinderTasks } from '@/lib/tool-finder'

const FEATURED = ['ChatGPT', 'Claude']

export default function HomePage({ children }: { children?: React.ReactNode }) {
  const writing = getResourceCategory('ai-writing')
  const featured = writing?.tools.filter((tool) => FEATURED.includes(tool.name)) ?? []

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main id="main">
        <section id="ai-tools" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <h1 className="text-4xl font-semibold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Work Smarter.<br />Simplify More.<br /><span className="text-primary">With AI.</span>
          </h1>
          <p className="mt-3.5 max-w-xl text-lg text-muted-foreground">
            Choose what you need to do and see which AI tools fit.
          </p>
          <ToolFinder tasks={buildFinderTasks(RESOURCE_CATEGORIES)} />
        </section>

        {featured.length === 2 && (
          <section className="bg-secondary">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                ChatGPT or Claude for writing?
              </h2>
              <div className="mt-5 grid max-w-3xl grid-cols-2 divide-x divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {featured.map((tool) => (
                  <div key={tool.name} className="p-4 sm:p-6">
                    <h3 className="text-xl font-semibold text-foreground">{tool.name}</h3>
                    <p className="mt-2 text-muted-foreground">{tool.bestFor}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/resources/ai-writing"
                className="mt-5 inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                See all writing tools
              </Link>
            </div>
          </section>
        )}

        {children}
      </main>

      <SiteFooter />
    </div>
  )
}
