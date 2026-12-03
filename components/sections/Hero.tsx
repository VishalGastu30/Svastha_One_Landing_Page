'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle, Pause, Play, RotateCcw } from 'lucide-react';
import { NeuButton } from '@/components/ui/NeuButton';
import { CountUp } from '@/components/ui/CountUp';
import { AppFrame } from '@/components/demo/AppFrame';
import { QueueBoard, type QueuePatient } from '@/components/demo/QueueBoard';

const START: QueuePatient[] = [
  { id: 'asha', name: 'Asha M.', time: '10:30', reason: 'Root canal', sitting: 'Sitting 2 of 3', status: 'booked' },
  { id: 'ravi', name: 'Ravi S.', time: '11:00', reason: 'Check-up', status: 'booked' },
  { id: 'dev', name: 'Dev P.', time: '11:15', reason: '6-month cleaning', status: 'arrived' },
  { id: 'lata', name: 'Lata N.', time: '09:45', reason: 'Filling', status: 'done' },
];

const NEXT: Record<QueuePatient['status'], QueuePatient['status']> = {
  booked: 'arrived',
  arrived: 'in_consult',
  in_consult: 'done',
  done: 'done',
};

const SCRIPT: { id: string; note: string }[] = [
  { id: 'dev', note: 'Dev P. is in consult. Ravi gets a “you are next” message.' },
  { id: 'asha', note: 'Asha M. arrived. Front desk sees her instantly.' },
  { id: 'dev', note: 'Dev P. done. 6-month recall booked automatically.' },
  { id: 'asha', note: 'Asha M. is in consult.' },
  { id: 'asha', note: 'Reminder queued: root canal sitting 3, Monday 10:30.' },
  { id: 'ravi', note: 'Ravi S. arrived. Next in line.' },
];

const FACTS = [
  { value: 0, suffix: '%', title: 'commission', sub: 'Never a cut per patient', bar: '#1EC98B' },
  { value: 14, suffix: ' days', title: 'free trial', sub: 'Try it with sample data first', bar: '#D4E82C' },
  { value: 3000, prefix: '~', title: 'patients moved', sub: 'Data migration is free', bar: '#38BDF8' },
  { value: 1000, title: 'WhatsApp messages / mo', sub: 'Included in the flat fee', bar: '#1C46C8' },
];

const HERO_NAV = [
  { key: 'today', label: 'Today' },
  { key: 'appointments', label: 'Appointments' },
  { key: 'patients', label: 'Patients' },
  { key: 'lab', label: 'Lab' },
  { key: 'billing', label: 'Billing' },
  { key: 'reports', label: 'Reports' },
];

export function Hero() {
  const reduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { amount: 0.25 });
  const [queue, setQueue] = useState(START);
  const [step, setStep] = useState(-1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || !inView || paused) return;
    const t = window.setTimeout(() => {
      if (step + 1 >= SCRIPT.length) {
        setQueue(START);
        setStep(-1);
        return;
      }
      const s = SCRIPT[step + 1];
      setQueue((q) => q.map((p) => (p.id === s.id ? { ...p, status: NEXT[p.status] } : p)));
      setStep(step + 1);
    }, step === -1 ? 1400 : step + 1 >= SCRIPT.length ? 2600 : 2300);
    return () => window.clearTimeout(t);
  }, [step, inView, reduced, paused]);

  const replayHero = () => {
    setQueue(START);
    setStep(-1);
    setPaused(false);
  };

  const note = step >= 0 ? SCRIPT[step].note : 'Today’s queue is ready.';
  const highlight = step >= 0 ? SCRIPT[step].id : null;

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-10 sm:pt-14 lg:pt-16">
      <div aria-hidden="true" className="hairline-grid pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-white/90 bg-white/80 px-3.5 py-2 shadow-2xs backdrop-blur-md"
            >
              <span className="relative inline-flex h-2 w-2 text-[#1EC98B] pulse-ring">
                <span className="h-2 w-2 rounded-full bg-[#1EC98B]" />
              </span>
              For dental clinics in India · Flat fee per branch
            </motion.p>

            <motion.h1
              id="hero-heading"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-[clamp(2.6rem,6.4vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[var(--ink)]"
            >
              <span className="block">Stop losing patients</span>
              <span className="block text-[var(--primary)]">between visits.</span>
            </motion.h1>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-base leading-relaxed text-[var(--ink-2)] sm:text-lg">
              Svastha One is the front desk for your clinic: booking, 3D tooth charting, billing and WhatsApp follow-ups
              in one calm workspace. We set it up and move your data for free.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <NeuButton href="#demo" size="lg" className="w-full whitespace-nowrap sm:w-auto lg:w-full">
                <span>Try the live demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </NeuButton>
              <NeuButton href="#pricing" variant="ghost" size="lg" className="w-full whitespace-nowrap sm:w-auto lg:w-full">
                Build your plan
              </NeuButton>
            </div>
          </motion.div>
        </div>

        {/* 1:1 DentRa Product Frame: Sticky frosted top header + centered pill nav + calm queue */}
        <motion.div
          ref={frameRef}
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-10 sm:mt-14"
        >
          <AppFrame
            navItems={HERO_NAV}
            activeKey="appointments"
            railPatients={queue}
            alerts={[{ label: '2 open call-today items' }, { label: '1 lab report ready to print' }]}
            rightExtra={
              <div className="flex items-center gap-1.5">
                {!reduced && (
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="sv-btn quiet !min-h-[30px] !px-2.5 !text-[11.5px]"
                    aria-label={paused ? 'Play queue preview' : 'Pause queue preview'}
                  >
                    {paused ? (
                      <>
                        <Play className="h-3 w-3" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={replayHero}
                  className="sv-btn quiet !min-h-[30px] !px-2 !text-[11.5px]"
                  aria-label="Restart queue preview"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            }
          >
            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.015em]">Queue</h2>
                  <p className="mt-0.5 text-[13.5px] text-[var(--muted)]">
                    Move patients through the clinic. Watch a morning unfold automatically.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-full bg-[#E8ECEA]/80 p-0.5 text-[11.5px] font-semibold">
                    <span className="rounded-full bg-white px-2.5 py-1 text-[#111413] shadow-2xs">Schedule</span>
                    <span className="px-2.5 py-1 text-[#111413] font-bold">Queue</span>
                    <span className="px-2.5 py-1 text-[var(--muted)]">Call today</span>
                  </div>
                  <span className="font-mono-num text-[11px] uppercase tracking-[0.04em] text-[var(--muted)]">
                    {step >= 0 ? `Step ${step + 1} / ${SCRIPT.length}` : 'Ready'}
                  </span>
                </div>
              </div>
              <div className="mt-4 pb-4">
                <QueueBoard patients={queue} highlightId={highlight} compact />
              </div>
            </div>
          </AppFrame>

          {/* Floating WhatsApp / system note */}
          <div
            className="pointer-events-none mt-4 flex justify-center sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0 sm:justify-end"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={note}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex max-w-[430px] items-start gap-2.5 rounded-full border border-white/20 bg-[#111413] px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_14px_34px_rgba(17,20,19,0.22)]"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1EC98B]" aria-hidden="true" />
                <span>{note}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Honest fact strip synced with DentRa Bento KPI cards */}
        <dl className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((f) => (
            <div key={f.title} className="b-kpi">
              <dt className="sv-label">{f.title}</dt>
              <dd className="mt-1">
                <CountUp
                  to={f.value}
                  prefix={f.prefix}
                  suffix={f.suffix}
                  className="font-serif-display text-[34px] font-medium leading-none tracking-[-0.03em] text-[var(--ink)] tabular-nums"
                />
                <span className="mt-1.5 block text-[13px] text-[var(--muted)]">{f.sub}</span>
              </dd>
              <div className="b-bar mt-1">
                <i style={{ width: '100%', background: f.bar }} />
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
