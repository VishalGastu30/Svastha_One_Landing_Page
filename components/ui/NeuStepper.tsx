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
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={() => canDecrement && onChange(value - 1)}
        disabled={!canDecrement}
        aria-label={`Decrease ${label}`}
        className="neu flex h-11 w-11 items-center justify-center rounded-[12px] text-[var(--ink)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="min-w-[3.25rem] text-center">
        <span
          className="tabular-nums text-xl font-bold text-[var(--ink)]"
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
        className="neu flex h-11 w-11 items-center justify-center rounded-[12px] text-[var(--ink)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
