import Link from 'next/link';
import { AudioLines, Check, Clapperboard, Info, Minus, Repeat2, SearchCheck, type LucideIcon } from 'lucide-react';
import { AffiliateNotice } from '@/components/affiliate-notice';
import { MediaToolkitIllustration } from '@/components/pressel/media-toolkit-illustration';
import { OnePaymentCalculator } from '@/components/pressel/one-payment-calculator';
import { PresselCta } from '@/components/pressel/pressel-cta';
import { SiteLogo } from '@/components/site-logo';
import type { RichPressel as RichPresselData, RichToolGroupIcon } from '@/lib/pressels';

const GROUP_ICONS: Record<RichToolGroupIcon, LucideIcon> = {
  video: Clapperboard,
  research: SearchCheck,
  audio: AudioLines,
  repurpose: Repeat2,
};

const FOOTER_LINKS = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
  { href: '/affiliate-disclosure', label: 'Affiliate Disclosure' },
  { href: '/contact', label: 'Contact' },
];

const NAV_LINKS = [
  { href: '#inside', label: 'What’s inside' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

const sectionClass = 'scroll-mt-6 py-12 sm:py-16';
const h2Class = 'text-pretty text-2xl font-semibold tracking-tight text-foreground sm:text-3xl';
const linkFocus =
  'rounded-md focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary';

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className={h2Class}>
      {children}
    </h2>
  );
}

export function RichPressel({ pressel }: { pressel: RichPresselData }) {
  const r = pressel.rich;

  return (
    <>
      {/* 1. Affiliate notice + simple header */}
      <div className="border-b border-border bg-muted/50">
        <div className="mx-auto max-w-5xl">
          <AffiliateNotice className="rounded-none border-0 bg-transparent px-4 sm:px-6" />
        </div>
      </div>
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 sm:px-6">
          <Link href="/" aria-label="AIWorkSimple home" className={`py-2 ${linkFocus}`}>
            <SiteLogo />
          </Link>
          <nav aria-label="On this page">
            <ul className="flex flex-wrap gap-x-5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground hover:text-foreground ${linkFocus}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* 2. Hero */}
        <section aria-labelledby="hero-title" className="border-b border-border">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="inline-flex rounded-full border border-primary/20 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                {r.hero.badge}
              </p>
              <h1
                id="hero-title"
                className="mt-4 text-pretty text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
              >
                {pressel.headline}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{pressel.subheadline}</p>
              <p className="mt-5 text-base font-semibold text-foreground">{r.hero.priceNote}</p>
              <div className="mt-5">
                <PresselCta pressel={pressel} className="w-full sm:w-auto" />
                <p className="mt-3 text-sm text-muted-foreground">{r.hero.ctaMicrotext}</p>
              </div>
              <p className="mt-6 flex gap-2 rounded-xl bg-muted/60 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {r.hero.note}
              </p>
            </div>
            <figure>
              <MediaToolkitIllustration alt={r.hero.illustrationAlt} />
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">{r.hero.illustrationCaption}</figcaption>
            </figure>
          </div>
        </section>

        {/* Everything after the hero. The sticky mobile CTA (last child) can only
            stick while this wrapper is on screen, so it appears once the hero scrolls away. */}
        <div>
          {/* 3. Facts strip */}
          <section aria-label="Key facts" className="border-b border-border bg-muted/40">
            <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {r.facts.items.map((f) => (
                  <li key={f.label} className="rounded-xl bg-card p-4 text-center shadow-sm">
                    <span className="block text-2xl font-semibold text-foreground">{f.value}</span>{' '}
                    <span className="mt-1 block text-sm text-muted-foreground">{f.label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-center text-xs text-muted-foreground">{r.facts.footnote}</p>
            </div>
          </section>

          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            {/* 4. What's inside */}
            <section id="inside" aria-labelledby="inside-title" className={sectionClass}>
              <SectionHeading id="inside-title">{r.inside.heading}</SectionHeading>
              {r.inside.intro ? <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">{r.inside.intro}</p> : null}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {r.inside.groups.map((g) => {
                  const Icon = GROUP_ICONS[g.icon];
                  return (
                    <div key={g.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-semibold text-foreground">{g.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{g.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {g.tools.map((t) => (
                          <li key={t} className="rounded-full border border-border bg-muted/50 px-3 py-1 text-sm text-foreground">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{r.inside.caption}</p>
            </section>

            {/* 5. Credits & limits */}
            <section aria-labelledby="limits-title" className={`${sectionClass} border-t border-border`}>
              <SectionHeading id="limits-title">{r.limits.heading}</SectionHeading>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">{r.limits.intro}</p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-border">
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead className="bg-muted/60">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold text-foreground">{r.limits.columns[0]}</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-foreground">{r.limits.columns[1]}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.limits.rows.map((row) => (
                      <tr key={row.tool} className="border-t border-border">
                        <th scope="row" className="px-4 py-3 font-medium text-foreground">{row.tool}</th>
                        <td className="px-4 py-3 text-muted-foreground">{row.limit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="mt-6 space-y-3">
                {r.limits.notes.map((n) => (
                  <li key={n} className="flex gap-3 text-base leading-relaxed text-foreground">
                    <Info className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {n}
                  </li>
                ))}
              </ul>
            </section>

            {/* 6. Checkout */}
            <section id="pricing" aria-labelledby="pricing-title" className={`${sectionClass} border-t border-border`}>
              <SectionHeading id="pricing-title">{r.checkout.heading}</SectionHeading>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">{r.checkout.intro}</p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2 p-5 sm:p-6">
                  <div>
                    <p className="text-base font-semibold text-foreground">{r.checkout.main.label}</p>
                    {r.checkout.main.note ? <p className="mt-1 text-sm text-muted-foreground">{r.checkout.main.note}</p> : null}
                  </div>
                  <p className="text-2xl font-semibold text-foreground">{r.checkout.main.price}</p>
                </div>
                <ul className="border-t border-border bg-muted/40">
                  {r.checkout.addOns.map((a, i) => (
                    <li
                      key={`${a.label}-${a.price}-${i}`}
                      className="flex items-center justify-between gap-4 border-b border-border px-5 py-3 last:border-b-0 sm:px-6"
                    >
                      <span className="text-sm text-muted-foreground">{a.label}</span>
                      <span className="text-base font-medium tabular-nums text-foreground">{a.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 flex gap-2 text-base font-medium text-foreground">
                <Info className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                {r.checkout.note}
              </p>
            </section>

            {/* 7. Calculator */}
            <section aria-labelledby="calc-title" className={`${sectionClass} border-t border-border`}>
              <SectionHeading id="calc-title">{r.calculator.heading}</SectionHeading>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">{r.calculator.intro}</p>
              <div className="mt-6">
                <OnePaymentCalculator
                  price={r.calculator.price}
                  min={r.calculator.min}
                  max={r.calculator.max}
                  step={r.calculator.step}
                  initial={r.calculator.initial}
                  sliderLabel={r.calculator.sliderLabel}
                  disclaimer={r.calculator.disclaimer}
                />
              </div>
            </section>

            {/* 8. Pros & cons */}
            <section aria-labelledby="proscons-title" className={`${sectionClass} border-t border-border`}>
              <SectionHeading id="proscons-title">{r.prosCons.heading}</SectionHeading>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">Pros</h3>
                  <ul className="mt-4 space-y-3">
                    {r.prosCons.pros.map((p) => (
                      <li key={p} className="flex gap-3 text-base leading-relaxed text-foreground">
                        <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">Cons</h3>
                  <ul className="mt-4 space-y-3">
                    {r.prosCons.cons.map((c) => (
                      <li key={c} className="flex gap-3 text-base leading-relaxed text-foreground">
                        <Minus className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 9. Fit */}
            <section aria-labelledby="fit-title" className={`${sectionClass} border-t border-border`}>
              <SectionHeading id="fit-title">{r.fit.heading}</SectionHeading>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-primary/25 bg-accent/50 p-6">
                  <h3 className="text-lg font-semibold text-foreground">{r.fit.goodIfHeading}</h3>
                  <ul className="mt-4 space-y-3">
                    {r.fit.goodIf.map((g) => (
                      <li key={g} className="flex gap-3 text-base leading-relaxed text-foreground">
                        <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-muted/40 p-6">
                  <h3 className="text-lg font-semibold text-foreground">{r.fit.lookCloserHeading}</h3>
                  <ul className="mt-4 space-y-3">
                    {r.fit.lookCloserIf.map((g) => (
                      <li key={g} className="flex gap-3 text-base leading-relaxed text-foreground">
                        <Info className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 10. FAQ (no JS) */}
            <section id="faq" aria-labelledby="faq-title" className={`${sectionClass} border-t border-border`}>
              <SectionHeading id="faq-title">{r.faqs.heading}</SectionHeading>
              <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
                {r.faqs.items.map((f) => (
                  <details key={f.q} className="group">
                    <summary
                      className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-medium text-foreground marker:hidden ${linkFocus} [&::-webkit-details-marker]:hidden`}
                    >
                      {f.q}
                      <span aria-hidden="true" className="text-xl leading-none text-primary group-open:rotate-45 motion-safe:transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="px-5 pb-5 text-base leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* 11. Final CTA + long disclaimer */}
            <section aria-labelledby="final-title" className={`${sectionClass} border-t border-border`}>
              <div className="rounded-3xl border border-primary/20 bg-accent/60 p-6 text-center sm:p-10">
                <h2 id="final-title" className={h2Class}>
                  {r.finalCta.heading}
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{r.finalCta.text}</p>
                <div className="mt-6">
                  <PresselCta pressel={pressel} className="w-full sm:w-auto" />
                  <p className="mt-3 text-sm text-muted-foreground">{r.hero.ctaMicrotext}</p>
                </div>
              </div>
              <div className="mt-8 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {r.disclaimer.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky CTA bar on phones (pure CSS sticky positioning, no JS) */}
          <div className="sticky bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur md:hidden">
            <PresselCta pressel={pressel} label={r.stickyCtaLabel} className="min-h-12 w-full px-5 py-2.5" />
          </div>
        </div>
      </main>

      {/* 12. Footer */}
      <footer className="border-t border-border bg-muted/40">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-6">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`inline-flex min-h-11 items-center text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline ${linkFocus}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{r.vendorFooter}</p>
          <p className="mt-4 text-xs text-muted-foreground">&copy; {new Date().getFullYear()} AIWorkSimple.com</p>
        </div>
      </footer>
    </>
  );
}
