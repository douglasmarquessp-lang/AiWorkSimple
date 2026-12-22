/**
 * "Would one payment make sense for you?" calculator for rich pressels.
 * Pure functions so the rounding and limits can be unit-tested.
 */

export interface CalculatorConfig {
  /** One-time price used for the comparison, in whole dollars. */
  price: number;
  min: number;
  max: number;
  step: number;
  initial: number;
}

export interface CalculatorResult {
  monthly: number;
  annual: number;
  /** Whole months of subscriptions needed to reach the one-time price (rounded up). */
  breakEvenMonths: number;
  /** Annual subscription spend minus the one-time price. Positive = subscriptions cost more in year 1. */
  firstYearDifference: number;
}

/** Clamps to [min, max] and snaps to the nearest step from `min`. Non-numbers fall back to `initial`. */
export function normalizeMonthlySpend(value: number, config: CalculatorConfig): number {
  if (!Number.isFinite(value)) return config.initial;
  const snapped = config.min + Math.round((value - config.min) / config.step) * config.step;
  return Math.min(config.max, Math.max(config.min, snapped));
}

export function calculateOnePayment(monthlyInput: number, config: CalculatorConfig): CalculatorResult {
  const monthly = normalizeMonthlySpend(monthlyInput, config);
  const annual = Math.round(monthly * 12);
  return {
    monthly,
    annual,
    breakEvenMonths: Math.ceil(config.price / monthly),
    firstYearDifference: Math.round(annual - config.price),
  };
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function formatUsd(value: number): string {
  return usd.format(Math.round(value));
}
