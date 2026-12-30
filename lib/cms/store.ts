import { isDemo, storeName } from '@/lib/cms/config';

/** Minimal key-value storage used by the panel: Netlify Blobs, or memory in demo mode. */
export interface CmsStore {
  get<T>(key: string): Promise<T | null>;
  set(key: string, value: unknown): Promise<void>;
  remove(key: string): Promise<void>;
  list(prefix: string): Promise<string[]>;
  getFile(key: string): Promise<{ data: ArrayBuffer; type: string } | null>;
  setFile(key: string, data: ArrayBuffer, type: string): Promise<void>;
}

const holder = globalThis as unknown as { __cmsMemory?: Map<string, unknown> };

function memoryStore(): CmsStore {
  const map = (holder.__cmsMemory ??= new Map<string, unknown>());
  return {
    async get<T>(key: string) {
      return (structuredClone(map.get(key)) as T | undefined) ?? null;
    },
    async set(key, value) {
      map.set(key, structuredClone(value));
    },
    async remove(key) {
      map.delete(key);
    },
    async list(prefix) {
      return [...map.keys()].filter((k) => k.startsWith(prefix));
    },
    async getFile(key) {
      return (map.get(key) as { data: ArrayBuffer; type: string } | undefined) ?? null;
    },
    async setFile(key, data, type) {
      map.set(key, { data, type });
    },
  };
}

async function blobStore(): Promise<CmsStore> {
  const { getStore } = await import('@netlify/blobs');
  const store = getStore({ name: storeName(), consistency: 'strong' });
  return {
    async get<T>(key: string) {
      return (await store.get(key, { type: 'json' })) as T | null;
    },
    async set(key, value) {
      await store.setJSON(key, value);
    },
    async remove(key) {
      await store.delete(key);
    },
    async list(prefix) {
      const { blobs } = await store.list({ prefix });
      return blobs.map((b) => b.key);
    },
    async getFile(key) {
      const found = await store.getWithMetadata(key, { type: 'arrayBuffer' });
      if (!found) return null;
      return { data: found.data, type: String(found.metadata.type ?? 'application/octet-stream') };
    },
    async setFile(key, data, type) {
      await store.set(key, data, { metadata: { type } });
    },
  };
}

export async function cmsStore(): Promise<CmsStore> {
  if (process.env.VERCEL) {
    if (!isDemo()) throw new Error('The panel storage is only available on Netlify.');
    return memoryStore();
  }
  return blobStore();
}
