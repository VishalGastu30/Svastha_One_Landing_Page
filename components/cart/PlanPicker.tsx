'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { GST_RATE, PLANS } from '@/lib/pricing.config';
import type { PlanId } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { Badge } from '@/components/ui/Badge';
import { NeuButton } from '@/components/ui/NeuButton';

interface PlanPickerProps {
  branches: PlanId[];
  foundingApplied: boolean;
  onSelectPlan: (branchIndex: number, plan: PlanId) => void;
  onApplyAllRetain: () => void;
}

const PLAN_BULLETS: Record<PlanId, string[]> = {
  core: [
    'Booking, queue, patient records & dentist notes',
    'Billing, expenses & multi-branch owner dashboard',
    'WhatsApp appointment confirmation & reminder',
  ],
  retain: [
    'Everything in Core, plus multi-visit follow-ups & recalls',
    '"Call today" list & WhatsApp text receptionist',
    'After-treatment message & recovered-revenue report',
  ],
};

const CORE_COMPARISON = [
  ['Booking & queue', 'Front desk books patients and sees who is waiting and next.'],
  ['Records', 'Patient details, visit history and treatments in one place.'],
  ['Dentist module', 'Dentist sees today’s patients, adds notes and sets next visit date.'],
  ['Billing & expenses', 'Make bills, track income and spending, and see profit.'],
  ['Owner dashboard', 'See every branch in one login: patients, income, spending, profit.'],
  ['WhatsApp confirmation & reminder', 'Message on booking and the day before to reduce no-shows.'],
  ['Setup & data move', 'We set everything up and move up to ~3,000 patients for free.'],
];

const RETAIN_COMPARISON = [
  ['Follow-ups for multi-visit treatments', 'Remind patients before each next visit (e.g., root canal).'],
  ['Check-up & cleaning recalls', 'Remind patients when their 6-month cleaning or check-up is due.'],
  ['"Call today" list', 'Patients who did not reply or visit appear on a prioritised call list.'],
  ['After-treatment message', 'Message 1–2 days later: "Any pain or swelling?" Bad replies alert staff.'],
  ['WhatsApp text receptionist', 'Answers timings, fees and bookings only (never medical advice).'],
  ['Recovered-revenue report', 'Shows how many patients came back after a reminder and the revenue from that.'],
];

export function PlanPicker({
  branches,
  foundingApplied,
  onSelectPlan,
  onApplyAllRetain,
}: PlanPickerProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const handleClick = (e: MouseEvent) => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width;
      if (!inside) setDrawerOpen(false);
    };

    dialog.addEventListener('click', handleClick);
    return () => dialog.removeEventListener('click', handleClick);
  }, []);

  const allRetain = branches.every((p) => p === 'retain');

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold text-[var(--ink)]">
            Plan per branch
          </h3>
          <p className="mt-0.5 text-sm text-[var(--ink-2)]">
            Choose Core or Retain for each branch.{' '}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="font-semibold text-[var(--primary)] underline underline-offset-4 hover:text-[var(--primary-hover)] cursor-pointer"
            >
              See everything included
            </button>
          </p>
        </div>

        {branches.length > 1 && !allRetain && (
          <NeuButton variant="ghost" size="sm" onClick={onApplyAllRetain}>
            Apply Retain to all branches
          </NeuButton>
        )}
      </div>

      <div className="mt-4 space-y-5">
        {branches.map((selectedPlan, idx) => {
          const isFirstWithOffer = idx === 0 && foundingApplied;
          const branchLabel =
            idx === 0
              ? 'Branch 1'
              : idx === 1
                ? 'Branch 2 (2nd branch discount)'
                : `Branch ${idx + 1} (3rd+ branch discount)`;

          return (
            <div key={idx} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--ink-2)]">
                  {branchLabel}
                </span>
                {isFirstWithOffer && (
                  <Badge tone="offer">Founding offer applied</Badge>
                )}
              </div>

              <div
                role="radiogroup"
                aria-label={`Plan for Branch ${idx + 1}`}
                className="grid gap-3.5 sm:grid-cols-2"
              >
                {(['core', 'retain'] as const).map((planId) => {
                  const isSelected = selectedPlan === planId;
                  const regular = PLANS[planId].regular[Math.min(idx, 2)];
                  const price = isFirstWithOffer
                    ? PLANS[planId].founding
                    : regular;
                  const withGst = price + Math.round(price * GST_RATE);

                  return (
                    <label
                      key={planId}
                      className={`relative flex cursor-pointer flex-col rounded-[10px] border p-5 transition-all duration-150 ${
                        isSelected
                          ? 'border-[1.5px] border-[var(--primary)] bg-[var(--primary-soft)]/50 shadow-xs'
                          : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`branch-plan-${idx}`}
                        value={planId}
                        checked={isSelected}
                        onChange={() => onSelectPlan(idx, planId)}
                        className="sr-only appearance-none"
                      />

                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                                : 'border-[var(--line-strong)] bg-[var(--surface)]'
                            }`}
                          >
                            {isSelected && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span className="text-base font-bold text-[var(--ink)]">
                            {PLANS[planId].name}
                          </span>
                        </div>
                        {planId === 'retain' && (
                          <Badge tone="primary">Recommended</Badge>
                        )}
                      </div>

                      <div className="mt-3.5 flex items-baseline gap-2">
                        <span className="tabular-nums text-2xl font-bold text-[var(--ink)]">
                          {formatINR(price)}
                        </span>
                        {isFirstWithOffer && (
                          <span className="tabular-nums text-sm text-[var(--muted)] line-through">
                            {formatINR(regular)}
                          </span>
                        )}
                        <span className="text-xs font-medium text-[var(--muted)]">
                          / month + GST
                        </span>
                      </div>
                      <p className="tabular-nums mt-0.5 text-xs text-[var(--muted)]">
                        {formatINR(withGst)} with 18% GST
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[var(--line)] pt-3.5 text-xs text-[var(--ink-2)]">
                        {PLAN_BULLETS[planId].map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--primary)]"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="comparison-dialog-title"
        onClose={() => setDrawerOpen(false)}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="w-[min(94vw,760px)] rounded-[10px]"
      >
        <div className="max-h-[85dvh] overflow-y-auto rounded-[10px] border border-[var(--line-strong)] bg-[var(--surface)] p-6 shadow-2xl sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
            <div>
              <h1
                id="comparison-dialog-title"
                className="text-2xl font-semibold text-[var(--ink)] sm:text-3xl"
              >
                Core vs Retain — Everything included
              </h1>
              <p className="mt-1 text-sm text-[var(--ink-2)]">
                Per branch limits: 5 staff logins, 2 doctors, 50 GB storage, 1,000 WhatsApp messages/month.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close comparison"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-5">
              <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                Core (Daily clinic operations)
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                {CORE_COMPARISON.map(([title, desc]) => (
                  <div key={title} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[var(--ink)]">{title}</dt>
                      <dd className="mt-0.5 text-xs leading-relaxed text-[var(--ink-2)]">{desc}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)]/60 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                  Retain (Everything in Core +)
                </h2>
                <Badge tone="primary">Recommended</Badge>
              </div>
              <dl className="mt-4 space-y-4 text-sm">
                {RETAIN_COMPARISON.map(([title, desc]) => (
                  <div key={title} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[var(--ink)]">{title}</dt>
                      <dd className="mt-0.5 text-xs leading-relaxed text-[var(--ink-2)]">{desc}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <p className="mt-4 border-t border-[var(--line)] pt-4 text-xs font-medium text-[var(--muted)]">
                Fair-use limit: 300 receptionist chats/month per Retain branch.
              </p>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <NeuButton onClick={() => setDrawerOpen(false)} size="sm">
              Done
            </NeuButton>
          </div>
        </div>
      </dialog>
    </div>
  );
}
