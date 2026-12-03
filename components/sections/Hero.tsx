'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  Repeat,
} from 'lucide-react';
import { NeuButton } from '@/components/ui/NeuButton';

const LIVE_ACTIVITIES = [
  'Confirmed Root Canal Visit 2 for tomorrow 10:30 AM',
  'Queued 6-month cleaning recall reminders',
  'Recorded GST Bill #408 · ₹1,400',
  'Flagged unconfirmed visits for morning Call Today list',
];

const HERO_TABS = [
  { id: 'queue', label: 'Front Desk Queue', icon: Calendar },
  { id: 'recalls', label: 'Follow-Up & Recalls', icon: Repeat },
  { id: 'whatsapp', label: 'WhatsApp Desk', icon: MessageCircle },
] as const;

type HeroTabId = (typeof HERO_TABS)[number]['id'];

const HERO_FACTS = [
  { title: 'Flat monthly fee', sub: 'One predictable price per branch' },
  { title: '0% commission', sub: 'Never a cut per patient' },
  { title: '~3,000 patients moved', sub: 'Data migration included free' },
  { title: '14-day free trial', sub: 'Test first with sample data' },
];

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [activityIdx, setActivityIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<HeroTabId>('queue');

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActivityIdx((prev) => (prev + 1) % LIVE_ACTIVITIES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section
      aria-labelledby="hero-heading"
      className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        {/* Centered Editorial Header (Heidi + Lassie inspired) */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono-num inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3.5 py-1 text-[11px] font-medium uppercase tracking-widest text-[var(--primary)]">
            For dental clinics in India · Flat fee per branch
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-[clamp(2.65rem,5.4vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.025em] text-[var(--ink)]"
          >
            Stop losing patients{' '}
            <em className="italic font-normal text-[var(--primary)]">
              between visits.
            </em>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-2)] sm:text-lg">
            Svastha One is the front desk for your clinic: booking, patient
            records, billing, and WhatsApp follow-ups in one calm workspace. We
            set it up and move your data for free.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#pricing" className="w-full sm:w-auto">
              <NeuButton size="lg" className="w-full sm:w-auto">
                <span>Build your plan</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </NeuButton>
            </a>
            <a href="#contact" className="w-full sm:w-auto">
              <NeuButton variant="ghost" size="lg" className="w-full sm:w-auto">
                Talk to us
              </NeuButton>
            </a>
          </div>

          {/* Lassie-inspired subtle live activity ticker */}
          <div
            aria-live="polite"
            className="mt-6 inline-flex h-7 items-center justify-center gap-2 overflow-hidden text-xs text-[var(--muted)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.span
                key={activityIdx}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="font-medium text-[var(--ink-2)]"
              >
                {LIVE_ACTIVITIES[activityIdx]}
              </motion.span>
            </AnimatePresence>
            <span className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono-num text-[10px] uppercase text-[var(--muted)]">
              Sample
            </span>
          </div>
        </div>

        {/* Heidi-inspired Interactive Product Preview Frame */}
        <div className="mx-auto mt-10 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[0_10px_35px_rgba(20,25,23,0.06)]">
            {/* Window Header & Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--surface-muted)]/60 px-4 py-3 sm:px-6">
              <div role="tablist" aria-label="Product workspace preview" className="flex flex-wrap items-center gap-1.5">
                {HERO_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex min-h-[36px] items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[var(--ink)] border border-[var(--line)] shadow-xs'
                          : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Icon
                        className={`h-3.5 w-3.5 ${
                          active ? 'text-[var(--primary)]' : 'text-[var(--muted)]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <span className="font-mono-num rounded-full border border-[var(--line)] bg-white px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                Sample data
              </span>
            </div>

            {/* Preview Body */}
            <div className="p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {activeTab === 'queue' && (
                  <motion.div
                    key="queue"
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="grid gap-6 md:grid-cols-12"
                  >
                    <div className="md:col-span-7 space-y-2.5">
                      <p className="font-mono-num text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
                        Today&apos;s appointments · Branch 1
                      </p>
                      <div className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3">
                        <div>
                          <p className="text-sm font-semibold text-[var(--ink)]">
                            Patient A · Root canal (Visit 2)
                          </p>
                          <p className="text-xs text-[var(--muted)]">
                            10:30 AM · Confirmed on WhatsApp
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--success)]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          Confirmed
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3">
                        <div>
                          <p className="text-sm font-semibold text-[var(--ink)]">
                            Patient B · 6-month cleaning
                          </p>
                          <p className="text-xs text-[var(--muted)]">
                            11:15 AM · Recall reminder
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--success)]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          Confirmed
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-5 grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                      <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-2)]">
                          <PhoneCall className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                          <span>Call today</span>
                        </div>
                        <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                          Patient C · Crown fitting overdue
                        </p>
                        <p className="text-xs text-[var(--muted)]">No WhatsApp reply</p>
                      </div>

                      <div className="rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)] p-4">
                        <p className="text-xs font-semibold text-[var(--primary)]">
                          Recovered revenue (Sample)
                        </p>
                        <p className="tabular-nums mt-1 text-2xl font-bold text-[var(--ink)]">
                          ₹42,500
                        </p>
                        <p className="text-xs text-[var(--ink-2)]">
                          From returned patients this month
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'recalls' && (
                  <motion.div
                    key="recalls"
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="grid gap-4 sm:grid-cols-3"
                  >
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                      <p className="font-mono-num text-[11px] font-medium uppercase text-[var(--primary)]">
                        Multi-visit
                      </p>
                      <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                        Root canal Visit 2 &amp; 3 reminders
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-2)]">
                        Sent automatically the day before so treatments finish on schedule.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                      <p className="font-mono-num text-[11px] font-medium uppercase text-[var(--primary)]">
                        6-month recall
                      </p>
                      <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                        Routine cleaning &amp; check-up loop
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-2)]">
                        No manual register checking—patients are invited back on time.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)] p-4">
                      <p className="font-mono-num text-[11px] font-medium uppercase text-[var(--primary)]">
                        1–2 days post visit
                      </p>
                      <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                        &ldquo;Any pain or swelling?&rdquo;
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-2)]">
                        Positive replies stay quiet; concerning replies alert your staff right away.
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'whatsapp' && (
                  <motion.div
                    key="whatsapp"
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="mx-auto max-w-2xl space-y-3"
                  >
                    <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm border border-[var(--line)] bg-[var(--surface-muted)] px-4 py-2.5 text-sm text-[var(--ink)]">
                      Hi, what are your clinic timings today and consultation fee?
                    </div>
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-4 py-3 text-sm text-[var(--ink)]">
                      <p>
                        We&apos;re open 9:30 AM – 8:00 PM today. Consultation is ₹400. Would you like to book a slot?
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-[var(--primary)]">
                        Answers timings, fees &amp; bookings only — clinical questions hand off to staff.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Provet-inspired 4-Column Honest Fact Strip */}
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {HERO_FACTS.map((fact) => (
              <div key={fact.title} className="bg-white px-5 py-4">
                <p className="text-sm font-bold text-[var(--ink)]">{fact.title}</p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{fact.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
