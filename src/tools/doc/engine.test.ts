import { describe, it, expect } from 'vitest';
import { computeTotals, type DocData } from './engine';

function make(partial: Partial<DocData>): DocData {
  return {
    logo: null,
    fromName: '',
    fromDetails: '',
    billName: '',
    billDetails: '',
    number: 'INV-1',
    issueDate: '2026-11-25',
    dueDate: '',
    currency: 'USD',
    items: [],
    discount: 0,
    taxRate: 0,
    shipping: 0,
    notes: '',
    terms: '',
    ...partial,
  };
}

describe('computeTotals', () => {
  it('applies discount before tax, then adds shipping', () => {
    const t = computeTotals(
      make({
        items: [{ description: 'Design', qty: 2, rate: 450 }],
        discount: 50,
        taxRate: 7.5,
        shipping: 0,
      })
    );
    expect(t.subtotal).toBe(900);
    expect(t.discount).toBe(50);
    expect(t.tax).toBeCloseTo(63.75, 5); // (900 - 50) * 7.5%
    expect(t.total).toBeCloseTo(913.75, 5);
  });

  it('clamps discount to the subtotal', () => {
    const t = computeTotals(
      make({ items: [{ description: 'x', qty: 1, rate: 100 }], discount: 500 })
    );
    expect(t.discount).toBe(100);
    expect(t.total).toBe(0);
  });

  it('adds shipping on top of the taxed amount', () => {
    const t = computeTotals(
      make({ items: [{ description: 'x', qty: 1, rate: 100 }], taxRate: 10, shipping: 25 })
    );
    expect(t.tax).toBeCloseTo(10, 5);
    expect(t.total).toBeCloseTo(135, 5);
  });

  it('treats blank item fields as zero', () => {
    const t = computeTotals(make({ items: [{ description: 'x', qty: NaN, rate: 10 }] }));
    expect(t.subtotal).toBe(0);
  });
});
