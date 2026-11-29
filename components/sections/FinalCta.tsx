'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, Calendar, MessageCircle, Receipt } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { NeuButton } from '@/components/ui/NeuButton';

const PRODUCT_ICONS = [
  { icon: Calendar, label: 'Booking & queue' },
  { icon: MessageCircle, label: 'WhatsApp follow-ups' },
  { icon: Receipt, label: 'Billing' },
  { icon: BarChart3, label: 'Recovered revenue' },
];

export function FinalCta() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="py-12 sm:py-20 2xl:py-28">
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard
            strong
            className="relative overflow-hidden border-[var(--primary)]/20 bg-gradient-to-br from-white/90 via-white/80 to-[var(--primary-soft)]/50 px-6 py-12 text-center sm:px-12 sm:py-16"
          >
            <div className="mx-auto flex items-center justify-center gap-3">
              {PRODUCT_ICONS.map(({ icon: Icon, label }, idx) => (
                <motion.span
                  key={label}
                  title={label}
                  initial={reducedMotion ? false : { scale: 0.7, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          type: 'spring',
                          stiffness: 380,
                          damping: 18,
                          delay: 0.1 + idx * 0.06,
                        }
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 border border-[var(--line)] text-[var(--primary)] shadow-sm"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              ))}
            </div>

            <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
              Ready to stop losing follow-ups?
            </h2>

            <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="#pricing">
                <NeuButton size="lg">Yes, show me my plan</NeuButton>
              </a>
              <a
                href="#contact"
                className="text-sm font-semibold text-[var(--ink-2)] underline underline-offset-4 hover:text-[var(--primary)]"
              >
                Or talk to us first
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
