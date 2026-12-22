/**
 * Recommendation pages render their own header and footer: the simple layout
 * keeps the site footer, the rich layout uses a focused header and footer.
 */
export default function RecomendaLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen flex-col bg-background">{children}</div>;
}
