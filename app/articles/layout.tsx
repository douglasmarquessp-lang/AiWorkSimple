import { PageShell } from '@/components/page-shell';

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return <PageShell>{children}</PageShell>;
}
