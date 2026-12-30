/** Where the panel keeps its data, and whether this copy is only for trying it out. */

/**
 * Vercel preview copies run the panel in demo mode: no login, sample storage in
 * memory, nothing reaches the live site. Production never enters this mode.
 */
export function isDemo(): boolean {
  return process.env.VERCEL_ENV === 'preview';
}

/** Netlify Blobs is shared by every deploy, so previews use their own store. */
export function storeName(): string {
  return process.env.NEXT_PUBLIC_DEPLOY_CONTEXT === 'production' ? 'cms-production' : 'cms-preview';
}
