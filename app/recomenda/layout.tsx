import Link from 'next/link';
import { SiteFooter } from '@/components/site-footer';
import { SiteLogo } from '@/components/site-logo';

/** Lean layout for recommendation pages: logo only, so the page stays focused. */
export default function RecomendaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4 sm:px-6">
          <Link href="/" aria-label="AIWorkSimple home">
            <SiteLogo />
          </Link>
        </div>
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
