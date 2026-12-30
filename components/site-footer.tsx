import Link from 'next/link';
import { SiteLogo } from '@/components/site-logo';
import { LEGAL_NAV, MAIN_NAV, SITE_OWNER } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30 pb-28 pt-12 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" aria-label="AIWorkSimple home">
              <SiteLogo />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Independent guides and comparisons of AI tools for everyday work.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Run by {SITE_OWNER}.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-16">
            <nav aria-label="Footer navigation">
              <p className="text-sm font-semibold text-foreground">Explore</p>
              <ul className="mt-3 space-y-2">
                {MAIN_NAV.filter((l) => l.href !== '/about').map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Legal">
              <p className="text-sm font-semibold text-foreground">Company</p>
              <ul className="mt-3 space-y-2">
                {LEGAL_NAV.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} AIWorkSimple.com — All rights reserved.</p>
          <p>
            Some links on this site may be affiliate links. Read our{' '}
            <Link href="/affiliate-disclosure" className="underline underline-offset-2 hover:text-foreground">
              affiliate disclosure
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
