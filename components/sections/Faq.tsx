'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { track } from '@vercel/analytics';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';

const FAQ_ITEMS = [
  {
    q: 'Is Svastha One software or an agency?',
    a: 'Software. The product does the recurring work, so we don’t need a person for each clinic. We do the setup for you.',
  },
  {
    q: 'Do you take a commission on patients?',
    a: 'No. Never. You pay one flat monthly fee per branch.',
  },
  {
    q: 'What happens to my existing data?',
    a: 'We move what your old software lets us export, up to about 3,000 patients, free. Bigger or messier data is quoted separately. Some old software locks data in, so we confirm what’s possible before we start.',
  },
  {
    q: 'How do WhatsApp messages work, and what do they cost?',
    a: 'Each branch includes 1,000 WhatsApp messages a month. After that, you pay a small per-message rate. Reminder-type messages are cheaper than promotional-type messages. We’ll show the rates before you start.',
  },
  {
    q: 'Does the receptionist give medical advice?',
    a: 'No. It answers timings, fees and bookings, and hands everything else to your staff.',
  },
  {
    q: 'Can I cancel?',
    a: 'There’s a 3-month minimum. After that, cancel any time. If you pay yearly, you pay for 10 months and get 12.',
  },
  {
    q: 'What is the founding clinic offer?',
    a: 'The first 10 clinics get a lower price on their first branch, locked for 12 months. We confirm availability when you send your plan.',
  },
  {
    q: 'Is GST included?',
    a: 'Prices are shown before GST and with 18% GST, so you always see both.',
  },
  {
    q: 'Can I use different plans for different branches?',
    a: 'Yes. Choose Core or Retain for each branch in the cart.',
  },
  {
    q: "Is my patients' data safe?",
    a: 'We collect only what’s needed, ask for patient consent, store data securely, and let you download it.',
  },
  {
    q: 'Can I try it first?',
    a: 'Yes. 14 days free, with sample data. We move your real data only after you decide to go ahead.',
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (idx: number, q: string) => {
    const next = openIndex === idx ? null : idx;
    setOpenIndex(next);
    if (next !== null) {
      track('faq_opened', { question: q });
    }
  };

  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-24 2xl:py-36">
      <div className="mx-auto max-w-[900px] 2xl:max-w-4xl px-[clamp(1rem,4vw,4rem)]">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
            Common questions
          </h2>
        </Reveal>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;
            return (
              <Reveal key={item.q} delay={idx * 0.03}>
                <motion.div
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.92)' }}
                  transition={{ duration: 0.15 }}
                >
                  <GlassCard className="overflow-hidden rounded-[20px]">
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(idx, item.q)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-bold text-[var(--ink)] hover:text-[var(--primary)] cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[var(--muted)] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[var(--primary)]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          key="answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 text-sm leading-relaxed text-[var(--ink-2)]">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </GlassCard>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
