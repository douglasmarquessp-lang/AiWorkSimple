export interface NexoraArticleSource {
  url: string;
  title?: string;
  snippet?: string;
  published_at?: string;
  retrieved_at: string;
  freshness_score?: number;
  is_verified: boolean;
  domain_rank?: number;
  relevance_score?: number;
}

export interface NexoraHreflangLink {
  lang: string;
  url: string;
}

export interface NexoraArticleSEO {
  hreflang?: NexoraHreflangLink[];
  og_type?: string;
  twitter_card?: string;
  schema_json_ld?: string[];
  site_schema_json_ld?: string[];
}

export interface NexoraArticle {
  id: string;
  site_id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  featured_image_url?: string;
  author_id?: string;
  published_at?: string;
  meta_title?: string;
  meta_description?: string;
  og_image?: string;
  canonical_url?: string;
  language: string;
  tags?: string[];
  categories?: string[];
  word_count: number;
  reading_time: number;
  freshness_score?: number;
  sources?: NexoraArticleSource[];
  seo?: NexoraArticleSEO;
}

export interface NexoraArticleListResponse {
  articles: NexoraArticle[];
  total: number;
}

export interface NexoraCategory {
  id: string;
  site_id: string;
  parent_id?: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  children?: NexoraCategory[];
}

export interface NexoraCategoryListResponse {
  categories: NexoraCategory[];
  total: number;
}

export interface NexoraSiteSchema {
  organization?: string;
  web_site?: string;
}

interface NexoraErrorBody {
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
}

export class NexoraApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = 'NexoraApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

const NEXORA_API_PREFIX = '/api/v1';

// Nexora mounts its public routes under /api/v1. Keep the env var as the API
// base URL without the prefix, but stay compatible if it already ends with
// "/api/v1": the trailing prefix is stripped here to avoid /api/v1/api/v1.
const NEXORA_API_URL = (process.env.NEXORA_API_URL ?? '').replace(/\/+$/, '').replace(/\/api\/v1\/?$/, '');
const NEXORA_API_KEY = process.env.NEXORA_API_KEY;
const NEXORA_SITE_ID = process.env.NEXT_PUBLIC_NEXORA_SITE_ID;

const NEXORA_FETCH_TIMEOUT_MS = 10_000;

function withApiPrefix(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized.startsWith(NEXORA_API_PREFIX)) {
    return normalized;
  }
  return `${NEXORA_API_PREFIX}${normalized}`;
}

interface NexoraFetchInit extends RequestInit {
  next?: { revalidate?: number; tags?: string[] };
}

function nexoraHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (NEXORA_SITE_ID) {
    headers['X-Site-ID'] = NEXORA_SITE_ID;
  }
  if (NEXORA_API_KEY) {
    headers['Authorization'] = `Bearer ${NEXORA_API_KEY}`;
  }
  return headers;
}

async function nexoraRequest<T>(path: string, options: NexoraFetchInit = {}): Promise<T> {
  if (!NEXORA_API_URL) {
    throw new NexoraApiError(0, 'NOT_CONFIGURED', 'NEXORA_API_URL is not configured');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), NEXORA_FETCH_TIMEOUT_MS);

  const requestInit: NexoraFetchInit = {
    ...options,
    signal: controller.signal,
    headers: nexoraHeaders(),
    next: { revalidate: 60, tags: ['articles'] },
  };

  try {
    const response = await fetch(`${NEXORA_API_URL}${path}`, requestInit);

    if (!response.ok) {
      throw await nexoraHttpError(response);
    }

    return await nexoraJson<T>(response);
  } catch (error) {
    if (error instanceof NexoraApiError) {
      throw error;
    }
    if (controller.signal.aborted) {
      throw new NexoraApiError(0, 'TIMEOUT', `Nexora API request timed out after ${NEXORA_FETCH_TIMEOUT_MS}ms`);
    }
    throw new NexoraApiError(0, 'NETWORK_ERROR', `Failed to reach Nexora API: ${error instanceof Error ? error.message : String(error)}`);
  } finally {
    clearTimeout(timeoutId);
  }
}

async function nexoraHttpError(response: Response): Promise<NexoraApiError> {
  const status = response.status;
  let code = 'HTTP_ERROR';
  let message = `Nexora API responded with status ${status}`;
  let details: unknown;

  try {
    const body = (await response.json()) as NexoraErrorBody;
    code = body.error?.code ?? code;
    message = body.error?.message ?? message;
    details = body.error?.details;
  } catch {
    // Non-JSON error body; keep HTTP defaults.
  }

  return new NexoraApiError(status, code, message, details);
}

async function nexoraJson<T>(response: Response): Promise<T> {
  const text = await response.text();
  if (!text) {
    throw new NexoraApiError(response.status, 'INVALID_JSON', 'Nexora API returned an empty response body');
  }
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new NexoraApiError(response.status, 'INVALID_JSON', 'Nexora API returned an invalid JSON response');
  }
}

export async function getNexoraArticles(options?: {
  limit?: number;
  offset?: number;
  language?: string;
}): Promise<NexoraArticleListResponse> {
  const params = new URLSearchParams();
  if (options?.limit !== undefined) {
    params.set('limit', String(options.limit));
  }
  if (options?.offset !== undefined) {
    params.set('offset', String(options.offset));
  }
  if (options?.language) {
    params.set('language', options.language);
  }
  const query = params.toString();
  return nexoraRequest<NexoraArticleListResponse>(withApiPrefix(`/articles${query ? `?${query}` : ''}`));
}

export async function getNexoraArticleBySlug(slug: string): Promise<NexoraArticle | null> {
  try {
    return await nexoraRequest<NexoraArticle>(withApiPrefix(`/articles/${encodeURIComponent(slug)}`));
  } catch (error) {
    if (error instanceof NexoraApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

export async function getNexoraCategories(): Promise<NexoraCategoryListResponse> {
  return nexoraRequest<NexoraCategoryListResponse>(withApiPrefix('/categories'));
}

export async function getNexoraSiteSchema(): Promise<NexoraSiteSchema> {
  return nexoraRequest<NexoraSiteSchema>(withApiPrefix('/schema/site'));
}
