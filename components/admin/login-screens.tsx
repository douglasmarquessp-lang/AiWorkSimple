'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { apiPost } from '@/components/admin/api';
import { fieldClass, Notice, primaryButton } from '@/components/admin/ui';
import { SiteLogo } from '@/components/site-logo';

function Frame({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-7 px-6 pb-10 pt-[14vh]">
      <SiteLogo />
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-muted-foreground">{intro}</p>
      </div>
      {children}
    </main>
  );
}

const message = (e: unknown) => (e instanceof Error ? e.message : 'Algo deu errado. Tente de novo.');

export function LoginScreen({ onDone }: { onDone: () => Promise<void> }) {
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await apiPost('login', { email, password });
      await onDone();
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  };

  const forgot = async () => {
    setError('');
    setInfo('');
    if (!email.includes('@')) return setError('Escreva seu e-mail acima e toque de novo em "Esqueci a senha".');
    try {
      await apiPost('recover', { email });
      setInfo('Se esse e-mail tiver acesso, o link para criar outra senha chega em alguns minutos.');
    } catch (e) {
      setError(message(e));
    }
  };

  return (
    <Frame title="Entrar no painel" intro="Só entra quem recebeu convite.">
      <form onSubmit={submit} className="flex flex-col gap-5">
        <label className="text-sm font-semibold">
          E-mail
          <input className={fieldClass} type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="text-sm font-semibold">
          Senha
          <input className={fieldClass} type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error ? <Notice tone="bad">{error}</Notice> : null}
        {info ? <Notice tone="info">{info}</Notice> : null}
        <button type="submit" disabled={busy} className={primaryButton}>
          {busy ? 'Entrando…' : 'Entrar'}
        </button>
        <button type="button" onClick={() => void forgot()} className="min-h-11 font-semibold text-primary">
          Esqueci a senha
        </button>
      </form>
    </Frame>
  );
}

export function PasswordScreen({
  token,
  onDone,
}: {
  token: { type: 'invite' | 'recovery'; value: string };
  onDone: () => void;
}) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await apiPost('password', { type: token.type, token: token.value, password });
      onDone();
    } catch (e) {
      setError(message(e));
      setBusy(false);
    }
  };

  return (
    <Frame title="Criar sua senha" intro="Use pelo menos 10 letras ou números. Só você deve saber essa senha.">
      <form onSubmit={submit} className="flex flex-col gap-5">
        <label className="text-sm font-semibold">
          Nova senha
          <input className={fieldClass} type="password" autoComplete="new-password" minLength={10} required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error ? <Notice tone="bad">{error}</Notice> : null}
        <button type="submit" disabled={busy} className={primaryButton}>
          {busy ? 'Salvando…' : 'Salvar e entrar'}
        </button>
      </form>
    </Frame>
  );
}
