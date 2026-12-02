'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import {
  CalendarCheck2,
  Check,
  MessageCircle,
  Pause,
  PhoneCall,
  Play,
  Repeat,
  Stethoscope,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { Badge } from '@/components/ui/Badge';

interface WalkthroughStep {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  summary: string;
  tag: string;
}

const STEPS: WalkthroughStep[] = [
  {
    id: 'booking',
    code: '01',
    tabLabel: 'Booking & queue',
    title: 'Front desk books in seconds and sees who is next',
    summary:
      'Every walk-in and scheduled visit sits in one calm queue with live WhatsApp confirmation status.',
    tag: 'Included in Core',
  },
  {
    id: 'dentist',
    code: '02',
    tabLabel: 'Dentist chair',
    title: 'Dentist logs notes and sets the next visit interval',
    summary:
      'No paper slips to lose. Selecting a follow-up window automatically queues the next reminder.',
    tag: 'Included in Core',
  },
  {
    id: 'followups',
    code: '03',
    tabLabel: 'Multi-visit & recalls',
    title: 'Root canals and 6-month cleanings stay on track',
    summary:
      'Reminders go out on WhatsApp before the next visit, plus a 1–2 day post-visit check-in.',
    tag: 'Included in Retain',
  },
  {
    id: 'call-today',
    code: '04',
    tabLabel: 'Call today list',
    title: 'Unconfirmed patients land on one prioritised call list',
    summary:
      'Staff start the morning knowing exactly who needs a phone call. Try ticking off a sample task.',
    tag: 'Included in Retain',
  },
  {
    id: 'whatsapp',
    code: '05',
    tabLabel: 'WhatsApp desk',
    title: 'Answers timings, fees and bookings — never medical advice',
    summary:
      'Routine patient messages get instant factual replies, while clinical questions route to staff.',
    tag: 'Included in Retain',
  },
];

const INITIAL_CALL_TASKS = [
  {
    id: 'call-1',
    patient: 'Patient C',
    note: 'Crown fitting · No WhatsApp reply since Tue',
    done: false,
  },
  {
    id: 'call-2',
    patient: 'Patient D',
    note: 'Root canal Visit 2 · Due in 2 days',
    done: false,
  },
  {
    id: 'call-3',
    patient: 'Patient E',
    note: '6-month cleaning recall · Requested evening slot',
    done: true,
  },
];

const STAGE_DURATION_MS = 6000;

export function ClinicWalkthrough() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: false, amount: 0.15 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isInspecting, setIsInspecting] = useState(false);

  const [checkedInQueue, setCheckedInQueue] = useState<Record<string, boolean>>({
    'p-a': true,
    'p-b': false,
  });
  const [nextVisitDays, setNextVisitDays] = useState<number>(5);
  const [callTasks, setCallTasks] = useState(INITIAL_CALL_TASKS);

  const shouldTick = isAutoPlaying && inView && !isInspecting && !reducedMotion;

  useEffect(() => {
    if (!shouldTick) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % STEPS.length);
    }, STAGE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, shouldTick]);

  const toggleQueuePatient = (id: string) => {
    setCheckedInQueue((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCallTask = (id: string) => {
    setCallTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  const currentStep = STEPS[activeIndex];
  const badgeLabel = !isAutoPlaying
    ? 'Paused'
    : isInspecting
      ? 'Paused (previewing)'
      : 'Auto-tour on';

  return (
    <section
      id="walkthrough"
      ref={containerRef}
      className="scroll-mt-20 border-t border-[var(--line)] bg-[var(--surface-muted)]/60 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono-num text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
                How a visit flows
              </p>
              <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[42px]">
                One quiet system from check-in to recall
              </h2>
            </div>

            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause automatic tour' : 'Play automatic tour'}
                className="inline-flex min-h-[38px] w-fit items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-2)] transition-colors hover:border-[var(--primary)]/35 hover:text-[var(--ink)] cursor-pointer"
              >
                {isAutoPlaying && !isInspecting ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                    <span>{badgeLabel}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                    <span>{badgeLabel}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </Reveal>

        {/* Provet-inspired Vertical Tabs (Desktop) / Horizontal Scroll Tabs (Mobile) */}
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div
            role="tablist"
            aria-label="Clinic workflow stages"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:col-span-5 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0"
          >
            {STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`walkthrough-panel-${step.id}`}
                  id={`walkthrough-tab-${step.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative shrink-0 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer lg:w-full ${
                    isActive
                      ? 'border-[var(--line)] bg-white shadow-xs'
                      : 'border-transparent bg-transparent hover:bg-white/60'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute top-3.5 bottom-3.5 left-0 w-[3px] rounded-r-full bg-[var(--primary)]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono-num text-xs font-semibold ${
                          isActive ? 'text-[var(--primary)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        {step.code}
                      </span>
                      <span
                        className={`text-sm font-bold whitespace-nowrap ${
                          isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-2)]'
                        }`}
                      >
                        {step.tabLabel}
                      </span>
                    </div>
                  </div>
                  {isActive && (
                    <motion.p
                      initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-2 hidden text-xs leading-relaxed text-[var(--ink-2)] lg:block"
                    >
                      {step.summary}
                    </motion.p>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--line)]/60"
                    >
                      <motion.span
                        key={`${step.id}-${shouldTick ? 'run' : 'hold'}`}
                        initial={{ scaleX: shouldTick ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          shouldTick
                            ? { duration: STAGE_DURATION_MS / 1000, ease: 'linear' }
                            : { duration: 0.2 }
                        }
                        style={{ transformOrigin: 'left' }}
                        className="block h-full w-full bg-[var(--primary)]"
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Interactive Clinical Preview Canvas */}
          <div
            onMouseEnter={() => setIsInspecting(true)}
            onMouseLeave={() => setIsInspecting(false)}
            onFocusCapture={() => setIsInspecting(true)}
            onBlurCapture={() => setIsInspecting(false)}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[var(--line)] bg-white p-5 shadow-xs sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  id={`walkthrough-panel-${currentStep.id}`}
                  role="tabpanel"
                  aria-labelledby={`walkthrough-tab-${currentStep.id}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-4">
                    <Badge tone="primary">{currentStep.tag}</Badge>
                    <span className="font-mono-num rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                      Sample data
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[var(--ink)] sm:text-2xl">
                    {currentStep.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)] lg:hidden">
                    {currentStep.summary}
                  </p>

                  <div className="mt-6">
                    {currentStep.id === 'booking' && (
                      <div className="space-y-2.5">
                        {[
                          {
                            id: 'p-a',
                            name: 'Patient A · Scaling & polish',
                            meta: '10:30 AM · WhatsApp confirmed',
                          },
                          {
                            id: 'p-b',
                            name: 'Patient B · Root canal (Visit 1)',
                            meta: '11:00 AM · Walk-in slot',
                          },
                        ].map((row) => {
                          const checked = checkedInQueue[row.id];
                          return (
                            <div
                              key={row.id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3"
                            >
                              <div className="flex items-center gap-3">
                                <CalendarCheck2
                                  className="h-4 w-4 shrink-0 text-[var(--primary)]"
                                  aria-hidden="true"
                                />
                                <div>
                                  <p className="text-sm font-semibold text-[var(--ink)]">
                                    {row.name}
                                  </p>
                                  <p className="text-xs text-[var(--muted)]">{row.meta}</p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleQueuePatient(row.id)}
                                className={`min-h-[36px] rounded-lg px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                  checked
                                    ? 'bg-[var(--primary-soft)] text-[var(--primary)] border border-[var(--primary)]/20'
                                    : 'bg-white text-[var(--ink-2)] border border-[var(--line)] hover:border-[var(--primary)]/40'
                                }`}
                              >
                                {checked ? 'Checked in' : 'Check in'}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {currentStep.id === 'dentist' && (
                      <div className="space-y-4">
                        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--primary)]">
                            <Stethoscope className="h-4 w-4" aria-hidden="true" />
                            <span>Doctor note · Branch 1</span>
                          </div>
                          <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                            Lower left molar — cleaning &amp; canal prep done. Next visit for obturation.
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[var(--muted)]">
                            Schedule next visit reminder in:
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {[5, 7, 14, 180].map((days) => {
                              const label =
                                days === 180 ? '6-month recall' : `${days} days`;
                              const active = nextVisitDays === days;
                              return (
                                <button
                                  key={days}
                                  type="button"
                                  onClick={() => setNextVisitDays(days)}
                                  className={`min-h-[36px] rounded-lg px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-[var(--primary)] text-white'
                                      : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink-2)] hover:border-[var(--primary)]/35'
                                  }`}
                                >
                                  {label}
                                </button>
                              );
                            })}
                          </div>
                          <p className="mt-3 text-xs text-[var(--ink-2)]">
                            WhatsApp reminder queued for{' '}
                            <span className="font-semibold text-[var(--primary)]">
                              {nextVisitDays === 180
                                ? '6 months from today'
                                : `${nextVisitDays} days from today`}
                            </span>{' '}
                            automatically.
                          </p>
                        </div>
                      </div>
                    )}

                    {currentStep.id === 'followups' && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                          <div className="flex items-center justify-between">
                            <Repeat className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                            <span className="font-mono-num text-[11px] font-medium text-[var(--primary)]">
                              Multi-visit
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm font-semibold text-[var(--ink)]">
                            Root canal · Visit 2 reminder
                          </p>
                          <p className="mt-1 text-xs text-[var(--muted)]">
                            Sent day before at 6:00 PM with one-tap confirm.
                          </p>
                        </div>
                        <div className="rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)] p-4">
                          <div className="flex items-center justify-between">
                            <MessageCircle className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                            <span className="font-mono-num text-[11px] font-medium text-[var(--primary)]">
                              1–2 days post visit
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm font-semibold text-[var(--ink)]">
                            &ldquo;Any pain or swelling?&rdquo;
                          </p>
                          <p className="mt-1 text-xs text-[var(--ink-2)]">
                            Concerning replies alert your front desk right away.
                          </p>
                        </div>
                      </div>
                    )}

                    {currentStep.id === 'call-today' && (
                      <div className="space-y-2">
                        {callTasks.map((task) => (
                          <button
                            key={task.id}
                            type="button"
                            onClick={() => toggleCallTask(task.id)}
                            aria-pressed={task.done}
                            className="flex w-full items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-left transition-colors hover:bg-[var(--surface-muted)]/60 cursor-pointer"
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                task.done
                                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                                  : 'border-[#CFCBC2] bg-white text-transparent'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-sm font-semibold transition-colors ${
                                  task.done
                                    ? 'line-through text-[var(--muted)]'
                                    : 'text-[var(--ink)]'
                                }`}
                              >
                                {task.patient}
                              </p>
                              <p
                                className={`text-xs transition-colors ${
                                  task.done
                                    ? 'line-through text-[var(--muted)]/75'
                                    : 'text-[var(--ink-2)]'
                                }`}
                              >
                                {task.note}
                              </p>
                            </div>
                            <PhoneCall
                              className={`mt-1 h-4 w-4 shrink-0 ${
                                task.done ? 'text-[#CFCBC2]' : 'text-[var(--primary)]'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    {currentStep.id === 'whatsapp' && (
                      <div className="space-y-3">
                        <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm border border-[var(--line)] bg-[var(--surface-muted)] px-4 py-2.5 text-sm text-[var(--ink)]">
                          Hi, what are your clinic timings today and consultation fee?
                        </div>
                        <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-4 py-3 text-sm text-[var(--ink)]">
                          <p>
                            We&apos;re open 9:30 AM – 8:00 PM today. Consultation is ₹400. Would you like to book a slot?
                          </p>
                          <p className="mt-1.5 text-xs font-medium text-[var(--primary)]">
                            Handles timings, fees &amp; bookings only — clinical questions hand off to staff.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
