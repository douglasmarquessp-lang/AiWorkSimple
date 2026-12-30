import { cookies } from 'next/headers';
import { isDemo } from '@/lib/cms/config';
import { SITE_URL } from '@/lib/site';

/**
 * Login through Netlify Identity (GoTrue). The browser never sees the tokens: they
 * stay in httpOnly cookies, and each request checks the user with Identity itself.
 * Only the addresses in ADMIN_EMAILS get in, even if registration were left open.
 */
const ACCESS = 'aiws_admin';
const REFRESH = 'aiws_admin_refresh';
const IDENTITY = `${SITE_URL}/.netlify/identity`;
const cookieOptions = { httpOnly: true, secure: true, sameSite: 'strict', path: '/api/admin' } as const;

interface Session {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

function allowed(email: unknown): boolean {
  const list = (process.env.ADMIN_EMAILS ?? '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
  return typeof email === 'string' && list.includes(email.toLowerCase());
}

async function call(path: string, init: RequestInit): Promise<Response> {
  return fetch(`${IDENTITY}${path}`, { ...init, cache: 'no-store' });
}

function postJson(path: string, body: unknown): Promise<Response> {
  return call(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
}

async function userEmail(token: string): Promise<string | null> {
  const res = await call('/user', { headers: { authorization: `Bearer ${token}` } });
  if (!res.ok) return null;
  const user = (await res.json()) as { email?: string; confirmed_at?: string | null };
  return user.confirmed_at && allowed(user.email) ? user.email! : null;
}

async function open(res: Response): Promise<string | null> {
  if (!res.ok) return null;
  const session = (await res.json()) as Session;
  if (!session.access_token) return null;
  const email = await userEmail(session.access_token);
  if (!email) return null;
  const jar = await cookies();
  jar.set(ACCESS, session.access_token, { ...cookieOptions, maxAge: session.expires_in });
  jar.set(REFRESH, session.refresh_token, { ...cookieOptions, maxAge: 60 * 60 * 24 * 14 });
  return email;
}

function grant(params: Record<string, string>): Promise<Response> {
  return call('/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(params).toString(),
  });
}

/** Email of the signed-in owner, or null. Renews the session when it has expired. */
export async function currentAdmin(): Promise<string | null> {
  if (isDemo()) return 'versao-de-teste';
  const jar = await cookies();
  const access = jar.get(ACCESS)?.value;
  const email = access ? await userEmail(access) : null;
  if (email) return email;
  const refresh = jar.get(REFRESH)?.value;
  return refresh ? open(await grant({ grant_type: 'refresh_token', refresh_token: refresh })) : null;
}

export async function signIn(email: string, password: string): Promise<string | null> {
  if (!allowed(email)) return null;
  return open(await grant({ grant_type: 'password', username: email, password }));
}

export async function acceptInvite(token: string, password: string): Promise<string | null> {
  return open(await postJson('/verify', { token, type: 'signup', password }));
}

export async function resetPassword(token: string, password: string): Promise<string | null> {
  const res = await postJson('/verify', { token, type: 'recovery' });
  if (!res.ok) return null;
  const session = (await res.clone().json()) as Session;
  const changed = await call('/user', {
    method: 'PUT',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${session.access_token}` },
    body: JSON.stringify({ password }),
  });
  return changed.ok ? open(res) : null;
}

/** Always resolves, so the answer does not reveal which addresses exist. */
export async function requestRecovery(email: string): Promise<void> {
  if (allowed(email)) await postJson('/recover', { email });
}

export async function signOut(): Promise<void> {
  const jar = await cookies();
  const access = jar.get(ACCESS)?.value;
  if (access) await call('/logout', { method: 'POST', headers: { authorization: `Bearer ${access}` } }).catch(() => {});
  jar.set(ACCESS, '', { ...cookieOptions, maxAge: 0 });
  jar.set(REFRESH, '', { ...cookieOptions, maxAge: 0 });
}
