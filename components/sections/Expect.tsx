'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';

const STAGES = [
  {
    code: '01',
    step: 'Day 1',
    title: 'Quick win.',
    body: 'Your clinic is set up and your old data is moved in. The front desk books in minutes. Patients start getting confirmations and reminders.',
    milestone: 'Data import & front-desk go-live',
  },
  {
    code: '02',
    step: 'Month 1',
    title: 'A new habit.',
    body: 'Follow-ups run by themselves. Your "Call today" list tells staff exactly who to ring.',
    milestone: 'Automated daily queue & priority calls',
  },
  {
    code: '03',
    step: 'Month 3',
    title: 'Proof.',
    body: 'Your recovered-revenue report shows how many patients came back after a reminder.',
    milestone: 'Measured returned-patient revenue',
  },
  {
    code: '04',
    step: 'Month 6 and on',
    title: 'Advantage.',
    body: 'Recalls cycle around automatically. With Discover, new patients find a clean website and a correct Google profile.',
    milestone: 'Six-month hygiene loop in steady motion',
  },
];

export function Expect() {
  const [activeIdx, setActiveIdx] = useState(0);
  const reduced = useReducedMotion();

  return (
    <section className="border-t border-[var(--line)] bg-white/75 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">
              Clinic timeline
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--ink)] sm:text-4xl lg:text-[42px]">
              What to expect over your{' '}
              <span className="text-[var(--primary)]">first six months.</span>
            </h2>
          </div>
        </Reveal>

        {/* Clean 4-column milestone grid on desktop, horizontal snap swipe on mobile */}
        <div className="relative mt-10">
          {/* Desktop horizontal connector */}
          <div aria-hidden="true" className="hidden lg:block absolute top-5 left-5 right-5 h-px bg-[var(--line)]" />
          <motion.div
            aria-hidden="true"
            className="hidden lg:block absolute top-[19px] left-5 right-5 h-[3px] origin-left rounded-full bg-[#1EC98B]"
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />

          <div className="no-scrollbar -mx-4 flex items-stretch snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
            {STAGES.map((stage, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="group flex w-[82%] shrink-0 snap-start flex-col text-left sm:w-[46%] lg:w-auto cursor-pointer"
                >
                  <div className="relative mb-4 flex items-center gap-3">
                    <span
                      className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-mono-num text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#111413] bg-[#111413] text-white'
                          : 'border-[rgba(17,20,19,0.16)] bg-white text-[var(--ink)] group-hover:border-[#111413]'
                      }`}
                    >
                      {stage.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-[var(--line)] lg:hidden"
                    />
                  </div>

                  <div
                    className={`flex min-h-[230px] flex-1 flex-col rounded-[22px] border p-6 transition-[background-color,border-color,box-shadow] duration-150 ${
                      isSelected
                        ? 'border-white bg-[#E7F7EE]/85 shadow-[0_12px_30px_rgba(17,20,19,0.06)]'
                        : 'border-[var(--line)] bg-white/86 hover:border-[var(--line-strong)]'
                    }`}
                  >
                    <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                      {stage.step}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-[var(--ink)]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                      {stage.body}
                    </p>
                    <p className="mt-auto pt-4 font-mono-num text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                      {stage.milestone}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[var(--muted)]">
          Results vary by clinic. We don&apos;t promise specific numbers.
        </p>
      </div>
    </section>
  );
}
