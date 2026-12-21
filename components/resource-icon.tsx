import { Megaphone, Palette, PenLine, Search, Sparkles, Workflow, Zap, type LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  'ai-writing': PenLine,
  'ai-productivity': Zap,
  'ai-automation': Workflow,
  'ai-marketing': Megaphone,
  'ai-research': Search,
  'ai-design': Palette,
};

export function ResourceIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
