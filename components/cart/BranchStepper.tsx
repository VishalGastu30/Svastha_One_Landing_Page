'use client';

import { LIMITS } from '@/lib/pricing.config';
import { NeuStepper } from '@/components/ui/NeuStepper';

interface BranchStepperProps {
  count: number;
  onChange: (next: number) => void;
}

export function BranchStepper({ count, onChange }: BranchStepperProps) {
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-[var(--ink)]">
            1. How many branches?
          </h3>
          <p className="mt-1 text-sm text-[var(--ink-2)]">
            Owner dashboard for all your branches is included.
          </p>
        </div>

        <NeuStepper
          value={count}
          min={1}
          max={LIMITS.maxBranches}
          onChange={onChange}
          label="number of branches"
          unitLabel={count === 1 ? 'branch' : 'branches'}
        />
      </div>

      {count >= LIMITS.maxBranches && (
        <p className="mt-3 text-sm font-medium text-[var(--offer)]">
          More than 10 branches?{' '}
          <a href="#contact" className="underline underline-offset-4 hover:text-[var(--ink)]">
            Talk to us for a custom price.
          </a>
        </p>
      )}
    </div>
  );
}
