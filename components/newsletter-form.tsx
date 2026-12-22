'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { Check, Loader2 } from 'lucide-react'
import { validateEmail } from '@/lib/newsletter'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function NewsletterForm({ source = 'home' }: { source?: string }) {
  const id = useId()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const check = validateEmail(email)
    if (!check.ok) {
      setStatus('error')
      setError(check.error)
      return
    }

    setStatus('submitting')
    setError('')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: check.email,
          source,
          company: (form.elements.namedItem('company') as HTMLInputElement | null)?.value ?? '',
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-2xl bg-primary-foreground/15 px-5 py-4 text-sm"
      >
        <Check className="size-4 shrink-0" aria-hidden="true" />
        <span>You&apos;re subscribed! Watch your inbox for our next email.</span>
      </div>
    )
  }

  const errorId = `${id}-error`
  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto mt-8 max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={254}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status === 'error') setStatus('idle')
          }}
          aria-invalid={status === 'error'}
          aria-describedby={status === 'error' ? errorId : undefined}
          placeholder="Enter your email"
          className="h-12 flex-1 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-5 text-base text-primary-foreground outline-none placeholder:text-primary-foreground/70 focus-visible:border-primary-foreground focus-visible:ring-2 focus-visible:ring-primary-foreground/40 aria-invalid:border-red-200 sm:text-sm"
        />
        {/* Honeypot field, hidden from people and assistive technology. */}
        <div aria-hidden="true" className="absolute left-[-10000px] h-px w-px overflow-hidden">
          <label>
            Company
            <input type="text" name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary-foreground px-7 text-base font-medium text-primary transition-opacity hover:opacity-90 disabled:opacity-70"
        >
          {status === 'submitting' ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          {status === 'submitting' ? 'Joining…' : 'Join Free'}
        </button>
      </div>
      <p id={errorId} role="alert" className="mt-3 min-h-5 text-sm font-medium text-primary-foreground">
        {status === 'error' ? error : ''}
      </p>
      <p className="text-xs text-primary-foreground">
        No spam. Unsubscribe anytime. See our{' '}
        <Link href="/privacy" className="underline underline-offset-2">
          privacy policy
        </Link>
        .
      </p>
    </form>
  )
}
