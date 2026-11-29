import {
  DISCOVER,
  EXTRAS,
  GST_RATE,
  LIMITS,
  PLANS,
  YEARLY_MONTHS_PAID,
} from './pricing.config';

export type PlanId = 'core' | 'retain';
export type Cycle = 'monthly' | 'yearly';

export interface CartInput {
  branches: PlanId[]; // length 1..10
  cycle: Cycle;
  founding: boolean; // customer wants the offer
  discoverCount: number; // 0..branches.length
  studioInterest: boolean;
  extras: {
    doctors: number;
    staff: number;
    storagePacks: number;
  };
}

export interface RecurringLine {
  label: string;
  qty: number;
  unit: number;
  amount: number;
  regularAmount?: number;
}

export interface OneTimeLine {
  label: string;
  qty: number;
  unit: number;
  amount: number;
}

export interface CartResult {
  recurringLines: RecurringLine[];
  recurringSubtotal: number;
  recurringGst: number;
  recurringTotal: number;
  oneTimeLines: OneTimeLine[];
  oneTimeSubtotal: number;
  oneTimeGst: number;
  oneTimeTotal: number;
  firstInvoiceTotal: number;
  monthlyEquivalent: number | null;
  offerApplied: boolean;
  offerSavings: number;
  yearlySavings: number | null;
  notes: string[];
}

export function computeCart(
  input: CartInput,
  foundingAvailable: boolean
): CartResult {
  if (
    !Array.isArray(input.branches) ||
    input.branches.length < 1 ||
    input.branches.length > LIMITS.maxBranches
  ) {
    throw new Error(`Branch count must be between 1 and ${LIMITS.maxBranches}.`);
  }

  if (
    !Number.isInteger(input.discoverCount) ||
    input.discoverCount < 0 ||
    input.discoverCount > input.branches.length
  ) {
    throw new Error('Discover website count cannot exceed number of branches.');
  }

  const { doctors, staff, storagePacks } = input.extras;
  for (const [key, val] of Object.entries({ doctors, staff, storagePacks })) {
    if (!Number.isInteger(val) || val < 0 || val > LIMITS.maxExtras) {
      throw new Error(`Extra "${key}" must be between 0 and ${LIMITS.maxExtras}.`);
    }
  }

  const mult = input.cycle === 'yearly' ? YEARLY_MONTHS_PAID : 1;
  const useOffer = input.founding && foundingAvailable;

  const recurringLines: RecurringLine[] = input.branches.map((plan, i) => {
    const regular = PLANS[plan].regular[Math.min(i, 2)];
    const isFounding = useOffer && i === 0;
    const unit = isFounding ? PLANS[plan].founding : regular;
    return {
      label: `Branch ${i + 1}: ${PLANS[plan].name}${isFounding ? ' (founding)' : ''}`,
      qty: 1,
      unit,
      amount: unit * mult,
      regularAmount: isFounding ? regular * mult : undefined,
    };
  });

  if (doctors > 0) {
    recurringLines.push({
      label: `Extra doctor${doctors > 1 ? 's' : ''}`,
      qty: doctors,
      unit: EXTRAS.doctor,
      amount: doctors * EXTRAS.doctor * mult,
    });
  }

  if (staff > 0) {
    recurringLines.push({
      label: `Extra staff login${staff > 1 ? 's' : ''}`,
      qty: staff,
      unit: EXTRAS.staff,
      amount: staff * EXTRAS.staff * mult,
    });
  }

  if (storagePacks > 0) {
    recurringLines.push({
      label: `Extra storage (${storagePacks * 50} GB)`,
      qty: storagePacks,
      unit: EXTRAS.storagePack50gb,
      amount: storagePacks * EXTRAS.storagePack50gb * mult,
    });
  }

  const recurringSubtotal = recurringLines.reduce((sum, l) => sum + l.amount, 0);
  const recurringGst = Math.round(recurringSubtotal * GST_RATE);
  const recurringTotal = recurringSubtotal + recurringGst;

  const oneTimeLines: OneTimeLine[] =
    input.discoverCount > 0
      ? [
          {
            label: 'Discover: website & Google profile',
            qty: input.discoverCount,
            unit: DISCOVER.buildOneTime,
            amount: input.discoverCount * DISCOVER.buildOneTime,
          },
        ]
      : [];

  const oneTimeSubtotal = oneTimeLines.reduce((sum, l) => sum + l.amount, 0);
  const oneTimeGst = Math.round(oneTimeSubtotal * GST_RATE);
  const oneTimeTotal = oneTimeSubtotal + oneTimeGst;

  const firstInvoiceTotal = recurringTotal + oneTimeTotal;
  const monthlyEquivalent =
    input.cycle === 'yearly' ? Math.round(recurringSubtotal / 12) : null;

  const offerSavings = recurringLines.reduce(
    (sum, l) => sum + (l.regularAmount !== undefined ? l.regularAmount - l.amount : 0),
    0
  );

  const yearlySavings =
    input.cycle === 'yearly'
      ? (recurringSubtotal / YEARLY_MONTHS_PAID) * 2
      : null;

  const notes: string[] = [];
  if (input.discoverCount > 0) {
    notes.push(
      'Discover includes 12 months free hosting & Google profile upkeep (then ₹499 + GST/month). Domain billed at cost yearly.'
    );
  }
  if (input.studioInterest) {
    notes.push('Studio: Custom price after a short chat (minimum 3 months).');
  }

  return {
    recurringLines,
    recurringSubtotal,
    recurringGst,
    recurringTotal,
    oneTimeLines,
    oneTimeSubtotal,
    oneTimeGst,
    oneTimeTotal,
    firstInvoiceTotal,
    monthlyEquivalent,
    offerApplied: useOffer,
    offerSavings,
    yearlySavings,
    notes,
  };
}
