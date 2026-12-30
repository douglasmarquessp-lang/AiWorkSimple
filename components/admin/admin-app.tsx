'use client';

import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { apiGet, apiPost, ApiError, type HomeData } from '@/components/admin/api';
import { ArticleArea } from '@/components/admin/article-area';
import { GuideReader } from '@/components/admin/guide-reader';
import { HomeScreen } from '@/components/admin/home-screen';
import { LoginScreen, PasswordScreen } from '@/components/admin/login-screens';
import { Notice, primaryButton } from '@/components/admin/ui';
import { SiteLogo } from '@/components/site-logo';

/** Screens live in the address (#/editar/slug) so the phone's back button works. */
function useRoute(): string[] {
  const [hash, setHash] = useState('');
  useEffect(() => {
    const update = () => setHash(location.hash);
    update();
    addEventListener('hashchange', update);
    return () => removeEventListener('hashchange', update);
  }, []);
  return hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
}

export function AdminApp() {
  const [screen, slug] = useRoute();
  const [home, setHome] = useState<HomeData | null>(null);
  const [state, setState] = useState<'loading' | 'signed-out' | 'ready' | 'error'>('loading');
  const [error, setError] = useState('');
  const [token, setToken] = useState<{ type: 'invite' | 'recovery'; value: string } | null>(null);

  const load = useCallback(async () => {
    try {
      setHome(await apiGet<HomeData>('home'));
      setState('ready');
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) setState('signed-out');
      else {
        setError(e instanceof Error ? e.message : 'Algo deu errado.');
        setState('error');
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = 'pt-BR';
    const match = /^#(invite|recovery)_token=(.+)$/.exec(location.hash);
    if (match) {
      setToken({ type: match[1] as 'invite' | 'recovery', value: decodeURIComponent(match[2]) });
      history.replaceState(null, '', '/admin');
    }
  }, []);

  // Coming back to the list refreshes the scores and the reading marks.
  const onList = !screen;
  useEffect(() => {
    if (onList) void load();
  }, [onList, load]);

  useEffect(() => {
    scrollTo(0, 0);
  }, [screen, slug]);

  if (token) {
    return (
      <PasswordScreen
        token={token}
        onDone={() => {
          setToken(null);
          void load();
        }}
      />
    );
  }
  if (state === 'loading') return <p className="p-8 text-muted-foreground" role="status">Abrindo o painel…</p>;
  if (state === 'signed-out') return <LoginScreen onDone={load} />;
  if (state === 'error' || !home) {
    return (
      <div className="mx-auto max-w-xl space-y-4 p-6">
        <Notice tone="bad">{error}</Notice>
        <button type="button" className={primaryButton} onClick={() => void load()}>
          Tentar de novo
        </button>
      </div>
    );
  }

  const signOut = async () => {
    await apiPost('logout', {}).catch(() => {});
    setHome(null);
    setState('signed-out');
  };

  return (
    <div className="mx-auto min-h-dvh max-w-2xl bg-background">
      {home.demo ? (
        <p className="bg-accent px-4 py-2.5 text-sm text-accent-foreground">
          Versão de teste: pode mexer em tudo. O que você salvar aqui se perde e não vai para o site.
        </p>
      ) : null}
      <header className="flex min-h-16 items-center justify-between border-b border-border px-4">
        {onList ? (
          <SiteLogo />
        ) : (
          <a href="#/" className="-ml-2 inline-flex min-h-11 items-center gap-1 px-2 font-semibold">
            <ChevronLeft className="size-5" aria-hidden="true" />
            Início
          </a>
        )}
        {home.demo ? null : (
          <button type="button" onClick={() => void signOut()} className="min-h-11 px-2 font-medium text-muted-foreground">
            Sair
          </button>
        )}
      </header>
      <main className="px-4 pb-10 pt-6">
        {onList ? <HomeScreen data={home} /> : null}
        {screen === 'artigo' || screen === 'novo' ? (
          <ArticleArea key={slug ?? 'novo'} slug={slug ?? null} onSignedOut={() => setState('signed-out')} />
        ) : null}
        {screen === 'guia' && slug ? <GuideReader key={slug} slug={slug} /> : null}
      </main>
    </div>
  );
}
