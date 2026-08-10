export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aiworksimple.com';

export function formatDate(dateString?: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
}
