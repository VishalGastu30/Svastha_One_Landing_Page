'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  PhoneCall,
  IndianRupee,
  ShieldCheck,
  Sparkles,
  Calendar,
  MessageCircle,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { NeuButton } from '@/components/ui/NeuButton';
import { Badge } from '@/components/ui/Badge';

const TRUST_SIGNALS = [
  { icon: IndianRupee, text: 'Flat monthly fee' },
  { icon: ShieldCheck, text: 'No commission per patient' },
  { icon: Sparkles, text: 'Setup and data move included' },
  { icon: Clock, text: '14-day free trial' },
];

const HEADLINE_WORDS = ['Stop', 'losing', 'patients', 'between', 'visits.'];

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 2xl:pt-24 2xl:pb-32"
    >
      {/* Soft clinical wash + masked grid for depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 55% at 78% 38%, rgba(10,127,114,0.10), transparent 70%), radial-gradient(45% 45% at 8% 8%, rgba(125,211,252,0.18), transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(70% 70% at 60% 40%, #000, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(70% 70% at 60% 40%, #000, transparent 75%)',
          }}
        />
      </div>
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 2xl:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-6 2xl:col-span-7">
            <Badge tone="primary" className="mb-5">
              For dental clinics in India
            </Badge>

            <h1 id="hero-heading" className="text-[clamp(2.25rem,4.5vw,5.25rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
              {HEADLINE_WORDS.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.42,
                          delay: idx * 0.055,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="mr-[0.24em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-2)] sm:text-lg">
              Svastha One is the all-in-one front desk for your clinic: booking,
              records, billing and WhatsApp follow-ups in one place. We set it
              up and move your data for free.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <motion.a
                href="#pricing"
                animate={reducedMotion ? undefined : { scale: [1, 1.015, 1] }}
                transition={
                  reducedMotion
                    ? undefined
                    : { delay: 2, duration: 0.6, ease: 'easeInOut' }
                }
              >
                <NeuButton size="lg" className="w-full sm:w-auto">
                  Build your plan
                </NeuButton>
              </motion.a>
              <a href="#contact">
                <NeuButton variant="ghost" size="lg" className="w-full sm:w-auto">
                  Talk to us
                </NeuButton>
              </a>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {TRUST_SIGNALS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.text}
                    className="glass flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm font-medium text-[var(--ink-2)]"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--primary)]"
                      aria-hidden="true"
                    />
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column: Floating Clinic Dashboard Mockup */}
          <div className="relative lg:col-span-6 2xl:col-span-5 pb-4 sm:pb-[5.5rem]">
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -7, 0] }
              }
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 7, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }
              }
              style={{ willChange: 'transform' }}
              className="relative"
            >
              <GlassCard strong className="p-5 sm:p-6">
                {/* Header bar */}
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[var(--ink)]">
                        Front Desk · Branch 1
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        Today&apos;s queue &amp; follow-ups
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Sample data
                  </span>
                </div>

                {/* Today's Appointments */}
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Today&apos;s appointments
                  </p>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center justify-between rounded-xl bg-white/75 px-3.5 py-2.5 border border-[var(--line)]">
                      <div>
                        <p className="text-sm font-semibold text-[var(--ink)]">
                          Patient A · Root canal (Visit 2)
                        </p>
                        <p className="text-xs text-[var(--muted)]">10:30 AM · Confirmed on WhatsApp</p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/75 px-3.5 py-2.5 border border-[var(--line)]">
                      <div>
                        <p className="text-sm font-semibold text-[var(--ink)]">
                          Patient B · 6-month cleaning
                        </p>
                        <p className="text-xs text-[var(--muted)]">11:15 AM · Recall reminder</p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Call today + Recovered revenue split */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/80 p-3.5 border border-[var(--line)]">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-2)]">
                      <PhoneCall className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                      <span>Call today</span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                      Patient C
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      Crown fitting overdue · No reply
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[var(--primary-soft)]/75 p-3.5 border border-[var(--primary)]/15">
                    <p className="text-xs font-semibold text-[var(--primary)]">
                      Recovered revenue
                    </p>
                    <p className="tabular-nums mt-1.5 text-2xl font-extrabold text-[var(--ink)]">
                      ₹42,500
                    </p>
                    <p className="text-[11px] text-[var(--ink-2)]">
                      From returned patients (Sample data)
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Floating WhatsApp Reminder Phone Pill — separated so it never overlaps ₹42,500 or stutters */}
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -5, 0] }
              }
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 7, repeat: Infinity, repeatType: 'mirror', delay: 0.45, ease: 'easeInOut' }
              }
              style={{ willChange: 'transform' }}
              className="relative z-10 mt-4 sm:absolute sm:bottom-0 sm:right-2 sm:mt-0 sm:w-[295px]"
            >
              <GlassCard strong className="p-3.5 shadow-xl border-white">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--success)]/15 text-[var(--success)]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[var(--ink)]">WhatsApp Reminder</span>
                      <span className="text-[10px] text-[var(--muted)]">Sample</span>
                    </div>
                    <p className="mt-1 leading-snug text-[var(--ink-2)]">
                      &ldquo;Namaste, reminder for your Root Canal Visit 2 tomorrow at 10:30 AM. Reply 1 to confirm.&rdquo;
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
