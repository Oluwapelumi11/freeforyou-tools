import { describe, it, expect } from 'vitest';
import { formatMoney, decimals } from './currency';

describe('decimals', () => {
  it('uses 0 for JPY and 2 for others', () => {
    expect(decimals('JPY')).toBe(0);
    expect(decimals('USD')).toBe(2);
    expect(decimals('NGN')).toBe(2);
  });
});

describe('formatMoney', () => {
  it('uses a WinAnsi-safe symbol when available', () => {
    expect(formatMoney(1000, 'USD')).toBe('$1,000.00');
    expect(formatMoney(1234.5, 'GBP')).toBe('£1,234.50');
    expect(formatMoney(1000, 'EUR')).toBe('€1,000.00');
  });

  it('falls back to the ISO code for non-Latin currencies', () => {
    expect(formatMoney(1000, 'NGN')).toBe('NGN 1,000.00');
    expect(formatMoney(1000, 'INR')).toBe('INR 1,000.00');
  });

  it('drops decimals for JPY', () => {
    expect(formatMoney(1000, 'JPY')).toBe('¥1,000');
  });

  it('handles non-finite input as zero', () => {
    expect(formatMoney(NaN, 'USD')).toBe('$0.00');
  });
});
