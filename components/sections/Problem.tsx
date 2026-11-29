'use client';

import React, { useRef } from 'react';
import { ArrowDown, CalendarX2, FileSpreadsheet, Stethoscope } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';

const PROBLEMS = [
  {
    icon: Stethoscope,
    title: 'The root canal that stops at visit one',
    body: "Treatments with two or three visits often stop after the first. The patient doesn't return, the treatment stays unfinished, and nobody at the front desk notices until it's too late.",
    direction: 'left' as const,
  },
  {
    icon: CalendarX2,
    title: 'The six-month cleaning nobody reminds',
    body: 'Recalls depend on someone remembering. Busy weeks pass, the list gets skipped, and patients come back years later with a bigger problem.',
    direction: 'up' as const,
  },
  {
    icon: FileSpreadsheet,
    title: 'A front desk juggling five things',
    body: "Phone calls, a paper register, prescriptions in WhatsApp photos, bills on a calculator. Records are everywhere, and you can't see how the clinic is really doing.",
    direction: 'right' as const,
  },
];

const MANIFESTO_WORDS = [
  'You',
  'became',
  'a',
  'dentist',
  'to',
  'treat',
  'patients,',
  'not',
  'to',
  'chase',
  'them.',
];

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

export function Problem() {
  const reducedMotion = useReducedMotion();
  const manifestoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 0.9', 'center 0.52'],
  });

  return (
    <section className="py-16 sm:py-24 lg:py-28 2xl:py-36">
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
            Sound familiar?
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PROBLEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.08} direction={item.direction}>
                <GlassCard hoverLift className="flex h-full flex-col p-6 sm:p-7">
                  <Icon
                    className="h-6 w-6 text-[var(--primary)]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-lg font-bold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-2)]">
                    {item.body}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        {/* Scroll-lit editorial pivot statement (Hustla-inspired) */}
        <div ref={manifestoRef} className="mx-auto mt-16 max-w-3xl text-center">
          <p
            className="text-2xl font-bold leading-snug text-[var(--ink)] sm:text-3xl lg:text-4xl"
            style={{ fontFamily: 'var(--font-manrope)' }}
          >
            {reducedMotion
              ? MANIFESTO_WORDS.join(' ')
              : MANIFESTO_WORDS.map((word, idx) => {
                  const start = idx / MANIFESTO_WORDS.length;
                  const end = (idx + 1) / MANIFESTO_WORDS.length;
                  return (
                    <ScrollWord
                      key={`${word}-${idx}`}
                      word={word}
                      progress={scrollYProgress}
                      range={[start * 0.85, Math.min(1, end * 0.85 + 0.15)]}
                    />
                  );
                })}
          </p>
          <Reveal delay={0.12}>
            <a
              href="#walkthrough"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              <span>Here&apos;s what changes.</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
