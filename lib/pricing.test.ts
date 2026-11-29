import { describe, expect, it } from 'vitest';
import { computeCart, type CartInput } from './pricing';

const baseCart: CartInput = {
  branches: ['retain'],
  cycle: 'monthly',
  founding: false,
  discoverCount: 0,
  studioInterest: false,
  extras: { doctors: 0, staff: 0, storagePacks: 0 },
};

describe('computeCart test vectors (Spec Section 8.6)', () => {
  it('1 branch, Core, monthly', () => {
    const res = computeCart({ ...baseCart, branches: ['core'] }, true);
    expect(res.recurringSubtotal).toBe(4999);
    expect(res.recurringGst).toBe(900);
    expect(res.recurringTotal).toBe(5899);
  });

  it('1 branch, Retain, monthly', () => {
    const res = computeCart({ ...baseCart, branches: ['retain'] }, true);
    expect(res.recurringSubtotal).toBe(5499);
    expect(res.recurringGst).toBe(990);
    expect(res.recurringTotal).toBe(6489);
  });

  it('1 branch, Core, monthly, founding', () => {
    const res = computeCart(
      { ...baseCart, branches: ['core'], founding: true },
      true
    );
    expect(res.recurringSubtotal).toBe(3999);
    expect(res.recurringGst).toBe(720);
    expect(res.recurringTotal).toBe(4719);
    expect(res.offerApplied).toBe(true);
    expect(res.offerSavings).toBe(1000);
  });

  it('1 branch, Retain, monthly, founding', () => {
    const res = computeCart(
      { ...baseCart, branches: ['retain'], founding: true },
      true
    );
    expect(res.recurringSubtotal).toBe(4499);
    expect(res.recurringGst).toBe(810);
    expect(res.recurringTotal).toBe(5309);
    expect(res.offerApplied).toBe(true);
    expect(res.offerSavings).toBe(1000);
  });

  it('2 branches, Retain + Retain, monthly', () => {
    const res = computeCart(
      { ...baseCart, branches: ['retain', 'retain'] },
      true
    );
    expect(res.recurringSubtotal).toBe(9298);
    expect(res.recurringGst).toBe(1674);
    expect(res.recurringTotal).toBe(10972);
  });

  it('2 branches, Retain + Retain, monthly, founding', () => {
    const res = computeCart(
      { ...baseCart, branches: ['retain', 'retain'], founding: true },
      true
    );
    expect(res.recurringSubtotal).toBe(8298);
    expect(res.recurringGst).toBe(1494);
    expect(res.recurringTotal).toBe(9792);
  });

  it('3 branches, Retain x3, monthly', () => {
    const res = computeCart(
      { ...baseCart, branches: ['retain', 'retain', 'retain'] },
      true
    );
    expect(res.recurringSubtotal).toBe(12597);
    expect(res.recurringGst).toBe(2267);
    expect(res.recurringTotal).toBe(14864);
  });

  it('1 branch, Core, yearly', () => {
    const res = computeCart(
      { ...baseCart, branches: ['core'], cycle: 'yearly' },
      true
    );
    expect(res.recurringSubtotal).toBe(49990);
    expect(res.recurringGst).toBe(8998);
    expect(res.recurringTotal).toBe(58988);
    expect(res.yearlySavings).toBe(9998);
  });

  it('1 branch, Retain, yearly', () => {
    const res = computeCart(
      { ...baseCart, branches: ['retain'], cycle: 'yearly' },
      true
    );
    expect(res.recurringSubtotal).toBe(54990);
    expect(res.recurringGst).toBe(9898);
    expect(res.recurringTotal).toBe(64888);
  });

  it('1 branch, Retain, yearly, founding', () => {
    const res = computeCart(
      { ...baseCart, branches: ['retain'], cycle: 'yearly', founding: true },
      true
    );
    expect(res.recurringSubtotal).toBe(44990);
    expect(res.recurringGst).toBe(8098);
    expect(res.recurringTotal).toBe(53088);
    expect(res.offerSavings).toBe(10000);
  });

  it('2 branches, Retain, yearly, founding', () => {
    const res = computeCart(
      {
        ...baseCart,
        branches: ['retain', 'retain'],
        cycle: 'yearly',
        founding: true,
      },
      true
    );
    expect(res.recurringSubtotal).toBe(82980);
    expect(res.recurringGst).toBe(14936);
    expect(res.recurringTotal).toBe(97916);
  });

  it('Discover x1 (one-time)', () => {
    const res = computeCart({ ...baseCart, discoverCount: 1 }, true);
    expect(res.oneTimeSubtotal).toBe(3999);
    expect(res.oneTimeGst).toBe(720);
    expect(res.oneTimeTotal).toBe(4719);
    expect(res.firstInvoiceTotal).toBe(6489 + 4719);
  });

  it('1 Retain branch + 1 extra doctor, monthly', () => {
    const res = computeCart(
      {
        ...baseCart,
        branches: ['retain'],
        extras: { doctors: 1, staff: 0, storagePacks: 0 },
      },
      true
    );
    expect(res.recurringSubtotal).toBe(5998);
    expect(res.recurringGst).toBe(1080);
    expect(res.recurringTotal).toBe(7078);
  });
});

describe('computeCart validation and edge cases', () => {
  it('rejects 0 branches', () => {
    expect(() => computeCart({ ...baseCart, branches: [] }, true)).toThrow();
  });

  it('rejects 11 branches', () => {
    expect(() =>
      computeCart({ ...baseCart, branches: Array(11).fill('retain') }, true)
    ).toThrow();
  });

  it('rejects discoverCount larger than branches', () => {
    expect(() =>
      computeCart({ ...baseCart, branches: ['retain'], discoverCount: 2 }, true)
    ).toThrow();
  });

  it('rejects negative extras', () => {
    expect(() =>
      computeCart(
        { ...baseCart, extras: { doctors: -1, staff: 0, storagePacks: 0 } },
        true
      )
    ).toThrow();
  });

  it('does not apply founding offer when spots are 0', () => {
    const res = computeCart(
      { ...baseCart, branches: ['retain'], founding: true },
      false
    );
    expect(res.offerApplied).toBe(false);
    expect(res.recurringSubtotal).toBe(5499);
    expect(res.recurringTotal).toBe(6489);
  });
});
