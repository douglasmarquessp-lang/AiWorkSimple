'use client'

import { useId, useState } from 'react'
import { calculateOnePayment, formatUsd, type CalculatorConfig } from '@/lib/pressel-calculator'

interface Props extends CalculatorConfig {
  sliderLabel: string
  disclaimer: string
}

export function OnePaymentCalculator({ sliderLabel, disclaimer, ...config }: Props) {
  const id = useId()
  const [monthly, setMonthly] = useState(config.initial)
  const r = calculateOnePayment(monthly, config)
  const price = formatUsd(config.price)
  const diff = formatUsd(Math.abs(r.firstYearDifference))

  let diffText: string
  if (r.firstYearDifference > 0) diffText = `Subscriptions would cost ${diff} more than the one-time price`
  else if (r.firstYearDifference < 0) diffText = `Subscriptions would cost ${diff} less than the one-time price`
  else diffText = 'About the same as the one-time price'

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={`${id}-spend`} className="text-base font-medium text-foreground">
          {sliderLabel}
        </label>
        <output htmlFor={`${id}-spend`} className="text-2xl font-semibold tabular-nums text-foreground">
          {formatUsd(r.monthly)}
          <span className="text-base font-normal text-muted-foreground">/month</span>
        </output>
      </div>
      <input
        id={`${id}-spend`}
        type="range"
        min={config.min}
        max={config.max}
        step={config.step}
        value={r.monthly}
        onChange={(e) => setMonthly(Number(e.target.value))}
        aria-valuetext={`${formatUsd(r.monthly)} per month`}
        className="mt-4 h-11 w-full cursor-pointer accent-[var(--primary)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
      />
      <div className="flex justify-between text-xs text-muted-foreground" aria-hidden="true">
        <span>{formatUsd(config.min)}</span>
        <span>{formatUsd(config.max)}</span>
      </div>

      <dl aria-live="polite" className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-muted/60 p-4">
          <dt className="text-sm text-muted-foreground">Yearly spend on subscriptions</dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums text-foreground">{formatUsd(r.annual)}</dd>
        </div>
        <div className="rounded-xl bg-muted/60 p-4">
          <dt className="text-sm text-muted-foreground">Months until that spend reaches {price}</dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums text-foreground">
            About {r.breakEvenMonths} {r.breakEvenMonths === 1 ? 'month' : 'months'}
          </dd>
        </div>
        <div className="rounded-xl bg-muted/60 p-4">
          <dt className="text-sm text-muted-foreground">Difference in year 1</dt>
          <dd className="mt-1 text-base font-semibold text-foreground">{diffText}</dd>
        </div>
      </dl>

      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{disclaimer}</p>
    </div>
  )
}
