'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Copy, Info, Lock } from 'lucide-react';
import type { CartResult } from '@/lib/pricing';
import { FOUNDING } from '@/lib/pricing.config';
import { formatINR } from '@/lib/format';
import { NeuButton } from '@/components/ui/NeuButton';

function AnimatedAmount({ value }: { value: number }) {
  const reducedMotion = useReducedMotion();
  const prevRef = useRef(value);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reducedMotion || prevRef.current === value) {
      setDisplay(value);
      prevRef.current = value;
      return;
    }
    const start = prevRef.current;
    const diff = value - start;
    const duration = 350;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) requestAnimationFrame(tick);
      else prevRef.current = value;
    };

    requestAnimationFrame(tick);
  }, [value, reducedMotion]);

  return <span className="tabular-nums">{formatINR(display)}</span>;
}

interface SummaryProps {
  result: CartResult;
  foundingAvailable: boolean;
  cycle: 'monthly' | 'yearly';
  onCheckout: () => void;
  spotsLeft: number;
}

export function Summary({
  result,
  foundingAvailable,
  cycle,
  onCheckout,
  spotsLeft,
}: SummaryProps) {
  const [dateLabel, setDateLabel] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDateLabel(
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    );
  }, []);

  const copyPlanLink = async () => {
    try {
      const url = `${window.location.origin}${window.location.pathname}${window.location.search}#pricing`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const {
    recurringLines,
    recurringSubtotal,
    recurringGst,
    recurringTotal,
    oneTimeLines,
    oneTimeGst,
    oneTimeTotal,
    firstInvoiceTotal,
    monthlyEquivalent,
    offerApplied,
    offerSavings,
    yearlySavings,
    notes,
  } = result;

  return (
    <div className="sticky top-24 overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--surface)] shadow-[0_10px_30px_rgba(14,30,39,0.06)]">
      {/* Header Band */}
      <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--surface-muted)] px-6 py-4">
        <div>
          <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[var(--ink)]">
            Plan Estimate
          </p>
          <p className="font-mono-num mt-0.5 min-h-[16px] text-[11px] text-[var(--muted)]">
            {dateLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={copyPlanLink}
          className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--line-strong)]/60 bg-[var(--surface)] px-2.5 py-1.5 font-mono-num text-[11px] font-medium text-[var(--ink-2)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[var(--success)]" aria-hidden="true" />
              <span className="text-[var(--success)]">Copied link</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>Share link</span>
            </>
          )}
        </button>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Recurring lines */}
        <div>
          <p className="font-mono-num mb-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
            {cycle === 'yearly' ? 'Annual recurring' : 'Monthly recurring'}
          </p>

          <div className="space-y-2.5">
            {recurringLines.map((line) => (
              <div
                key={line.label}
                className="flex items-baseline justify-between gap-2 border-b border-dashed border-[var(--line)] pb-2"
              >
                <span className="max-w-[58%] text-sm leading-snug text-[var(--ink-2)]">
                  {line.label}
                </span>
                <div className="flex items-baseline gap-1.5 text-right">
                  {line.regularAmount !== undefined && (
                    <span className="tabular-nums text-xs text-[var(--muted)] line-through">
                      {formatINR(line.regularAmount)}
                    </span>
                  )}
                  <span className="tabular-nums text-sm font-semibold text-[var(--ink)]">
                    {formatINR(line.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GST breakdown */}
        <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-xs">
          <div className="flex justify-between text-[var(--ink-2)]">
            <span>Subtotal (before GST)</span>
            <span className="tabular-nums font-medium">{formatINR(recurringSubtotal)}</span>
          </div>
          <div className="mt-1.5 flex justify-between text-[var(--ink-2)]">
            <span>GST @ 18%</span>
            <span className="tabular-nums font-medium">{formatINR(recurringGst)}</span>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between border-t border-[var(--line)] pt-2.5">
            <span className="text-sm font-bold text-[var(--ink)]">
              {cycle === 'yearly' ? 'Total per year' : 'Total per month'}
            </span>
            <span
              aria-live="polite"
              aria-atomic="true"
              className="tabular-nums text-base font-bold text-[var(--ink)]"
            >
              <AnimatedAmount value={recurringTotal} />
            </span>
          </div>
          {monthlyEquivalent !== null && (
            <p className="tabular-nums mt-0.5 text-right text-[11px] text-[var(--muted)]">
              ≈ {formatINR(monthlyEquivalent)} / month incl. GST
            </p>
          )}
        </div>

        {/* One-time section */}
        {oneTimeLines.length > 0 && (
          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-xs">
            <p className="font-mono-num mb-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
              One-time setup
            </p>
            <div className="space-y-1.5">
              {oneTimeLines.map((line) => (
                <div key={line.label} className="flex justify-between text-[var(--ink-2)]">
                  <span>{line.label}</span>
                  <span className="tabular-nums font-semibold text-[var(--ink)]">
                    {formatINR(line.amount)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between text-[var(--ink-2)]">
                <span>GST @ 18%</span>
                <span className="tabular-nums">{formatINR(oneTimeGst)}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--line)] pt-2 font-bold text-[var(--ink)]">
                <span>One-time total (incl. GST)</span>
                <span className="tabular-nums">{formatINR(oneTimeTotal)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Prominent First Invoice Callout */}
        <div className="mt-4 rounded-[8px] border border-[var(--primary)]/25 bg-[var(--primary-soft)] p-4">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--primary)]">
                Estimated first invoice
              </p>
              <p className="text-[11px] text-[var(--ink-2)]">Includes 18% GST</p>
            </div>
            <span
              aria-live="polite"
              aria-atomic="true"
              className="tabular-nums text-2xl font-bold text-[var(--ink)] sm:text-3xl"
            >
              <AnimatedAmount value={firstInvoiceTotal} />
            </span>
          </div>
        </div>

        {/* Founding / Yearly savings */}
        {offerApplied && foundingAvailable && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-[8px] border border-[var(--offer)]/25 bg-[var(--offer-soft)] px-3.5 py-2.5"
          >
            <p className="text-xs font-bold text-[var(--offer)]">
              Founding offer — save{' '}
              <span className="tabular-nums">{formatINR(offerSavings)}</span>
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--offer)]/85">
              {spotsLeft} of {FOUNDING.totalSpots} spots · confirmed on reply
            </p>
          </motion.div>
        )}

        {yearlySavings !== null && yearlySavings > 0 && (
          <div className="mt-2.5 rounded-[8px] border border-[var(--success)]/25 bg-[var(--success-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--success)]">
            Yearly saving:{' '}
            <span className="tabular-nums">{formatINR(yearlySavings)}</span>
          </div>
        )}

        {/* Notes */}
        {notes.length > 0 && (
          <div className="mt-4 space-y-1.5 border-t border-[var(--line)] pt-3.5">
            {notes.map((note) => (
              <div key={note} className="flex gap-2 text-xs text-[var(--ink-2)]">
                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--primary)]"
                  aria-hidden="true"
                />
                <span>{note}</span>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-5 space-y-2.5 border-t border-[var(--line)] pt-5">
          <p className="text-center font-mono-num text-[10px] uppercase tracking-wider text-[var(--muted)]">
            14-day free trial · 3-month minimum · cancel anytime
          </p>

          <NeuButton className="w-full" size="lg" onClick={onCheckout}>
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>Send my plan</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NeuButton>

          <p className="text-center text-xs text-[var(--muted)]">
            This sends a request — not a payment.{' '}
            <a
              href="#contact"
              className="underline underline-offset-2 transition-colors hover:text-[var(--ink)]"
            >
              Questions?
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
