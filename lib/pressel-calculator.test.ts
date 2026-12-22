import { describe, expect, it } from 'vitest';
import { calculateOnePayment, formatUsd, normalizeMonthlySpend, type CalculatorConfig } from '@/lib/pressel-calculator';

const config: CalculatorConfig = { price: 297, min: 10, max: 200, step: 5, initial: 50 };

describe('normalizeMonthlySpend', () => {
  it('keeps values on the step grid', () => {
    expect(normalizeMonthlySpend(50, config)).toBe(50);
    expect(normalizeMonthlySpend(12, config)).toBe(10);
    expect(normalizeMonthlySpend(13, config)).toBe(15);
  });

  it('clamps to the slider limits', () => {
    expect(normalizeMonthlySpend(0, config)).toBe(10);
    expect(normalizeMonthlySpend(-40, config)).toBe(10);
    expect(normalizeMonthlySpend(999, config)).toBe(200);
  });

  it('falls back to the initial value for non-numbers', () => {
    expect(normalizeMonthlySpend(Number.NaN, config)).toBe(50);
    expect(normalizeMonthlySpend(Number.POSITIVE_INFINITY, config)).toBe(50);
  });
});

describe('calculateOnePayment', () => {
  it('computes the default case ($50/month)', () => {
    expect(calculateOnePayment(50, config)).toEqual({
      monthly: 50,
      annual: 600,
      breakEvenMonths: 6, // 297 / 50 = 5.94, rounded up
      firstYearDifference: 303,
    });
  });

  it('rounds break-even months up, never down', () => {
    expect(calculateOnePayment(100, config).breakEvenMonths).toBe(3); // 2.97
    expect(calculateOnePayment(25, config).breakEvenMonths).toBe(12); // 11.88
  });

  it('returns a negative first-year difference when the one-time price is higher', () => {
    const r = calculateOnePayment(10, config);
    expect(r.annual).toBe(120);
    expect(r.breakEvenMonths).toBe(30);
    expect(r.firstYearDifference).toBe(-177);
  });

  it('handles the upper limit', () => {
    const r = calculateOnePayment(200, config);
    expect(r).toMatchObject({ monthly: 200, annual: 2400, breakEvenMonths: 2, firstYearDifference: 2103 });
  });

  it('normalises out-of-range input before calculating', () => {
    expect(calculateOnePayment(5000, config).monthly).toBe(200);
    expect(calculateOnePayment(-1, config).monthly).toBe(10);
  });
});

describe('formatUsd', () => {
  it('formats whole dollars', () => {
    expect(formatUsd(303)).toBe('$303');
    expect(formatUsd(2103.4)).toBe('$2,103');
    expect(formatUsd(-177)).toBe('-$177');
  });
});
