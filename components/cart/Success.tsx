'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Printer } from 'lucide-react';
import { NeuButton } from '@/components/ui/NeuButton';

interface SuccessProps {
  mode: 'checkout' | 'contact';
  email: string;
  reference: string;
  onClose: () => void;
}

export function Success({ mode, email, reference, onClose }: SuccessProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="py-4 text-center sm:py-6">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary)]">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M5 13l4 4L19 7"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      <h2 className="mt-5 text-2xl font-extrabold text-[var(--ink)]">
        {mode === 'checkout' ? 'Your plan is on its way' : 'Message received'}
      </h2>

      <p className="mt-2 text-sm text-[var(--ink-2)]">
        We&apos;ve emailed a copy to <strong className="text-[var(--ink)]">{email}</strong>.
        Your reference is{' '}
        <span className="rounded-md bg-[var(--primary-soft)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--primary)]">
          {reference}
        </span>
        .
      </p>

      <div className="mt-6 rounded-[10px] border border-[var(--line)] bg-[var(--bg)] p-5 text-left">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
          What happens next
        </p>
        {mode === 'checkout' ? (
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--ink-2)]">
            {/* TODO(founders): Confirm {{RESPONSE_TIME}} (currently "one working day") */}
            <li>
              We&apos;ll reply within one working day to confirm your plan and
              your founding spot, if you chose it.
            </li>
            <li>We set up a 14-day free trial with sample data.</li>
            <li>When you&apos;re happy, we move your real data in.</li>
            <li>You get a GST invoice. Cancel any time after 3 months.</li>
          </ol>
        ) : (
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--ink-2)]">
            <li>We&apos;ll reply within one working day by email or WhatsApp.</li>
            <li>If you&apos;d like, we&apos;ll set up a 14-day free trial with sample data.</li>
          </ol>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <NeuButton onClick={onClose} size="md">
          Back to the page
        </NeuButton>
        {mode === 'checkout' && (
          <NeuButton
            variant="ghost"
            size="md"
            onClick={() => window.print()}
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Download my summary</span>
          </NeuButton>
        )}
      </div>
    </div>
  );
}
