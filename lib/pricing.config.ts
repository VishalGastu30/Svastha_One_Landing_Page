// Public pricing configuration (single source of truth).
// All amounts are in INR, before GST, whole numbers.
// Internal cost/profit/Studio-tier data is strictly excluded from this file.

export const GST_RATE = 0.18;
export const YEARLY_MONTHS_PAID = 10; // pay 10, get 12

export const PLANS = {
  core: { name: 'Core', regular: [4999, 3299, 2799] as const, founding: 3999 },
  retain: { name: 'Retain', regular: [5499, 3799, 3299] as const, founding: 4499 },
} as const;
// regular[0] = 1st branch, regular[1] = 2nd branch, regular[2] = 3rd branch and more

export const FOUNDING = {
  enabled: true,
  totalSpots: 10,
  takenSpots: 0, // founders update this by hand and redeploy
  appliesTo: 'first-branch-only',
  lockedMonths: 12,
} as const;

export const DISCOVER = {
  buildOneTime: 3999,
  upkeepMonthlyAfterYear1: 499, // first 12 months upkeep is free
} as const;

export const EXTRAS = {
  // per month
  doctor: 499, // each doctor beyond 2
  staff: 149, // each login beyond 5
  storagePack50gb: 199,
} as const;

export const LIMITS = {
  maxBranches: 10,
  maxExtras: 20,
} as const;

export function isFoundingAvailable(): boolean {
  return FOUNDING.enabled && FOUNDING.totalSpots - FOUNDING.takenSpots > 0;
}

export function getFoundingSpotsLeft(): number {
  if (!FOUNDING.enabled) return 0;
  return Math.max(0, FOUNDING.totalSpots - FOUNDING.takenSpots);
}
