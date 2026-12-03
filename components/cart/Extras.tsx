'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EXTRAS, LIMITS } from '@/lib/pricing.config';
import { formatINR } from '@/lib/format';
import { NeuStepper } from '@/components/ui/NeuStepper';

interface ExtrasProps {
  extras: {
    doctors: number;
    staff: number;
    storagePacks: number;
  };
  onChange: (next: { doctors: number; staff: number; storagePacks: number }) => void;
}

export function Extras({ extras, onChange }: ExtrasProps) {
  const [open, setOpen] = useState(false);

  const totalCount = extras.doctors + extras.staff + extras.storagePacks;

  return (
    <div className="overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--surface)]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="extras-accordion-panel"
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[var(--bg)] cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-bold text-[var(--ink)] sm:text-base">
            Need higher clinic limits? Add extra capacity
          </span>
          {totalCount > 0 && (
            <span className="rounded-[4px] bg-[var(--primary-soft)] px-2.5 py-0.5 font-mono-num text-xs font-semibold text-[var(--primary)]">
              {totalCount} selected
            </span>
          )}
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-200 ${
            open ? 'rotate-180 text-[var(--primary)]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        id="extras-accordion-panel"
        hidden={!open}
        className="divide-y divide-[var(--line)] border-t border-[var(--line)] bg-[var(--bg)]/50 px-5"
      >
        <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--ink)]">Extra doctors</p>
            <p className="text-xs text-[var(--ink-2)]">
              {formatINR(EXTRAS.doctor)} + GST a month each (beyond 2 per branch)
            </p>
          </div>
          <NeuStepper
            value={extras.doctors}
            min={0}
            max={LIMITS.maxExtras}
            onChange={(doctors) => onChange({ ...extras, doctors })}
            label="extra doctors"
          />
        </div>

        <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--ink)]">Extra staff logins</p>
            <p className="text-xs text-[var(--ink-2)]">
              {formatINR(EXTRAS.staff)} + GST a month each (beyond 5 per branch)
            </p>
          </div>
          <NeuStepper
            value={extras.staff}
            min={0}
            max={LIMITS.maxExtras}
            onChange={(staff) => onChange({ ...extras, staff })}
            label="extra staff logins"
          />
        </div>

        <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--ink)]">Extra storage (50 GB packs)</p>
            <p className="text-xs text-[var(--ink-2)]">
              {formatINR(EXTRAS.storagePack50gb)} + GST a month per 50 GB
            </p>
          </div>
          <NeuStepper
            value={extras.storagePacks}
            min={0}
            max={LIMITS.maxExtras}
            onChange={(storagePacks) => onChange({ ...extras, storagePacks })}
            label="extra 50 GB storage packs"
          />
        </div>

        <p className="py-3.5 text-xs text-[var(--muted)]">
          WhatsApp messages beyond 1,000 a month are billed at a small per-message rate.
        </p>
      </div>
    </div>
  );
}
