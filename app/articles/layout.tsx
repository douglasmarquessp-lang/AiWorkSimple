import { SiteHeader } from '@/components/site-header';

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>{children}</main>
      <footer className="border-t border-border bg-muted/30 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} AIWorkSimple.com — All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
