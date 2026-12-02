'use client';

import type { Cycle } from '@/lib/pricing';
import { NeuToggle } from '@/components/ui/NeuToggle';

interface CycleToggleProps {
  cycle: Cycle;
  onChange: (next: Cycle) => void;
}

export function CycleToggle({ cycle, onChange }: CycleToggleProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-base font-bold text-[var(--ink)]">
          Billing cycle
        </h3>
        <p className="mt-0.5 text-xs text-[var(--ink-2)]">
          Pay monthly or yearly upfront for 2 months free.
        </p>
      </div>

      <NeuToggle
        name="billing-cycle"
        ariaLabel="Billing cycle"
        value={cycle}
        onChange={onChange}
        options={[
          { value: 'monthly', label: 'Monthly' },
          { value: 'yearly', label: 'Yearly', badge: 'Pay 10, get 12' },
        ]}
      />
    </div>
  );
}
