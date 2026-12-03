'use client';

import { Minus, Plus } from 'lucide-react';

interface NeuStepperProps {
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  label: string;
  unitLabel?: string;
}

export function NeuStepper({
  value,
  min,
  max,
  onChange,
  label,
  unitLabel,
}: NeuStepperProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <div className="inline-flex items-center rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] p-1">
      <button
        type="button"
        onClick={() => canDecrement && onChange(value - 1)}
        disabled={!canDecrement}
        aria-label={`Decrease ${label}`}
        className="flex h-9 w-9 items-center justify-center rounded-[4px] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="min-w-[4.25rem] px-2 text-center">
        <span
          className="tabular-nums text-base font-bold text-[var(--ink)]"
          aria-live="polite"
        >
          {value}
        </span>
        {unitLabel && (
          <span className="ml-1 text-xs font-medium text-[var(--muted)]">
            {unitLabel}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => canIncrement && onChange(value + 1)}
        disabled={!canIncrement}
        aria-label={`Increase ${label}`}
        className="flex h-9 w-9 items-center justify-center rounded-[4px] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
