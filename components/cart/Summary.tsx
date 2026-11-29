'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Lock, Info } from 'lucide-react';
import type { CartResult } from '@/lib/pricing';
import { FOUNDING } from '@/lib/pricing.config';
import { formatINR } from '@/lib/format';
import { NeuButton } from '@/components/ui/NeuButton';

/** Cream paper colour — used both on the div and in the SVG fill */
const PAPER = '#FEFDFB';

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
    const duration = 400;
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
    <div
      className="sticky top-24"
      style={{
        filter:
          'drop-shadow(0 4px 20px rgba(0,0,0,0.11)) drop-shadow(0 1px 3px rgba(0,0,0,0.07))',
      }}
    >
      {/* ── Receipt paper body ── */}
      <div
        className="relative rounded-t-[6px]"
        style={{ backgroundColor: PAPER }}
      >
        {/* ── Content ── */}
        <div className="px-5 pb-5 pt-5">

          {/* Header */}
          <div className="border-b-2 border-dashed border-slate-200 pb-3 text-center">
            <p className="font-black uppercase tracking-[0.3em] text-slate-700" style={{ fontSize: '11px' }}>
              Svastha One
            </p>
            <p className="mt-0.5 font-semibold uppercase tracking-widest text-slate-400" style={{ fontSize: '9px' }}>
              Plan Estimate
            </p>
            <p className="mt-1 text-slate-400" style={{ fontSize: '9px' }}>
              {new Date().toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>

          {/* Edit link */}
          <div className="mt-2 flex justify-end">
            <a
              href="#pricing"
              className="font-medium uppercase tracking-wider text-slate-400 transition-colors hover:text-[var(--primary)] underline underline-offset-2"
              style={{ fontSize: '9px' }}
            >
              ✎ Edit on the left
            </a>
          </div>

          {/* ── Recurring line items ── */}
          <div className="mt-2.5">
            <p
              className="mb-2 font-bold uppercase tracking-wider text-slate-400"
              style={{ fontSize: '9px' }}
            >
              {cycle === 'yearly' ? 'Annual recurring' : 'Monthly recurring'}
            </p>

            <div className="space-y-2">
              {recurringLines.map((line) => (
                <div
                  key={line.label}
                  className="flex items-baseline justify-between gap-2 border-b border-dotted border-slate-200 pb-1.5"
                >
                  <span className="max-w-[55%] text-xs leading-tight text-slate-600">
                    {line.label}
                  </span>
                  <div className="flex items-baseline gap-1.5 text-right">
                    {line.regularAmount !== undefined && (
                      <span className="font-mono tabular-nums text-slate-400 line-through" style={{ fontSize: '10px' }}>
                        {formatINR(line.regularAmount)}
                      </span>
                    )}
                    <span className="font-mono text-xs font-semibold tabular-nums text-slate-800">
                      {formatINR(line.amount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subtotals */}
          <div className="mt-3 space-y-1 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">{formatINR(recurringSubtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>GST @ 18%</span>
              <span className="font-mono tabular-nums">{formatINR(recurringGst)}</span>
            </div>
          </div>

          {/* Total per cycle */}
          <div className="mt-2.5 border-t-2 border-slate-700 pt-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-black uppercase tracking-wide text-slate-800">
                {cycle === 'yearly' ? 'Per year' : 'Per month'}
              </span>
              <span
                aria-live="polite"
                aria-atomic="true"
                className="font-mono text-xl font-black tabular-nums text-slate-900"
              >
                <AnimatedAmount value={recurringTotal} />
              </span>
            </div>
            {monthlyEquivalent !== null && (
              <p
                className="mt-0.5 text-right font-mono text-slate-400"
                style={{ fontSize: '10px' }}
              >
                ≈ {formatINR(monthlyEquivalent)} / month
              </p>
            )}
          </div>

          {/* ── One-time section ── */}
          {oneTimeLines.length > 0 && (
            <div className="mt-3 border-t border-dashed border-slate-200 pt-3">
              <p
                className="mb-2 font-bold uppercase tracking-wider text-slate-400"
                style={{ fontSize: '9px' }}
              >
                One-time
              </p>
              <div className="space-y-1.5">
                {oneTimeLines.map((line) => (
                  <div
                    key={line.label}
                    className="flex justify-between text-xs"
                  >
                    <span className="text-slate-600">{line.label}</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-800">
                      {formatINR(line.amount)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between text-xs text-slate-500">
                  <span>GST @ 18%</span>
                  <span className="font-mono tabular-nums">{formatINR(oneTimeGst)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-1.5 text-xs font-semibold text-slate-700">
                  <span>One-time total</span>
                  <span className="font-mono tabular-nums">{formatINR(oneTimeTotal)}</span>
                </div>
              </div>
            </div>
          )}

          {/* ── First invoice total ── */}
          <div className="mt-4 border-t-2 border-dashed border-slate-700 pt-4">
            <p
              className="font-bold uppercase tracking-widest text-slate-500"
              style={{ fontSize: '9px' }}
            >
              Estimated first invoice
            </p>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span
                aria-live="polite"
                aria-atomic="true"
                className="font-mono text-3xl font-black tabular-nums text-slate-900"
              >
                <AnimatedAmount value={firstInvoiceTotal} />
              </span>
              <span
                className="uppercase tracking-wider text-slate-400"
                style={{ fontSize: '9px' }}
              >
                incl. GST
              </span>
            </div>
          </div>

          {/* Founding offer chip */}
          {offerApplied && foundingAvailable && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 rounded border border-amber-200 bg-amber-50 px-3 py-2.5"
            >
              <p className="text-xs font-bold text-amber-700">
                Founding offer — save{' '}
                <span className="tabular-nums">{formatINR(offerSavings)}</span>
              </p>
              <p className="mt-0.5 text-amber-600" style={{ fontSize: '10px' }}>
                {spotsLeft} of {FOUNDING.totalSpots} spots · confirmed on reply
              </p>
            </motion.div>
          )}

          {/* Yearly savings chip */}
          {yearlySavings !== null && yearlySavings > 0 && (
            <div className="mt-2 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
              Yearly saving:{' '}
              <span className="font-mono tabular-nums">{formatINR(yearlySavings)}</span>
            </div>
          )}

          {/* Notes */}
          {notes.length > 0 && (
            <div className="mt-3 space-y-1 border-t border-dashed border-slate-200 pt-3">
              {notes.map((note) => (
                <div
                  key={note}
                  className="flex gap-1.5 text-slate-400"
                  style={{ fontSize: '10px' }}
                >
                  <Info
                    className="mt-0.5 h-3 w-3 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          )}

          {/* Fine print */}
          <div className="my-4 border-t border-dashed border-slate-200" />
          <p
            className="text-center uppercase leading-relaxed tracking-wide text-slate-400"
            style={{ fontSize: '9px' }}
          >
            14-day free trial · 3-month min · cancel anytime
          </p>

          {/* CTA */}
          <div className="mt-4 space-y-2.5">
            <NeuButton className="w-full" size="lg" onClick={onCheckout}>
              <Lock className="h-4 w-4" aria-hidden="true" />
              Send my plan
            </NeuButton>
            <p
              className="text-center text-slate-400"
              style={{ fontSize: '10px' }}
            >
              ⓘ Request only — not a payment.{' '}
              <a
                href="#contact"
                className="underline underline-offset-2 transition-colors hover:text-slate-600"
              >
                Questions?
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* ── Zig-zag torn bottom ──
          Comb shape: flat base at y=12, teeth pointing down to y=24.
          40 half-steps = 20 teeth across a 400-unit viewBox.           */}
      <svg
        viewBox="0 0 400 24"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full -mt-px"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d={[
            'M0,0 H400 V12',
            'L390,24 L380,12 L370,24 L360,12 L350,24 L340,12 L330,24 L320,12',
            'L310,24 L300,12 L290,24 L280,12 L270,24 L260,12 L250,24 L240,12',
            'L230,24 L220,12 L210,24 L200,12 L190,24 L180,12 L170,24 L160,12',
            'L150,24 L140,12 L130,24 L120,12 L110,24 L100,12 L90,24  L80,12',
            'L70,24  L60,12  L50,24  L40,12  L30,24  L20,12  L10,24  L0,12',
            'V0 Z',
          ].join(' ')}
          fill={PAPER}
        />
      </svg>
    </div>
  );
}
