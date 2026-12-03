'use client';

import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { track } from '@vercel/analytics';
import { Reveal } from '@/components/ui/Reveal';

import { CATEGORIES, FAQ_ITEMS, type FaqCategory } from '@/lib/faq';

export function Faq() {
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQ_ITEMS[0].q);

  const visibleItems =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const handleToggle = (question: string) => {
    const next = openQuestion === question ? null : question;
    setOpenQuestion(next);
    if (next !== null) {
      track('faq_opened', { question });
    }
  };

  const handleCategoryChange = (cat: FaqCategory) => {
    setSelectedCategory(cat);
    const firstMatch =
      cat === 'All'
        ? FAQ_ITEMS[0]?.q ?? null
        : FAQ_ITEMS.find((item) => item.category === cat)?.q ?? null;
    setOpenQuestion(firstMatch);
  };

  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-24 lg:py-28 2xl:py-36">
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        {/* Asymmetric Sticky Split (Promptwatch-inspired) */}
        <div className="grid gap-10 md:grid-cols-12 lg:gap-16">
          {/* Sticky Left Column */}
          <div className="md:col-span-5 lg:col-span-4 md:sticky md:top-28 md:self-start">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                FAQ
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
                Common questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)] sm:text-base">
                Straight answers about setup, data migration, GST, and what our software does and does not do.
              </p>

              {/* Topic Filter Pills */}
              <div
                role="group"
                aria-label="Filter questions by topic"
                className="mt-6 flex flex-wrap gap-2"
              >
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleCategoryChange(cat)}
                      className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[var(--primary)] text-white shadow-xs'
                          : 'border border-[var(--line)] bg-white/80 text-[var(--ink-2)] hover:border-[var(--primary)]/35 hover:text-[var(--ink)]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-[var(--line)] pt-5">
                <p className="text-xs font-medium text-[var(--muted)]">
                  Need a specific answer for your clinic?
                </p>
                <a
                  href="#contact"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary)] hover:underline underline-offset-4"
                >
                  <span>Talk to our team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Flat-to-Elevated Editorial Accordion */}
          <div className="md:col-span-7 lg:col-span-8">
            <div className="space-y-1">
              {visibleItems.map((item, idx) => {
                const isOpen = openQuestion === item.q;
                const panelId = `faq-panel-${idx}`;
                const btnId = `faq-btn-${idx}`;

                return (
                  <div
                    key={item.q}
                    className={`transition-all duration-300 ${
                      isOpen
                        ? 'my-2 rounded-2xl border border-transparent bg-white/95 px-5 py-1 shadow-[0_12px_34px_rgba(11,27,43,0.08)] ring-1 ring-[var(--primary)]/15 backdrop-blur-md sm:px-6'
                        : 'border-b border-[var(--line)] px-2 sm:px-4 hover:bg-white/45 rounded-xl'
                    }`}
                  >
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.q)}
                        className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-base font-bold text-[var(--ink)] transition-colors hover:text-[var(--primary)] cursor-pointer"
                      >
                        <span className="pr-2">{item.q}</span>
                        <span
                          aria-hidden="true"
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? 'rotate-45 border-[var(--primary)]/25 bg-[var(--primary-soft)] text-[var(--primary)]'
                              : 'border-[var(--line)] bg-white/80 text-[var(--muted)]'
                          }`}
                        >
                          <Plus className="h-4 w-4 stroke-[2.25]" />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          key="answer"
                          initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pr-8 text-sm leading-relaxed text-[var(--ink-2)] sm:text-[15px]">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
