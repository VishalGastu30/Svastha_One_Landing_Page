'use client';

import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { track } from '@vercel/analytics';
import { Reveal } from '@/components/ui/Reveal';
import { CATEGORIES, FAQ_ITEMS, type FaqCategory } from '@/lib/faq';

export function Faq() {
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
    <section
      id="faq"
      className="scroll-mt-20 border-t border-[var(--line)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <div className="grid gap-10 md:grid-cols-12 lg:gap-16">
          {/* Sticky Left Column */}
          <div className="md:col-span-5 lg:col-span-4 md:sticky md:top-28 md:self-start">
            <Reveal>
              <p className="eyebrow">FAQ</p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--ink)] sm:text-4xl lg:text-[42px]">
                Common questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)] sm:text-base">
                Straight answers about setup, data migration, GST, and what our
                software does and does not do.
              </p>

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
                      className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111413] text-white shadow-xs'
                          : 'border border-[rgba(17,20,19,0.12)] bg-white/86 text-[var(--ink-2)] hover:border-[#111413] hover:text-[#111413]'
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
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4"
                >
                  <span>Talk to our team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: DentRa Glassmorphic Accordion (CSS grid transition, zero layout thrash) */}
          <div className="md:col-span-7 lg:col-span-8">
            <div className="space-y-2">
              {visibleItems.map((item, idx) => {
                const isOpen = openQuestion === item.q;
                const panelId = `faq-panel-${idx}`;
                const btnId = `faq-btn-${idx}`;

                return (
                  <div
                    key={item.q}
                    className={`rounded-[20px] transition-[background-color,box-shadow,border-color] duration-200 ${
                      isOpen
                        ? 'glass px-5 py-1 sm:px-6'
                        : 'border border-transparent px-3 hover:bg-white/60 sm:px-5'
                    }`}
                  >
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.q)}
                        className="flex min-h-[58px] w-full items-center justify-between gap-4 py-4 text-left text-base font-bold text-[var(--ink)] transition-colors hover:text-[var(--primary)] cursor-pointer"
                      >
                        <span className="pr-2">{item.q}</span>
                        <span
                          aria-hidden="true"
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                            isOpen
                              ? 'rotate-45 border-[#111413] bg-[#111413] text-white'
                              : 'border-[rgba(17,20,19,0.12)] bg-white text-[var(--muted)]'
                          }`}
                        >
                          <Plus className="h-4 w-4 stroke-[2]" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      data-open={isOpen ? 'true' : 'false'}
                      className="faq-accordion"
                    >
                      <div>
                        <div className="pb-5 pr-8 text-sm leading-relaxed text-[var(--ink-2)] sm:text-[15px]">
                          {item.a}
                        </div>
                      </div>
                    </div>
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
