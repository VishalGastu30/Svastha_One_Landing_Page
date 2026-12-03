'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CalendarCheck2, LayoutDashboard, MessageCircle, Pause, Phone, Play, RotateCcw, Stethoscope } from 'lucide-react';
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

/** Order the hero loop moves people, with the message the clinic sends at each step. */
const SCRIPT: { id: string; note: string }[] = [
  { id: 'dev', note: 'Dev P. is in consult. Ravi gets a “you are next” message.' },
  { id: 'asha', note: 'Asha M. arrived. Front desk sees her instantly.' },
  { id: 'dev', note: 'Dev P. done. 6-month recall booked automatically.' },
  { id: 'asha', note: 'Asha M. is in consult.' },
  { id: 'asha', note: 'Reminder queued: root canal sitting 3, Monday 10:30.' },
  { id: 'ravi', note: 'Ravi S. arrived. Next in line.' },
];

const FACTS = [
  { value: 0, suffix: '%', title: 'commission', sub: 'Never a cut per patient' },
  { value: 14, suffix: ' days', title: 'free trial', sub: 'Try it with sample data first' },
  { value: 3000, prefix: '~', title: 'patients moved', sub: 'Data migration is free' },
  { value: 1000, title: 'WhatsApp messages / mo', sub: 'Included in the flat fee' },
];

export function Hero() {
  const reduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { amount: 0.3 });
  const [queue, setQueue] = useState(START);
  const [step, setStep] = useState(-1);
  const [paused, setPaused] = useState(false);

  // Scroll-linked: the frame starts tilted back and settles flat as it reaches the viewport.
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start 95%', 'start 35%'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0.94, 1]);
  const toastY = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 40, 0]);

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
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-12 sm:pt-16 lg:pt-20">
      <div aria-hidden="true" className="hairline-grid pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="eyebrow inline-flex items-center gap-2.5 border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-2"
            >
              <span className="relative inline-flex h-2 w-2 text-[var(--success)] pulse-ring">
                <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
              </span>
              For dental clinics in India · Flat fee per branch
            </motion.p>

            <h1
              id="hero-heading"
              className="mt-6 text-[clamp(2.7rem,6.6vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[var(--ink)]"
            >
              {['Stop losing patients'].map((line) => (
                <motion.span
                  key={line}
                  initial={reduced ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
              <motion.span
                initial={reduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[var(--primary)]"
              >
                between visits.
              </motion.span>
            </h1>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-base leading-relaxed text-[var(--ink-2)] sm:text-lg">
              Svastha One is the front desk for your clinic: booking, patient records, billing and WhatsApp follow-ups
              in one calm workspace. We set it up and move your data for free.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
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

        {/* Product frame: a replica of the real queue, playing itself */}
        <div ref={frameRef} className="relative mt-12 sm:mt-16" style={{ perspective: 1600 }}>
          <motion.div style={{ rotateX, scale, transformOrigin: '50% 0%' }}>
            <AppFrame
              sidebar={
                <nav aria-hidden="true" className="sv-nav hidden w-[176px] shrink-0 border-r border-[var(--line)] bg-[var(--surface)] p-3 md:block">
                  <div className="brand px-2 pb-2 pt-1">Svastha One</div>
                  <h4>Daily</h4>
                  <div><span className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[14px]"><LayoutDashboard className="h-4 w-4" /> Today</span></div>
                  <div><span className="flex items-center gap-2.5 rounded-lg bg-[var(--primary-soft)] px-2.5 py-2 text-[14px] font-bold text-[#163A9F] shadow-[inset_3px_0_0_var(--primary)]"><CalendarCheck2 className="h-4 w-4" /> Queue</span></div>
                  <div><span className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[14px]"><Phone className="h-4 w-4" /> Call today</span></div>
                  <div><span className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[14px]"><MessageCircle className="h-4 w-4" /> WhatsApp</span></div>
                  <div><span className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[14px]"><Stethoscope className="h-4 w-4" /> Dental chart</span></div>
                </nav>
              }
            >
              <div className="p-3 sm:p-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.015em]">Queue</h2>
                    <p className="mt-1 text-[13.5px] text-[var(--muted)]">Watch a morning move through the clinic.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num text-[11px] uppercase tracking-[0.04em] text-[var(--muted)]">
                      {step >= 0 ? `Step ${step + 1} / ${SCRIPT.length}` : 'Ready'}
                    </span>
                    {!reduced && (
                      <button
                        type="button"
                        onClick={() => setPaused((p) => !p)}
                        className="sv-btn quiet !min-h-[28px] !px-2.5 !text-[11.5px]"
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
                      className="sv-btn quiet !min-h-[28px] !px-2 !text-[11.5px]"
                      aria-label="Restart queue preview"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div className="mt-4">
                  <QueueBoard patients={queue} highlightId={highlight} compact />
                </div>
              </div>
            </AppFrame>
          </motion.div>

          {/* The WhatsApp / system note that explains each move */}
          <motion.div
            style={{ y: toastY }}
            className="pointer-events-none absolute -bottom-5 right-3 left-3 z-10 flex justify-center sm:left-auto sm:right-8 sm:justify-end"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={note}
                initial={reduced ? false : { opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-w-[420px] items-start gap-2.5 rounded-[6px] border border-[var(--ink)] bg-[var(--ink)] px-3.5 py-3 text-[13px] font-bold text-[var(--surface)] shadow-xl"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                {note}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Honest fact strip */}
        <dl className="mt-16 grid gap-px overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((f) => (
            <div key={f.title} className="bg-[var(--surface)] px-5 py-5">
              <dt className="sv-label">{f.title}</dt>
              <dd className="mt-2">
                <CountUp
                  to={f.value}
                  prefix={f.prefix}
                  suffix={f.suffix}
                  className="font-serif-display text-[34px] font-semibold leading-none tracking-[-0.02em] text-[var(--ink)] tabular-nums"
                />
                <span className="mt-1.5 block text-[13px] text-[var(--muted)]">{f.sub}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
