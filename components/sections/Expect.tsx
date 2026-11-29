'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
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
  const reducedMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncScrollState = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollPrev(scrollLeft > 8);
    setCanScrollNext(scrollLeft < maxScroll - 8);
    setScrollRatio(maxScroll > 0 ? Math.min(1, Math.max(0, scrollLeft / maxScroll)) : 1);

    if (maxScroll > 0 && scrollLeft >= maxScroll - 8) {
      setActiveIndex(STAGES.length - 1);
      return;
    }

    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length === 0) return;
    let closestIdx = 0;
    let minDist = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft - 24 - scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState, { passive: true });
    return () => window.removeEventListener('resize', syncScrollState);
  }, [syncScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const firstCard = el.children[0] as HTMLElement | undefined;
    const stepSize = firstCard ? firstCard.offsetWidth + 20 : 380;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const target =
      direction === 1
        ? Math.min(maxScroll, el.scrollLeft + stepSize)
        : Math.max(0, el.scrollLeft - stepSize);

    el.scrollTo({
      left: target,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  // Continuous honest progress bar: 25% baseline at start -> 100% when scrolled cleanly to the end
  const progressWidthPct = 25 + scrollRatio * 75;

  return (
    <section className="py-16 sm:py-24 lg:py-28 2xl:py-36">
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                Clinic timeline
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
                What to expect
              </h2>
            </div>

            {/* Horizontal navigation controls + continuous honest scroll progress track */}
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2.5 mr-1"
              >
                <span className="font-mono text-[11px] font-semibold text-[var(--muted)] tabular-nums">
                  {!canScrollNext ? '04 / 04' : `${STAGES[activeIndex]?.code ?? '01'} / 04`}
                </span>
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200/90">
                  <div
                    className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-150 ease-out"
                    style={{ width: `${progressWidthPct}%` }}
                  />
                </div>
              </div>
              <button
                type="button"
                aria-label="Previous stage"
                disabled={!canScrollPrev}
                onClick={() => scrollByStep(-1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white/85 text-[var(--ink)] shadow-xs transition-all hover:border-[var(--primary)]/35 hover:text-[var(--primary)] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next stage"
                disabled={!canScrollNext}
                onClick={() => scrollByStep(1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white/85 text-[var(--ink)] shadow-xs transition-all hover:border-[var(--primary)]/35 hover:text-[var(--primary)] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Snap Rail — negative margin + generous px keeps Card 01's left shadow unclipped */}
        <div className="relative mt-8">
          <div
            ref={railRef}
            onScroll={syncScrollState}
            tabIndex={0}
            aria-label="Timeline stages carousel"
            style={{ scrollPaddingLeft: '24px' }}
            className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pt-3 pb-8 scroll-smooth"
          >
            {STAGES.map((stage, idx) => {
              const isHighlighted = !canScrollNext
                ? idx === STAGES.length - 1
                : activeIndex === idx;
              return (
                <div
                  key={stage.step}
                  className="relative w-[84%] shrink-0 snap-start sm:w-[370px] lg:w-[420px]"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <motion.span
                      initial={reducedMotion ? false : { scale: 0.75, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : {
                              type: 'spring',
                              stiffness: 340,
                              damping: 22,
                              delay: idx * 0.06,
                            }
                      }
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-xs font-extrabold transition-colors ${
                        isHighlighted
                          ? 'border-[var(--primary)] bg-[var(--primary)] text-white shadow-[0_0_0_4px_rgba(10,127,114,0.14)]'
                          : 'border-[var(--primary)]/25 bg-white text-[var(--primary)] shadow-xs'
                      }`}
                    >
                      {stage.code}
                    </motion.span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-gradient-to-r from-[var(--primary)]/30 to-[var(--line)]"
                    />
                  </div>

                  <GlassCard
                    strong={isHighlighted}
                    hoverLift
                    className={`flex h-[240px] flex-col p-6 transition-all duration-200 ${
                      isHighlighted ? 'border-[var(--primary)]/25' : ''
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                      {stage.step}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-[var(--ink)]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-2)]">
                      {stage.body}
                    </p>
                    <p className="mt-auto pt-4 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {stage.milestone}
                    </p>
                  </GlassCard>
                </div>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.18}>
          <div className="relative z-10 mt-2 pb-2 flex items-center gap-3 text-xs text-[var(--muted)]">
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
