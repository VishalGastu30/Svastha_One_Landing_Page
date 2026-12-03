'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCheck,
  ClipboardList,
  FileText,
  Phone,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { AppFrame, type AppFrameNavItem } from '@/components/demo/AppFrame';
import { QueueBoard, type QueuePatient } from '@/components/demo/QueueBoard';
import {
  Odontogram3D,
  TOOTH_CONDITIONS,
  type ToothCondition,
} from '@/components/demo/Odontogram3D';
import { TodayBento } from '@/components/demo/TodayBento';

type Screen = 'today' | 'queue' | 'calls' | 'chart' | 'whatsapp' | 'patient';

interface Task {
  id: string;
  name: string;
  kind: 'No reply' | 'Lapsed recall' | 'Post-op flag';
  note: string;
  urgent?: boolean;
}

interface Msg {
  id: string;
  from: 'patient' | 'clinic';
  text: string;
  time: string;
  note?: string;
}

const INITIAL_QUEUE: QueuePatient[] = [
  { id: 'asha', name: 'Asha M.', time: '10:30', reason: 'Root canal', sitting: 'Sitting 2 of 3', status: 'booked' },
  { id: 'ravi', name: 'Ravi S.', time: '11:00', reason: 'Check-up', status: 'booked' },
  { id: 'dev', name: 'Dev P.', time: '11:15', reason: '6-month cleaning', status: 'arrived' },
  { id: 'lata', name: 'Lata N.', time: '09:45', reason: 'Filling', status: 'done' },
];

const INITIAL_TASKS: Task[] = [
  { id: 't1', name: 'Meera K.', kind: 'No reply', note: 'Crown fitting. No WhatsApp reply since Tuesday.' },
  { id: 't2', name: 'Suresh P.', kind: 'Lapsed recall', note: '6-month cleaning, 34 days overdue.' },
];

const INITIAL_MSGS: Msg[] = [
  {
    id: 'm0',
    from: 'clinic',
    text: 'Hi Lata, thanks for visiting Sunrise Dental today. Any pain or swelling? Reply here if so.',
    time: '10:15 AM',
    note: 'Post-visit check, sent automatically',
  },
];

const INITIAL_TEETH: Record<string, ToothCondition> = {
  '16': 'rct_needed',
  '26': 'crown',
  '36': 'rct_done',
  '46': 'filled',
  '47': 'cavity',
  '48': 'missing',
};

const QUICK_REPLIES: { id: string; label: string }[] = [
  { id: 'timing', label: 'What are your timings today?' },
  { id: 'fee', label: 'How much is a consultation?' },
  { id: 'pain', label: 'My tooth is swelling after the root canal' },
];

const STATUS_CHIP: Record<QueuePatient['status'], { label: string; tone: string }> = {
  booked: { label: 'Booked', tone: 'accent' },
  arrived: { label: 'Waiting', tone: 'warn' },
  in_consult: { label: 'In consult', tone: 'accent' },
  done: { label: 'Done', tone: 'ok' },
};

export function LiveDemo() {
  const reduced = useReducedMotion();
  const [screen, setScreen] = useState<Screen>('queue');
  const [roleView, setRoleView] = useState<'business' | 'chairside'>('business');
  const [queueView, setQueueView] = useState<'board' | 'list'>('board');
  const [queue, setQueue] = useState<QueuePatient[]>(INITIAL_QUEUE);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [msgs, setMsgs] = useState<Msg[]>(INITIAL_MSGS);
  const [typing, setTyping] = useState(false);
  const [reminders, setReminders] = useState(0);
  const [dentition, setDentition] = useState<'adult' | 'primary'>('adult');
  const [teeth, setTeeth] = useState<Record<string, ToothCondition>>(INITIAL_TEETH);
  const [selTooth, setSelTooth] = useState<string>('16');
  const [toast, setToast] = useState<string | null>(null);
  const [steps, setSteps] = useState({ arrived: false, started: false, finished: false, asked: false });
  const timers = useRef<number[]>([]);
  const msgSeq = useRef(1);
  const threadRef = useRef<HTMLDivElement>(null);

  const nextMsgId = () => `m-${msgSeq.current++}`;

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  }, [msgs, typing, screen, reduced]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.current = timers.current.filter((x) => x !== id);
      fn();
    }, ms);
    timers.current.push(id);
  }, []);

  const flash = useCallback(
    (text: string) => {
      setToast(text);
      later(() => setToast((cur) => (cur === text ? null : cur)), 3400);
    },
    [later]
  );

  const reset = () => {
    clearTimers();
    setTyping(false);
    setQueue(INITIAL_QUEUE);
    setTasks(INITIAL_TASKS);
    setMsgs(INITIAL_MSGS);
    setReminders(0);
    setSteps({ arrived: false, started: false, finished: false, asked: false });
    setToast(null);
    setDentition('adult');
    setTeeth(INITIAL_TEETH);
    setSelTooth('16');
    setQueueView('board');
    setRoleView('business');
  };

  const advance = (id: string) => {
    const p = queue.find((x) => x.id === id);
    if (!p) return;
    const nextStatus = { booked: 'arrived', arrived: 'in_consult', in_consult: 'done', done: 'done' }[
      p.status
    ] as QueuePatient['status'];
    setQueue((q) => q.map((x) => (x.id === id ? { ...x, status: nextStatus } : x)));

    if (nextStatus === 'arrived') {
      flash(`${p.name} is waiting. The front desk and queue drawer update immediately.`);
      if (id === 'asha') setSteps((s) => ({ ...s, arrived: true }));
    }
    if (nextStatus === 'in_consult') {
      const upNext = queue.find((x) => x.status === 'arrived' && x.id !== id);
      if (upNext) {
        const first = upNext.name.split(' ')[0];
        setMsgs((m) => [
          ...m,
          {
            id: nextMsgId(),
            from: 'clinic',
            text: `Hi ${first}, you are next. Please come to the chair.`,
            time: '10:34 AM',
            note: 'Sent automatically when a consult starts',
          },
        ]);
        flash(`${p.name} is in consult. ${first} got a “you are next” message.`);
      } else {
        flash(`${p.name} is in consult.`);
      }
      if (id === 'asha') setSteps((s) => ({ ...s, started: true }));
    }
    if (nextStatus === 'done') {
      if (p.sitting) {
        setReminders((r) => r + 1);
        setMsgs((m) => [
          ...m,
          {
            id: nextMsgId(),
            from: 'clinic',
            text: `Hi ${p.name.split(' ')[0]}, your next root canal sitting is on Monday at 10:30 AM. Reply YES to confirm.`,
            time: '10:52 AM',
            note: 'Reminder queued for the day before',
          },
        ]);
        flash('Visit finished. Sitting 3 booked and WhatsApp reminder queued.');
      } else {
        flash(`${p.name}'s visit is finished and added to the record.`);
      }
      if (id === 'asha') setSteps((s) => ({ ...s, finished: true }));
    }
  };

  const ask = (id: string) => {
    const q = QUICK_REPLIES.find((x) => x.id === id);
    if (!q || typing) return;
    setMsgs((m) => [...m, { id: nextMsgId(), from: 'patient', text: q.label, time: '10:55 AM' }]);
    setTyping(true);
    later(() => {
      setTyping(false);
      if (id === 'timing') {
        setMsgs((m) => [
          ...m,
          {
            id: nextMsgId(),
            from: 'clinic',
            text: 'We are open 9:30 AM to 8:00 PM today. Would you like to book a slot?',
            time: '10:55 AM',
            note: 'Answered automatically: timings',
          },
        ]);
      } else if (id === 'fee') {
        setMsgs((m) => [
          ...m,
          {
            id: nextMsgId(),
            from: 'clinic',
            text: 'A consultation is ₹400. Reply with a time that suits you and we will hold a slot.',
            time: '10:55 AM',
            note: 'Answered automatically: fees',
          },
        ]);
      } else {
        setMsgs((m) => [
          ...m,
          {
            id: nextMsgId(),
            from: 'clinic',
            text: 'I cannot give medical advice on WhatsApp. I have flagged this to the clinic and a person will call you shortly.',
            time: '10:55 AM',
            note: 'Clinical question: handed to staff',
          },
        ]);
        setTasks((t) =>
          t.some((x) => x.id === 'flag')
            ? t
            : [
                {
                  id: 'flag',
                  name: 'Lata N.',
                  kind: 'Post-op flag',
                  note: 'Reported swelling after root canal. Call first.',
                  urgent: true,
                },
                ...t,
              ]
        );
        flash('Flagged. It is now at the top of Call today.');
      }
      setSteps((s) => ({ ...s, asked: true }));
    }, reduced ? 100 : 850);
  };

  const setCondition = (c: ToothCondition) => {
    setTeeth((t) => ({ ...t, [selTooth]: c }));
  };

  const needsAttention = Object.values(teeth).filter((c) => c === 'rct_needed' || c === 'cavity').length;
  const waiting = queue.filter((p) => p.status === 'arrived').length;
  const nextUp = queue.find((p) => p.status === 'arrived');

  const navItems: AppFrameNavItem[] = [
    { key: 'today', label: 'Today' },
    { key: 'queue', label: 'Queue', count: waiting },
    { key: 'calls', label: 'Call today', count: tasks.length },
    { key: 'chart', label: '3D Chart' },
    { key: 'whatsapp', label: 'WhatsApp' },
    { key: 'patient', label: 'Patient app' },
  ];

  const guide = useMemo(
    () => [
      { done: steps.arrived, text: 'On Queue, mark Asha as arrived', go: 'queue' as Screen },
      { done: steps.started, text: 'Start her consult (or click Call next)', go: 'queue' as Screen },
      { done: steps.finished, text: 'Finish the visit and watch the reminder queue', go: 'queue' as Screen },
      { done: steps.asked, text: 'In WhatsApp, send the swelling message', go: 'whatsapp' as Screen },
    ],
    [steps]
  );
  const nextStep = guide.findIndex((g) => !g.done);

  const selectedCond = teeth[selTooth] || 'healthy';
  const selectedCondMeta = TOOTH_CONDITIONS.find((x) => x.key === selectedCond)!;

  return (
    <section id="demo" className="relative scroll-mt-20 overflow-hidden bg-[#111413] py-20 text-white sm:py-28">
      <div aria-hidden="true" className="hairline-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-num text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#1EC98B]">
                Live demo · 1:1 Svastha One workspace
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.025em]">
                Don’t take our word for it.{' '}
                <span className="text-[#D4E82C]">Run the real workspace.</span>
              </h2>
            </div>
            <p className="max-w-md text-base text-[#C5D1D6] lg:col-span-5 lg:justify-self-end">
              Exact DentRa Bento layout, 3D WebGL tooth chart, live queue drawer, WhatsApp triage, and Patient Portal. Nothing leaves this page.
            </p>
          </div>
        </Reveal>

        {/* Guided steps */}
        <Reveal delay={0.04}>
          <ol className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" aria-label="Try this">
            {guide.map((g, i) => {
              const current = i === nextStep;
              return (
                <li key={g.text}>
                  <button
                    type="button"
                    onClick={() => setScreen(g.go)}
                    className={`flex h-full w-full cursor-pointer items-start gap-3 rounded-[16px] border px-4 py-3.5 text-left transition-colors ${
                      g.done
                        ? 'border-[#1EC98B]/40 bg-[#0E2920]'
                        : current
                          ? 'border-[#D4E82C]/60 bg-[#1B2220]'
                          : 'border-white/12 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono-num text-[10.5px] font-bold ${
                        g.done
                          ? 'bg-[#1EC98B] text-[#111413]'
                          : current
                            ? 'bg-[#D4E82C] text-[#111413]'
                            : 'border border-white/30 text-[#9AA8A3]'
                      }`}
                    >
                      {g.done ? <Check className="h-3 w-3" aria-hidden="true" /> : i + 1}
                    </span>
                    <span
                      className={`text-[13.5px] leading-snug ${
                        g.done ? 'text-[#9AA8A3] line-through decoration-white/30' : 'text-white'
                      }`}
                    >
                      {g.text}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <AnimatePresence>
          {nextStep === -1 && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[#1EC98B]/35 bg-[#0E2920] px-4 py-3 text-sm text-white"
            >
              <span className="flex items-center gap-2 font-medium">
                <Check className="h-4 w-4 text-[#1EC98B]" aria-hidden="true" />
                You ran a full morning at the front desk. Try the{' '}
                <button
                  type="button"
                  onClick={() => setScreen('chart')}
                  className="cursor-pointer font-bold text-[#D4E82C] underline underline-offset-4 hover:text-white"
                >
                  3D Tooth Chart
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => setScreen('today')}
                  className="cursor-pointer font-bold text-[#D4E82C] underline underline-offset-4 hover:text-white"
                >
                  Today&apos;s Bento KPIs
                </button>{' '}
                or{' '}
                <button
                  type="button"
                  onClick={() => setScreen('patient')}
                  className="cursor-pointer font-bold text-[#D4E82C] underline underline-offset-4 hover:text-white"
                >
                  Patient Portal
                </button>
                .
              </span>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-[#1EC98B] hover:underline underline-offset-4"
              >
                <span>Build your plan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal delay={0.08}>
          <div className="relative mt-6">
            <AppFrame
              navItems={navItems}
              activeKey={screen}
              onSelectNav={(k) => setScreen(k as Screen)}
              railPatients={queue}
              onAdvanceRail={advance}
              alerts={tasks.map((t) => ({ label: `${t.name} · ${t.kind}`, target: 'calls' }))}
              rightExtra={
                <button
                  type="button"
                  onClick={reset}
                  className="sv-btn quiet !min-h-[30px] !px-2.5 !text-[11.5px]"
                  title="Reset demo state"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              }
            >
              <div className="relative min-h-[520px] p-4 sm:p-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={screen}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {screen === 'today' && (
                      <TodayBento
                        queue={queue}
                        reminders={reminders}
                        roleView={roleView}
                        onRoleViewChange={setRoleView}
                        onOpenScreen={(s) => setScreen(s)}
                      />
                    )}

                    {screen === 'queue' && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-end justify-between gap-3">
                          <div>
                            <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.015em] text-[#111413]">
                              Queue
                            </h3>
                            <p className="mt-0.5 max-w-[62ch] text-[13px] text-[var(--muted)]">
                              Move patients through the clinic. The next waiting patient gets a &ldquo;you are next&rdquo; WhatsApp message when a consult starts.
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="inline-flex rounded-full bg-[#E8ECEA]/80 p-0.5 text-xs font-semibold">
                              <button
                                type="button"
                                onClick={() => setQueueView('board')}
                                className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                                  queueView === 'board' ? 'bg-white text-[#111413] shadow-2xs' : 'text-[#3A4240]'
                                }`}
                              >
                                Board
                              </button>
                              <button
                                type="button"
                                onClick={() => setQueueView('list')}
                                className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                                  queueView === 'list' ? 'bg-white text-[#111413] shadow-2xs' : 'text-[#3A4240]'
                                }`}
                              >
                                List
                              </button>
                            </div>
                            {nextUp && (
                              <button
                                type="button"
                                onClick={() => advance(nextUp.id)}
                                className="sv-btn primary"
                              >
                                Call next: {nextUp.name}
                              </button>
                            )}
                          </div>
                        </div>

                        {queueView === 'board' ? (
                          <QueueBoard
                            patients={queue}
                            onAdvance={advance}
                            highlightId={nextStep >= 0 && nextStep < 3 ? 'asha' : null}
                          />
                        ) : (
                          <div className="overflow-x-auto rounded-[20px] bg-white/88 shadow-xs">
                            <table className="w-full text-left text-sm">
                              <thead>
                                <tr className="border-b border-black/8 bg-[#F4F5F4]/80 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                                  <th className="px-4 py-3">Time</th>
                                  <th className="px-4 py-3">Patient</th>
                                  <th className="px-4 py-3">Reason</th>
                                  <th className="px-4 py-3">Status</th>
                                  <th className="px-4 py-3 text-right">Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {queue.map((p) => {
                                  const meta = STATUS_CHIP[p.status];
                                  const act =
                                    p.status === 'booked'
                                      ? 'Arrived'
                                      : p.status === 'arrived'
                                        ? 'Start consult'
                                        : p.status === 'in_consult'
                                          ? 'Finish visit'
                                          : null;
                                  return (
                                    <tr key={p.id} className="border-b border-black/5 last:border-0 hover:bg-[#E7F7EE]/45">
                                      <td className="px-4 py-3 font-mono-num text-xs text-[var(--muted)]">{p.time}</td>
                                      <td className="px-4 py-3 font-bold text-[#111413]">{p.name}</td>
                                      <td className="px-4 py-3 text-xs text-[var(--ink-2)]">{p.reason}</td>
                                      <td className="px-4 py-3">
                                        <span className={`chip ${meta.tone}`}>{meta.label}</span>
                                      </td>
                                      <td className="px-4 py-3 text-right">
                                        {act ? (
                                          <button
                                            type="button"
                                            onClick={() => advance(p.id)}
                                            className={`sv-btn !min-h-[28px] !px-3 !text-xs ${
                                              p.status === 'booked' ? 'quiet' : 'primary'
                                            }`}
                                          >
                                            {act}
                                          </button>
                                        ) : (
                                          <span className="text-xs text-[var(--muted)]">Completed</span>
                                        )}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    )}

                    {screen === 'calls' && (
                      <div className="space-y-4">
                        <PageHead
                          title="Call today"
                          sub="Only the exceptions: no reply, lapsed recall, or pain/swelling after a procedure."
                        />
                        <div className="space-y-2.5">
                          <AnimatePresence initial={false}>
                            {tasks.map((t) => (
                              <motion.div
                                key={t.id}
                                initial={reduced ? false : { opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={reduced ? undefined : { opacity: 0, x: 12 }}
                                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                className={`call-card ${t.urgent ? 'urgent' : ''}`}
                              >
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2 font-bold text-[#111413]">
                                    <span>{t.name}</span>
                                    <span className={`chip ${t.urgent ? 'alert' : 'warn'}`}>{t.kind}</span>
                                  </div>
                                  <p className="mt-1 text-[13px] text-[var(--muted)]">{t.note}</p>
                                </div>
                                <div className="flex gap-2">
                                  <button type="button" className="sv-btn primary" onClick={() => flash(`Calling ${t.name}…`)}>
                                    <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Call
                                  </button>
                                  <button
                                    type="button"
                                    className="sv-btn"
                                    onClick={() => setTasks((all) => all.filter((x) => x.id !== t.id))}
                                  >
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" /> Done
                                  </button>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                          {tasks.length === 0 && (
                            <div className="b-card bg-[#E3F9EE]/80 py-10 text-center">
                              <p className="text-sm font-bold text-[#0E7A50]">
                                Nobody to call. Every patient is on track.
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {screen === 'chart' && (
                      <div className="space-y-4">
                        <PageHead
                          title="Dental chart (3D Odontogram)"
                          sub="Rotate, zoom, or tap any tooth in 3D WebGL (FDI notation), then update its clinical condition."
                        />
                        <div className="grid gap-4 lg:grid-cols-12">
                          <div className="lg:col-span-8">
                            <Odontogram3D
                              dentition={dentition}
                              onDentitionChange={(d) => {
                                setDentition(d);
                                setSelTooth(d === 'primary' ? '55' : '16');
                              }}
                              teeth={teeth}
                              selectedCode={selTooth}
                              onSelectTooth={setSelTooth}
                            />
                          </div>
                          <div className="b-card flex flex-col justify-between gap-4 lg:col-span-4">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="sv-label">Selected tooth</span>
                                <span className="chip accent">FDI {selTooth}</span>
                              </div>
                              <h4 className="mt-2 text-lg font-semibold text-[#111413]">
                                Tooth {selTooth} · {selectedCondMeta.label}
                              </h4>
                              <p className="mt-1 text-xs text-[var(--muted)]">
                                Set condition (updates 3D enamel &amp; root shading live):
                              </p>
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {TOOTH_CONDITIONS.map((c) => (
                                  <button
                                    key={c.key}
                                    type="button"
                                    onClick={() => setCondition(c.key)}
                                    className={`sv-btn !min-h-[28px] !px-2.5 !text-[11.5px] ${
                                      selectedCond === c.key ? 'primary' : 'quiet'
                                    }`}
                                  >
                                    {c.label}
                                  </button>
                                ))}
                              </div>
                              {selectedCond === 'rct_needed' && (
                                <div className="mt-3 rounded-[14px] bg-[#E8EEFD] p-3 text-xs text-[#111413]">
                                  <strong>Root canal plan:</strong> Usually 2–3 sittings. Each sitting gets its own WhatsApp reminder automatically.
                                </div>
                              )}
                            </div>
                            <p className="flex items-center gap-2 border-t border-black/8 pt-3 text-xs text-[var(--muted)]">
                              <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                              {needsAttention} {needsAttention === 1 ? 'tooth needs' : 'teeth need'} attention in chart.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {screen === 'whatsapp' && (
                      <div className="space-y-4">
                        <PageHead
                          title="WhatsApp"
                          sub="Pretend to be a patient. Timings and fees are answered automatically; anything clinical goes to Call today."
                        />
                        <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
                          <div
                            ref={threadRef}
                            className="flex max-h-[360px] min-h-[320px] flex-col gap-2.5 overflow-y-auto rounded-[20px] bg-[#E8ECEA]/65 p-4"
                            aria-live="polite"
                          >
                            {msgs.map((m) => (
                              <div
                                key={m.id}
                                className={`bub ${m.from === 'clinic' ? 'out' : ''}`}
                              >
                                <p className="text-[#111413]">{m.text}</p>
                                <div className="mt-1.5 flex items-center justify-between gap-3">
                                  <span className="font-mono-num text-[10px] uppercase tracking-[0.04em] text-[var(--muted)]">
                                    {m.note ?? 'Patient message'}
                                  </span>
                                  <span className="font-mono-num inline-flex items-center gap-1 text-[10px] text-[var(--muted)]">
                                    {m.time}
                                    {m.from === 'clinic' && (
                                      <CheckCheck className="h-3 w-3 text-[#1C46C8]" aria-hidden="true" />
                                    )}
                                  </span>
                                </div>
                              </div>
                            ))}
                            {typing && (
                              <div className="bub out flex gap-1.5 py-3" aria-label="Svastha is typing">
                                {[0, 1, 2].map((i) => (
                                  <span
                                    key={i}
                                    className="typing-dot h-1.5 w-1.5 rounded-full bg-[var(--muted)]"
                                    style={{ animationDelay: `${i * 0.15}s` }}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="b-card">
                            <p className="sv-label">Send as patient</p>
                            <div className="mt-3 grid gap-2">
                              {QUICK_REPLIES.map((q) => (
                                <button
                                  key={q.id}
                                  type="button"
                                  className="sv-btn quiet !justify-start !rounded-[14px] !py-2.5 text-left"
                                  onClick={() => ask(q.id)}
                                  disabled={typing}
                                >
                                  {q.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {screen === 'patient' && (
                      <div className="space-y-4">
                        <PageHead
                          title="Patient Portal (:3001)"
                          sub="Detached warm-sand mobile-first portal where patients sign in via WhatsApp OTP to see their 3D teeth, sittings, and PDFs."
                        />
                        <div className="grid gap-4 rounded-[22px] bg-gradient-to-b from-[#EDE7E0] to-[#F5F5F7] p-4 sm:p-5 lg:grid-cols-12">
                          {/* Left Warm Sand Hero + 2x2 Pastel Bento Tiles */}
                          <div className="space-y-3 lg:col-span-6">
                            <div className="rounded-[20px] bg-[#E9E2D8] p-4 shadow-xs">
                              <p className="text-xs font-semibold text-[#55524D]">Welcome Back · Karthik Kumar</p>
                              <h4 className="mt-1 text-lg font-bold text-[#111413]">Next visit: Thu, 10:30 AM</h4>
                              <p className="text-xs text-[#55524D]">Root canal sitting 2 · Dr. Priya · Sunrise Dental</p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                <span className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-[#111413]">
                                  1 Upcoming
                                </span>
                                <span className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-[#111413]">
                                  3 Teeth noted
                                </span>
                                <span className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-[#111413]">
                                  Paid in full
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2.5">
                              <button
                                type="button"
                                onClick={() => setScreen('chart')}
                                className="cursor-pointer rounded-[18px] bg-[#C8CCFC] p-3.5 text-left transition-transform hover:-translate-y-0.5"
                              >
                                <strong className="block text-sm text-[#111413]">My Teeth</strong>
                                <small className="text-[11.5px] text-[#3A4240]">Read-only 3D chart</small>
                              </button>
                              <div className="rounded-[18px] bg-[#EDE7E0] p-3.5">
                                <Calendar className="mb-1 h-4 w-4 text-[#111413]" aria-hidden="true" />
                                <strong className="block text-sm text-[#111413]">Visits</strong>
                                <small className="text-[11.5px] text-[#3A4240]">1 Upcoming · 3 Done</small>
                              </div>
                              <div className="rounded-[18px] bg-[#E8DC88] p-3.5">
                                <FileText className="mb-1 h-4 w-4 text-[#111413]" aria-hidden="true" />
                                <strong className="block text-sm text-[#111413]">Records</strong>
                                <small className="text-[11.5px] text-[#3A4240]">2 Rx · 3 Reports · 1 Bill</small>
                              </div>
                              <div className="rounded-[18px] bg-[#C6DCD3] p-3.5">
                                <ShieldCheck className="mb-1 h-4 w-4 text-[#111413]" aria-hidden="true" />
                                <strong className="block text-sm text-[#111413]">Privacy</strong>
                                <small className="text-[11.5px] text-[#3A4240]">DPDP export &amp; consent</small>
                              </div>
                            </div>
                          </div>

                          {/* Right Sitting Stepper */}
                          <div className="rounded-[20px] bg-white p-4 shadow-xs lg:col-span-6">
                            <div className="flex items-start justify-between">
                              <div>
                                <span className="sv-label">Treatment plan</span>
                                <h4 className="mt-1 text-base font-bold text-[#111413]">Root canal · Tooth 16</h4>
                              </div>
                              <span className="chip accent">1 / 3 Done</span>
                            </div>
                            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EDE7E0]">
                              <div className="h-full w-1/3 rounded-full bg-[#1C46C8]" />
                            </div>
                            <ol className="mt-4 space-y-2.5 text-xs">
                              <li className="flex items-center justify-between rounded-[14px] bg-[#E3F9EE]/70 px-3 py-2.5">
                                <div>
                                  <strong className="block text-[#111413]">Sitting 1</strong>
                                  <span className="text-[var(--muted)]">Done · Access &amp; cleaning</span>
                                </div>
                                <span className="chip ok">Done</span>
                              </li>
                              <li className="flex items-center justify-between rounded-[14px] bg-[#E8EEFD] px-3 py-2.5">
                                <div>
                                  <strong className="block text-[#111413]">Sitting 2</strong>
                                  <span className="text-[var(--muted)]">Thu, 10:30 AM · Reminder sent</span>
                                </div>
                                <span className="chip accent">Scheduled</span>
                              </li>
                              <li className="flex items-center justify-between rounded-[14px] bg-[#F4F5F4] px-3 py-2.5">
                                <div>
                                  <strong className="block text-[#111413]">Sitting 3</strong>
                                  <span className="text-[var(--muted)]">Date to be set by your dentist</span>
                                </div>
                                <span className="chip">Pending</span>
                              </li>
                            </ol>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Toast (matches .qtoast) */}
                <div aria-live="polite" className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center sm:inset-x-5">
                  <AnimatePresence>
                    {toast && (
                      <motion.div
                        key={toast}
                        initial={reduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="max-w-md rounded-full bg-[#111413] px-4 py-2 text-[13px] font-bold text-white shadow-lg"
                      >
                        {toast}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </AppFrame>
          </div>
        </Reveal>

        <p className="mt-5 text-center text-xs text-[#9AA8A3]">
          Sample patients and numbers, made up for this demo. The real product keeps your clinic&apos;s own data.
        </p>
      </div>
    </section>
  );
}

function PageHead({ title, sub }: { title: string; sub: string }) {
  return (
    <header>
      <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.015em] text-[#111413]">{title}</h3>
      <p className="mt-0.5 max-w-[62ch] text-[13px] text-[var(--muted)]">{sub}</p>
    </header>
  );
}
