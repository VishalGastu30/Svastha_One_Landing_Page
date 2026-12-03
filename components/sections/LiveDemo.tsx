'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCheck,
  ClipboardList,
  LayoutDashboard,
  MessageCircle,
  Phone,
  RotateCcw,
  Stethoscope,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { AppFrame } from '@/components/demo/AppFrame';
import { QueueBoard, type QueuePatient } from '@/components/demo/QueueBoard';

type Screen = 'today' | 'queue' | 'calls' | 'whatsapp' | 'chart';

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

const CONDITIONS = [
  { key: 'healthy', label: 'Healthy' },
  { key: 'cavity', label: 'Cavity' },
  { key: 'filled', label: 'Filled' },
  { key: 'rct_needed', label: 'Root canal needed' },
  { key: 'rct_done', label: 'Root canal done' },
  { key: 'crown', label: 'Crown' },
  { key: 'missing', label: 'Missing' },
] as const;
type Condition = (typeof CONDITIONS)[number]['key'];

const MARK: Record<Condition, string> = {
  healthy: '', cavity: '●', filled: '■', rct_needed: '!', rct_done: '✓', crown: '▲', missing: '×',
};

const UPPER = ['18', '17', '16', '15', '14', '13', '12', '11'];
const LOWER = ['48', '47', '46', '45', '44', '43', '42', '41'];

const QUICK_REPLIES: { id: string; label: string }[] = [
  { id: 'timing', label: 'What are your timings today?' },
  { id: 'fee', label: 'How much is a consultation?' },
  { id: 'pain', label: 'My tooth is swelling after the root canal' },
];

const NAV: { key: Screen; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'today', label: 'Today', icon: LayoutDashboard },
  { key: 'queue', label: 'Queue', icon: CalendarCheck2 },
  { key: 'calls', label: 'Call today', icon: Phone },
  { key: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { key: 'chart', label: 'Dental chart', icon: Stethoscope },
];

const BARS = [
  { label: 'Wk 1', value: 8200 },
  { label: 'Wk 2', value: 14600 },
  { label: 'Wk 3', value: 21900 },
  { label: 'Wk 4', value: 42500 },
];

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export function LiveDemo() {
  const reduced = useReducedMotion();
  const [screen, setScreen] = useState<Screen>('queue');
  const [queue, setQueue] = useState<QueuePatient[]>(INITIAL_QUEUE);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [msgs, setMsgs] = useState<Msg[]>(INITIAL_MSGS);
  const [typing, setTyping] = useState(false);
  const [reminders, setReminders] = useState(0);
  const [teeth, setTeeth] = useState<Record<string, Condition>>({ '16': 'rct_needed', '26': 'healthy', '46': 'filled', '47': 'cavity' });
  const [selTooth, setSelTooth] = useState<string | null>('16');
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

  const flash = useCallback((text: string) => {
    setToast(text);
    later(() => setToast((cur) => (cur === text ? null : cur)), 3600);
  }, [later]);

  const reset = () => {
    clearTimers();
    setTyping(false);
    setQueue(INITIAL_QUEUE);
    setTasks(INITIAL_TASKS);
    setMsgs(INITIAL_MSGS);
    setReminders(0);
    setSteps({ arrived: false, started: false, finished: false, asked: false });
    setToast(null);
    setTeeth({ '16': 'rct_needed', '26': 'healthy', '46': 'filled', '47': 'cavity' });
    setSelTooth('16');
  };

  const advance = (id: string) => {
    const p = queue.find((x) => x.id === id);
    if (!p) return;
    const nextStatus = { booked: 'arrived', arrived: 'in_consult', in_consult: 'done', done: 'done' }[p.status] as QueuePatient['status'];
    setQueue((q) => q.map((x) => (x.id === id ? { ...x, status: nextStatus } : x)));

    if (nextStatus === 'arrived') {
      flash(`${p.name} is waiting. The front desk sees it straight away.`);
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
        flash('Visit finished. Next sitting booked and a WhatsApp reminder is queued.');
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
        setTasks((t) => (t.some((x) => x.id === 'flag') ? t : [{ id: 'flag', name: 'Lata N.', kind: 'Post-op flag', note: 'Reported swelling after root canal. Call first.', urgent: true }, ...t]));
        flash('Flagged. It is now at the top of Call today.');
      }
      setSteps((s) => ({ ...s, asked: true }));
    }, reduced ? 100 : 950);
  };

  const setCondition = (c: Condition) => {
    if (!selTooth) return;
    setTeeth((t) => ({ ...t, [selTooth]: c }));
  };

  const needsAttention = Object.values(teeth).filter((c) => c === 'rct_needed' || c === 'cavity').length;
  const waiting = queue.filter((p) => p.status === 'arrived').length;
  const seen = queue.filter((p) => p.status === 'done').length;

  const guide = useMemo(
    () => [
      { done: steps.arrived, text: 'On Queue, mark Asha as arrived', go: 'queue' as Screen },
      { done: steps.started, text: 'Start her consult', go: 'queue' as Screen },
      { done: steps.finished, text: 'Finish the visit and watch the reminder queue', go: 'queue' as Screen },
      { done: steps.asked, text: 'In WhatsApp, send the swelling message', go: 'whatsapp' as Screen },
    ],
    [steps]
  );
  const nextStep = guide.findIndex((g) => !g.done);

  return (
    <section id="demo" className="relative scroll-mt-20 overflow-hidden bg-[var(--ink)] py-20 text-[var(--surface)] sm:py-28">
      <div aria-hidden="true" className="hairline-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-num text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#9DB4F5]">
                Live demo · Sample clinic
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.025em]">
                Don’t take our word for it.{' '}
                <span className="text-[#9DB4F5]">Run the front desk.</span>
              </h2>
            </div>
            <p className="max-w-md text-base text-[#C5D1D6] lg:col-span-5 lg:justify-self-end">
              This is the real Svastha One screen layout with made-up patients. Move people through the queue, send a
              WhatsApp, flag a problem. Nothing leaves this page.
            </p>
          </div>
        </Reveal>

        {/* Guided steps */}
        <Reveal delay={0.05}>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-[10px] border border-[rgba(248,250,250,0.16)] bg-[rgba(248,250,250,0.16)] sm:grid-cols-2 lg:grid-cols-4" aria-label="Try this">
            {guide.map((g, i) => {
              const current = i === nextStep;
              return (
                <li key={g.text}>
                  <button
                    type="button"
                    onClick={() => setScreen(g.go)}
                    className={`flex h-full w-full cursor-pointer items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                      g.done ? 'bg-[#0f2a22]' : current ? 'bg-[#16303d]' : 'bg-[var(--ink)] hover:bg-[#16303d]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono-num text-[10.5px] ${
                        g.done
                          ? 'border-[#4ADE80] bg-[#4ADE80] text-[var(--ink)]'
                          : current
                            ? 'border-[#9DB4F5] text-[#9DB4F5]'
                            : 'border-[rgba(248,250,250,0.3)] text-[#8FA3AD]'
                      }`}
                    >
                      {g.done ? <Check className="h-3 w-3" aria-hidden="true" /> : i + 1}
                    </span>
                    <span className={`text-[13.5px] leading-snug ${g.done ? 'text-[#8FA3AD] line-through decoration-[rgba(248,250,250,0.3)]' : 'text-[var(--surface)]'}`}>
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
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#4ADE80]/35 bg-[#0f2a22] px-4 py-3 text-sm text-[var(--surface)]"
            >
              <span className="flex items-center gap-2 font-medium">
                <Check className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                You just ran a full morning at the front desk. Try the{' '}
                <button
                  type="button"
                  onClick={() => setScreen('chart')}
                  className="font-bold text-[#9DB4F5] underline underline-offset-4 hover:text-white cursor-pointer"
                >
                  Dental chart
                </button>{' '}
                or{' '}
                <button
                  type="button"
                  onClick={() => setScreen('today')}
                  className="font-bold text-[#9DB4F5] underline underline-offset-4 hover:text-white cursor-pointer"
                >
                  Today&apos;s summary
                </button>
                .
              </span>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-[#4ADE80] hover:underline underline-offset-4"
              >
                <span>Build your plan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal delay={0.1}>
          <div className="relative mt-6">
            <AppFrame
              sidebar={
                <nav
                  aria-label="Demo screens"
                  className="sv-nav no-scrollbar flex shrink-0 gap-1 overflow-x-auto border-b border-[var(--line)] bg-[var(--surface)] p-2 md:w-[188px] md:flex-col md:gap-0 md:border-b-0 md:border-r md:p-3"
                >
                  <div className="brand hidden px-2 pb-2 pt-1 md:block">Svastha One</div>
                  <h4 className="hidden md:block">Daily</h4>
                  {NAV.map((n) => {
                    const Icon = n.icon;
                    const count = n.key === 'calls' ? tasks.length : n.key === 'queue' ? waiting : 0;
                    return (
                      <button
                        key={n.key}
                        type="button"
                        aria-current={screen === n.key ? 'page' : undefined}
                        onClick={() => setScreen(n.key)}
                        className="!w-auto whitespace-nowrap md:!w-full"
                      >
                        <Icon />
                        <span>{n.label}</span>
                        {count > 0 && (
                          <span className="ml-auto rounded-full bg-[var(--error)] px-1.5 py-[3px] font-mono-num text-[10px] leading-none text-white">
                            {count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                  <button type="button" onClick={reset} className="!w-auto whitespace-nowrap text-[var(--muted)] md:!mt-auto md:!w-full md:!pt-6">
                    <RotateCcw />
                    <span>Reset demo</span>
                  </button>
                </nav>
              }
            >
              <div className="relative min-h-[470px] p-3 sm:p-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={screen}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {screen === 'today' && (
                      <div>
                        <PageHead title="Today" sub="Sunrise Dental, Branch 1. Sample numbers that react to what you do." />
                        <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-[10px] border border-[var(--line)] lg:grid-cols-4">
                          <div className="sv-stat"><span className="label">Seen today</span><b>{seen}</b><small>of {queue.length} booked</small></div>
                          <div className="sv-stat hot"><span className="label">Waiting</span><b>{waiting}</b><small>in the chair queue</small></div>
                          <div className="sv-stat"><span className="label">Reminders queued</span><b>{reminders}</b><small>WhatsApp, automatic</small></div>
                          <div className="sv-stat good"><span className="label">Recovered, 30 days</span><b>{rupees(42500)}</b><small>sample figure</small></div>
                        </div>
                        <div className="mt-5 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] p-4">
                          <div className="flex items-baseline justify-between">
                            <span className="sv-label">Revenue from returned patients</span>
                            <span className="chip warn">Sample</span>
                          </div>
                          <div className="mt-4 grid gap-2.5">
                            {BARS.map((b) => (
                              <div key={b.label} className="grid grid-cols-[44px_1fr] items-center gap-3 text-[12.5px]">
                                <span className="font-mono-num text-[var(--muted)]">{b.label}</span>
                                <div className="sv-bar">
                                  <i style={{ width: `${(b.value / 42500) * 100}%` }} />
                                  <span className="font-mono-num absolute left-2 top-1/2 -translate-y-1/2 text-[11.5px] text-white">{rupees(b.value)}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {screen === 'queue' && (
                      <div>
                        <PageHead title="Queue" sub="Move patients through the clinic. The next patient is told when a consult starts." />
                        <div className="mt-4">
                          <QueueBoard
                            patients={queue}
                            onAdvance={advance}
                            highlightId={nextStep >= 0 && nextStep < 3 ? 'asha' : null}
                          />
                        </div>
                      </div>
                    )}

                    {screen === 'calls' && (
                      <div>
                        <PageHead title="Call today" sub="Only the exceptions: no reply, lapsed, or pain after a procedure." />
                        <div className="mt-4 overflow-hidden rounded-[10px] border border-[var(--line)]">
                          <AnimatePresence initial={false}>
                            {tasks.map((t) => (
                              <motion.div
                                key={t.id}
                                layout={!reduced}
                                initial={reduced ? false : { opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                style={{ overflow: 'hidden' }}
                              >
                                <div className={`call-card ${t.urgent ? 'urgent' : ''}`}>
                                  <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 font-bold">
                                      {t.name}
                                      <span className={`chip ${t.urgent ? 'alert' : 'warn'}`}>{t.kind}</span>
                                    </div>
                                    <p className="mt-0.5 text-[13px] text-[var(--muted)]">{t.note}</p>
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
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                          {tasks.length === 0 && (
                            <p className="bg-[var(--success-soft)] px-4 py-8 text-center text-[14px] font-bold text-[var(--success)]">
                              Nobody to call. Every patient is on track.
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {screen === 'whatsapp' && (
                      <div>
                        <PageHead title="WhatsApp" sub="Pretend to be a patient. Timings and fees are answered; anything clinical goes to a person." />
                        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_260px]">
                          <div ref={threadRef} className="flex max-h-[340px] min-h-[300px] flex-col gap-2 overflow-y-auto rounded-[10px] border border-[var(--line)] bg-[var(--surface-muted)] p-3" aria-live="polite">
                            {msgs.map((m) => (
                              <motion.div
                                key={m.id}
                                initial={reduced ? false : { opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                className={`bub ${m.from === 'clinic' ? 'out' : ''}`}
                              >
                                <p>{m.text}</p>
                                <div className="mt-1.5 flex items-center justify-between gap-3">
                                  <span className="font-mono-num text-[10.5px] uppercase tracking-[0.04em] text-[var(--muted)]">
                                    {m.note ?? 'Patient message'}
                                  </span>
                                  <span className="font-mono-num inline-flex items-center gap-1 text-[10px] text-[var(--muted)]">
                                    {m.time}
                                    {m.from === 'clinic' && (
                                      <CheckCheck className="h-3 w-3 text-[var(--primary)]" aria-hidden="true" />
                                    )}
                                  </span>
                                </div>
                              </motion.div>
                            ))}
                            {typing && (
                              <div className="bub out flex gap-1 py-3" aria-label="Svastha is typing">
                                {[0, 1, 2].map((i) => (
                                  <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-[var(--muted)]" style={{ animationDelay: `${i * 0.15}s` }} />
                                ))}
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="sv-label">Send as patient</p>
                            <div className="mt-2 grid gap-2">
                              {QUICK_REPLIES.map((q) => (
                                <button key={q.id} type="button" className="sv-btn quiet !justify-start !py-2 text-left" onClick={() => ask(q.id)} disabled={typing}>
                                  {q.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {screen === 'chart' && (
                      <div>
                        <PageHead title="Dental chart" sub="Tap a tooth, then set its condition. Right side shown, sample patient." />
                        <div className="mt-4 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] p-3 sm:p-4">
                          {[UPPER, LOWER].map((row, ri) => (
                            <div key={ri} className={ri ? 'mt-3' : ''}>
                              <p className="sv-label mb-1.5">{ri ? 'Lower right' : 'Upper right'}</p>
                              <div className="grid grid-cols-8 gap-1 sm:gap-1.5">
                                {row.map((code) => {
                                  const c = teeth[code] ?? 'healthy';
                                  return (
                                    <button
                                      key={code}
                                      type="button"
                                      onClick={() => setSelTooth(code)}
                                      aria-pressed={selTooth === code}
                                      aria-label={`Tooth ${code}: ${CONDITIONS.find((x) => x.key === c)?.label}`}
                                      className={`tooth c-${c} ${selTooth === code ? 'sel' : ''}`}
                                    >
                                      <span className="code">{code}</span>
                                      <span className="mark" aria-hidden="true">{MARK[c]}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-dashed border-[var(--line)] pt-3">
                            {CONDITIONS.map((c) => (
                              <button
                                key={c.key}
                                type="button"
                                className={`sv-btn ${selTooth && (teeth[selTooth] ?? 'healthy') === c.key ? 'primary' : 'quiet'}`}
                                onClick={() => setCondition(c.key)}
                                disabled={!selTooth}
                              >
                                {c.label}
                              </button>
                            ))}
                          </div>
                          <AnimatePresence initial={false}>
                            {selTooth && teeth[selTooth] === 'rct_needed' && (
                              <motion.p
                                key="plan"
                                initial={reduced ? false : { opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="mt-3 border-l-4 border-[var(--primary)] bg-[var(--primary-soft)] px-3 py-2.5 text-[13.5px]"
                              >
                                <strong>Tooth {selTooth}: root canal.</strong> Usually two or three sittings. In Svastha One each sitting gets its own reminder, so the treatment does not stop after visit one.
                              </motion.p>
                            )}
                          </AnimatePresence>
                          <p className="mt-3 flex items-center gap-2 text-[12.5px] text-[var(--muted)]">
                            <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                            {needsAttention} {needsAttention === 1 ? 'tooth needs' : 'teeth need'} attention on this side.
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Toast (same role as the app's .qtoast) */}
                <div aria-live="polite" className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center sm:inset-x-5">
                  <AnimatePresence>
                    {toast && (
                      <motion.div
                        key={toast}
                        initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-md rounded-[4px] border border-[var(--ink)] bg-[var(--ink)] px-3.5 py-2.5 text-[13px] font-bold text-[var(--surface)] shadow-lg"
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

        <p className="mt-5 text-center text-xs text-[#8FA3AD]">
          Sample patients and numbers, made up for this demo. The real product keeps your clinic&apos;s own data.
        </p>
      </div>
    </section>
  );
}

function PageHead({ title, sub }: { title: string; sub: string }) {
  return (
    <header>
      <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.015em] text-[var(--ink)]">{title}</h3>
      <p className="mt-1 max-w-[62ch] text-[13.5px] text-[var(--muted)]">{sub}</p>
    </header>
  );
}
