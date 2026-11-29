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
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { Badge } from '@/components/ui/Badge';

interface WalkthroughStep {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  summary: string;
  detail: string;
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
    detail:
      'Staff can check patients in with one tap instead of flipping through registers or three messaging groups.',
    tag: 'Included in Core',
  },
  {
    id: 'dentist',
    code: '02',
    tabLabel: 'Dentist chair',
    title: 'Dentist sees today’s queue, adds notes, sets the next visit',
    summary:
      'At the end of a visit, selecting a follow-up window automatically schedules what happens next.',
    detail:
      'No paper slips to lose. When a root canal needs Visit 2 in 5 days, Svastha One queues the reminder right away.',
    tag: 'Included in Core',
  },
  {
    id: 'followups',
    code: '03',
    tabLabel: 'Follow-ups',
    title: 'Multi-visit and 6-month cleanings stay on track automatically',
    summary:
      'Reminders go out on WhatsApp before the next root canal visit, crown fitting, or six-month scaling.',
    detail:
      'Built for real dental treatment cycles so patients finish multi-step care without staff chasing spreadsheets.',
    tag: 'Included in Retain',
  },
  {
    id: 'call-today',
    code: '04',
    tabLabel: 'Call today list',
    title: 'Anyone who did not reply lands on one prioritised call list',
    summary:
      'Your front desk starts the morning knowing exactly which patients need a quick human phone call.',
    detail:
      'Try ticking off a sample item on the right — finished calls clear smoothly out of the queue.',
    tag: 'Included in Retain',
  },
  {
    id: 'whatsapp',
    code: '05',
    tabLabel: 'WhatsApp desk',
    title: 'Answers timings, fees and bookings — never medical advice',
    summary:
      'Routine patient messages get instant factual replies, and clinical questions route straight to your staff.',
    detail:
      'Includes 1,000 WhatsApp messages per branch monthly across both plans, plus up to 300 receptionist chats on Retain.',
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

const STAGE_DURATION_SEC = 5.5;

export function ClinicWalkthrough() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: false, amount: 0.15 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isInspecting, setIsInspecting] = useState(false);

  // Interactive sample state inside stages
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
    }, STAGE_DURATION_SEC * 1000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, shouldTick]);

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
  };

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
      className="scroll-mt-24 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                How a visit flows
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
                One quiet system from check-in to recall
              </h2>
            </div>

            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause automatic tour' : 'Play automatic tour'}
                className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-full border border-[var(--line)] bg-white/80 px-4 py-1.5 text-xs font-semibold text-[var(--ink-2)] shadow-xs transition-colors hover:border-[var(--primary)]/30 hover:text-[var(--ink)] cursor-pointer"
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

        {/* Horizontal Progress Step Bar — GPU scaleX transform, zero 60fps re-renders */}
        <div className="mt-8">
          <div
            role="tablist"
            aria-label="Clinic workflow stages"
            className="no-scrollbar grid auto-cols-[minmax(136px,1fr)] grid-flow-col gap-3 overflow-x-auto pb-2 md:gap-5"
          >
            {STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;

              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`walkthrough-panel-${step.id}`}
                  id={`walkthrough-tab-${step.id}`}
                  onClick={() => handleSelectStep(idx)}
                  className={`group flex min-h-[48px] cursor-pointer flex-col gap-2.5 pb-1 text-left transition-colors ${
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink-2)]'
                  }`}
                >
                  <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-slate-200/80">
                    {isPast && (
                      <span className="absolute inset-0 rounded-full bg-[var(--primary)]/45" />
                    )}
                    {isActive && (
                      <motion.span
                        key={`${step.id}-${shouldTick ? 'run' : 'hold'}`}
                        initial={{ scaleX: shouldTick ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          shouldTick
                            ? { duration: STAGE_DURATION_SEC, ease: 'linear' }
                            : { duration: 0.15 }
                        }
                        style={{ transformOrigin: 'left' }}
                        className="absolute inset-0 rounded-full bg-[var(--primary)]"
                      />
                    )}
                  </span>
                  <span className="flex items-center gap-2 text-xs font-bold tracking-tight sm:text-sm whitespace-nowrap">
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-[var(--primary)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {step.code}
                    </span>
                    <span>{step.tabLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Stage Viewport */}
          <GlassCard strong className="mt-4 overflow-hidden p-5 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                id={`walkthrough-panel-${currentStep.id}`}
                role="tabpanel"
                aria-labelledby={`walkthrough-tab-${currentStep.id}`}
                initial={reducedMotion ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 lg:grid-cols-12"
              >
                {/* Left Story */}
                <div className="lg:col-span-5">
                  <Badge tone="primary">{currentStep.tag}</Badge>
                  <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-[28px] leading-snug">
                    {currentStep.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)] sm:text-base">
                    {currentStep.summary}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                    {currentStep.detail}
                  </p>
                </div>

                {/* Right Interactive Sample Screen — pauses auto-tour only while pointer inspects here */}
                <div className="lg:col-span-7">
                  <div
                    onMouseEnter={() => setIsInspecting(true)}
                    onMouseLeave={() => setIsInspecting(false)}
                    onFocusCapture={() => setIsInspecting(true)}
                    onBlurCapture={() => setIsInspecting(false)}
                    className="rounded-2xl border border-[var(--line)] bg-white/85 p-4 shadow-sm sm:p-6"
                  >
                    <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                        {currentStep.tabLabel} preview
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                        Sample data
                      </span>
                    </div>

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
                              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)]/65 px-4 py-3"
                            >
                              <div className="flex items-center gap-3">
                                <CalendarCheck2
                                  className="h-4 w-4 shrink-0 text-[var(--primary)]"
                                  aria-hidden="true"
                                />
                                <div>
                                  <p className="text-sm font-bold text-[var(--ink)]">
                                    {row.name}
                                  </p>
                                  <p className="text-xs text-[var(--muted)]">{row.meta}</p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleQueuePatient(row.id)}
                                className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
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
                        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/65 p-4">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--primary)]">
                            <Stethoscope className="h-4 w-4" aria-hidden="true" />
                            <span>Doctor note · Branch 1</span>
                          </div>
                          <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                            Lower left molar — cleaning & canal prep done. Next visit for obturation.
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
                                  className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                                    active
                                      ? 'bg-[var(--primary)] text-white shadow-xs'
                                      : 'border border-[var(--line)] bg-white text-[var(--ink-2)] hover:border-[var(--primary)]/35'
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
                        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)]/65 p-4">
                          <div className="flex items-center justify-between">
                            <Repeat className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                            <span className="text-[11px] font-semibold text-[var(--primary)]">
                              Multi-visit
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm font-bold text-[var(--ink)]">
                            Root canal · Visit 2 reminder
                          </p>
                          <p className="mt-1 text-xs text-[var(--muted)]">
                            Sent day before at 6:00 PM with one-tap confirm.
                          </p>
                        </div>
                        <div className="rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)]/50 p-4">
                          <div className="flex items-center justify-between">
                            <MessageCircle className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                            <span className="text-[11px] font-semibold text-[var(--primary)]">
                              1–2 days post visit
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm font-bold text-[var(--ink)]">
                            &ldquo;Any pain or swelling?&rdquo;
                          </p>
                          <p className="mt-1 text-xs text-[var(--ink-2)]">
                            If a patient replies with discomfort, your staff gets alerted right away.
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
                            className="flex w-full items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)]/65 px-4 py-3 text-left transition-colors hover:bg-white cursor-pointer"
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200 ${
                                task.done
                                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                                  : 'border-slate-300 bg-white text-transparent'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-sm font-bold transition-colors duration-300 ${
                                  task.done
                                    ? 'line-through text-[var(--muted)]'
                                    : 'text-[var(--ink)]'
                                }`}
                              >
                                {task.patient}
                              </p>
                              <p
                                className={`text-xs transition-colors duration-300 ${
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
                                task.done ? 'text-slate-300' : 'text-[var(--primary)]'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    {currentStep.id === 'whatsapp' && (
                      <div className="space-y-3">
                        <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm border border-[var(--line)] bg-slate-100/90 px-4 py-2.5 text-xs sm:text-sm text-[var(--ink)]">
                          Hi, what are your clinic timings today and consultation fee?
                        </div>
                        <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[var(--primary)]/20 bg-[var(--primary-soft)]/70 px-4 py-3 text-xs sm:text-sm text-[var(--ink)]">
                          <p>
                            We&apos;re open 9:30 AM – 8:00 PM today. Consultation is ₹400. Would you like to book a slot?
                          </p>
                          <p className="mt-1.5 text-[11px] font-medium text-[var(--primary)]">
                            Handles timings, fees &amp; bookings only — clinical questions hand off to staff.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
