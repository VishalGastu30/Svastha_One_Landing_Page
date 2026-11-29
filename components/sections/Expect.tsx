'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';

const STAGES = [
  {
    step: 'Day 1',
    title: 'Quick win.',
    body: 'Your clinic is set up and your old data is moved in. The front desk books in minutes. Patients start getting confirmations and reminders.',
  },
  {
    step: 'Month 1',
    title: 'A new habit.',
    body: 'Follow-ups run by themselves. Your "Call today" list tells staff exactly who to ring.',
  },
  {
    step: 'Month 3',
    title: 'Proof.',
    body: 'Your recovered-revenue report shows how many patients came back after a reminder.',
  },
  {
    step: 'Month 6 and on',
    title: 'Advantage.',
    body: 'Recalls cycle around automatically. With Discover, new patients find a clean website and a correct Google profile.',
  },
];

export function Expect() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 lg:py-28 2xl:py-36">
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
            What to expect
          </h2>
        </Reveal>

        <div className="relative mt-12">
          {/* Horizontal connector line on desktop */}
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left' }}
            className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-gradient-to-r from-[var(--primary)]/40 via-[var(--accent)]/30 to-[var(--primary)]/40"
          />

          <div className="grid gap-6 lg:grid-cols-4 2xl:gap-8">
            {STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.1} className="relative">
                {/* Node dot */}
                <div className="mb-4 flex items-center gap-3 lg:block">
                  <motion.span
                    initial={reducedMotion ? false : { scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            type: 'spring',
                            stiffness: 360,
                            damping: 20,
                            delay: idx * 0.1,
                          }
                    }
                    className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_0_0_4px_rgba(10,127,114,0.12)] border border-[var(--primary)]/30 text-xs font-extrabold text-[var(--primary)]"
                  >
                    0{idx + 1}
                  </motion.span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] lg:hidden">
                    {stage.step}
                  </span>
                </div>

                <GlassCard hoverLift className="p-6">
                  <p className="hidden lg:block text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                    {stage.step}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[var(--ink)]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                    {stage.body}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="relative z-10 mt-10 pb-2 flex items-center gap-3 text-xs text-[var(--muted)]">
            <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-[var(--line)]" />
            <p className="rounded-full border border-[var(--line)] bg-white/75 px-4 py-2 text-center shadow-xs">
              Results vary by clinic. We don&apos;t promise specific numbers.
            </p>
            <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-[var(--line)]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
