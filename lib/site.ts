export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aiworksimple.com').replace(/\/+$/, '');

export const SITE_NAME = 'AIWorkSimple';

export const SITE_TAGLINE = 'Work Smarter. Simplify More. With AI.';

export const SITE_DESCRIPTION =
  'Discover the best AI tools, workflows, and productivity strategies to save time, automate repetitive work, and get more done.';

/** Person responsible for the site, shown on About, Contact and in the footer. */
export const SITE_OWNER = 'Douglas Marques';

/** Public contact address shown on the Contact, Privacy and Terms pages. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contact@aiworksimple.com';

/** Date the legal pages were last revised (ISO). Update whenever their text changes. */
export const LEGAL_LAST_UPDATED = '2026-12-30';

export const MAIN_NAV = [
  { label: 'AI Tools', href: '/#ai-tools' },
  { label: 'Resources', href: '/resources' },
  { label: 'Articles', href: '/articles' },
  { label: 'About', href: '/about' },
] as const;

/** Task shortcuts in the menu. Must match RESOURCE_CATEGORIES (checked in lib/site.test.ts). */
export const TASK_NAV = [
  { label: 'Writing', slug: 'ai-writing' },
  { label: 'Productivity', slug: 'ai-productivity' },
  { label: 'Automation', slug: 'ai-automation' },
  { label: 'Marketing', slug: 'ai-marketing' },
  { label: 'Research', slug: 'ai-research' },
  { label: 'Design', slug: 'ai-design' },
] as const;

export const LEGAL_NAV = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
] as const;

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function formatDate(dateString?: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
