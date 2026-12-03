'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';

const STEPS = [
  {
    code: '01',
    when: 'Booking',
    short: 'Booked',
    title: 'A visit is booked and confirmed on WhatsApp.',
    body: 'Walk-ins and online bookings land in one queue. The patient gets a confirmation without anyone typing it.',
    visual: { kind: 'chip', tone: 'ok', text: 'Confirmed on WhatsApp' },
  },
  {
    code: '02',
    when: 'Day before',
    short: 'Reminder',
    title: 'A reminder goes out the day before.',
    body: 'Patients reply YES or ask to reschedule. Anyone who stays silent drops onto the Call today list, so the chair is not left empty.',
    visual: { kind: 'bubble', text: 'Hi Asha, your root canal sitting 2 is tomorrow at 10:30 AM. Reply YES to confirm.' },
  },
  {
    code: '03',
    when: 'Arrival',
    short: 'Arrived',
    title: 'The front desk marks them arrived.',
    body: 'One tap moves the card from Expected to Waiting. When a consult starts, the next patient is told they are next.',
    visual: { kind: 'chip', tone: 'accent', text: 'Waiting · 1 ahead' },
  },
  {
    code: '04',
    when: 'In the chair',
    short: 'Consult',
    title: 'The dentist charts teeth & sets the next sitting.',
    body: '3D tooth notes, structured prescriptions, and treatment sittings stay on one record. Choosing the next interval queues the next reminder automatically.',
    visual: { kind: 'chip', tone: 'accent', text: 'Sitting 3 of 3 · Monday 10:30' },
  },
  {
    code: '05',
    when: '1 to 2 days later',
    short: 'Check-in',
    title: 'A short check-in asks about pain or swelling.',
    body: 'Good replies stay quiet. A concerning reply goes straight to the top of Call today for a person to ring.',
    visual: { kind: 'chip', tone: 'alert', text: 'Post-op flag · call first' },
  },
  {
    code: '06',
    when: '6 months on',
    short: 'Recall',
    title: 'The cleaning recall sends itself, and the loop restarts.',
    body: 'No register to check. Patients are invited back on time, and your recovered-revenue report shows who returned.',
    visual: { kind: 'chip', tone: 'ok', text: 'Recall sent · back to step 01' },
  },
] as const;

const R = 118;
const C = 160;
const nodePos = (i: number) => {
  const a = ((-90 + i * (360 / STEPS.length)) * Math.PI) / 180;
  return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
};

export function PatientLoop() {
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 62%', 'end 70%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.35 });
  const progress = reduced ? scrollYProgress : smooth;
  const ring = useTransform(progress, [0, 1], [0.02, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length + 0.12)));
    setActive((prev) => (prev === idx ? prev : idx));
  });

  const jumpTo = (i: number) => {
    setActive(i);
    itemRefs.current[i]?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  return (
    <section id="walkthrough" className="relative scroll-mt-20 border-t border-[var(--line)] bg-white/75 py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky loop diagram */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow">The patient loop</p>
                <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.025em]">
                  One quiet system from first booking to the <span className="text-[var(--primary)]">next recall.</span>
                </h2>
              </Reveal>

              <div className="mt-6 flex flex-wrap gap-1.5 lg:hidden" role="group" aria-label="Jump to loop step">
                {STEPS.map((s, i) => (
                  <button
                    key={s.code}
                    type="button"
                    onClick={() => jumpTo(i)}
                    className={`rounded-full border px-3 py-1.5 font-mono-num text-[11px] font-semibold transition-colors cursor-pointer ${
                      i === active
                        ? 'border-[#111413] bg-[#111413] text-white'
                        : 'border-[rgba(17,20,19,0.12)] bg-white text-[var(--ink-2)]'
                    }`}
                  >
                    {s.code} · {s.short}
                  </button>
                ))}
              </div>

              <div className="glass relative mx-auto mt-8 hidden aspect-square w-full max-w-[340px] p-5 lg:block">
                <svg viewBox="0 0 320 320" className="h-full w-full overflow-visible" aria-hidden="true">
                  <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(17,20,19,0.08)" strokeWidth="2.5" />
                  <motion.circle
                    cx={C}
                    cy={C}
                    r={R}
                    fill="none"
                    stroke="#1EC98B"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    transform={`rotate(-90 ${C} ${C})`}
                    style={{ pathLength: ring }}
                  />
                  {STEPS.map((s, i) => {
                    const { x, y } = nodePos(i);
                    const on = i <= active;
                    const cur = i === active;
                    return (
                      <g key={s.code}>
                        {cur && <circle cx={x} cy={y} r="22" fill="#1EC98B" opacity="0.18" />}
                        <circle
                          cx={x}
                          cy={y}
                          r="15"
                          fill={on ? '#111413' : '#FFFFFF'}
                          stroke={on ? '#111413' : 'rgba(17,20,19,0.2)'}
                          strokeWidth="2"
                          style={{ transition: 'fill 220ms ease, stroke 220ms ease' }}
                        />
                        <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600" fill={on ? '#fff' : 'var(--muted)'}>
                          {s.code}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                {STEPS.map((s, i) => {
                  const { x, y } = nodePos(i);
                  return (
                    <button
                      key={s.code}
                      type="button"
                      onClick={() => jumpTo(i)}
                      aria-label={`Jump to step ${s.code}: ${s.short}`}
                      aria-current={i === active ? 'step' : undefined}
                      style={{ left: `${(x / 320) * 100}%`, top: `${(y / 320) * 100}%` }}
                      className="absolute h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-transparent cursor-pointer"
                    />
                  );
                })}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="sv-label">Now</span>
                  <span className="mt-2 font-serif-display text-[28px] font-semibold leading-none tracking-[-0.02em] text-[#111413]">
                    {STEPS[active].short}
                  </span>
                  <span className="font-mono-num mt-2 text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">{STEPS[active].when}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="lg:col-span-7">
            <ol ref={listRef} className="relative">
              <span aria-hidden="true" className="absolute bottom-3 left-[19px] top-3 w-px bg-[var(--line)]" />
              <motion.span
                aria-hidden="true"
                className="absolute bottom-3 left-[18px] top-3 w-[3px] origin-top rounded-full bg-[#1EC98B]"
                style={{ scaleY: reduced ? 1 : progress }}
              />
              {STEPS.map((s, i) => {
                const on = i <= active;
                return (
                  <li
                    key={s.code}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    className="relative pb-12 pl-14 last:pb-2 sm:pb-16"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono-num text-[12px] font-semibold transition-colors duration-200 ${
                        on
                          ? 'border-[#111413] bg-[#111413] text-white'
                          : 'border-[rgba(17,20,19,0.18)] bg-white text-[var(--muted)]'
                      }`}
                    >
                      {s.code}
                    </span>
                    <Reveal>
                      <p className="eyebrow !text-[var(--muted)]">{s.when}</p>
                      <h3 className="mt-2 text-[clamp(1.4rem,2.2vw,1.85rem)] font-semibold leading-[1.12] tracking-[-0.02em]">{s.title}</h3>
                      <p className="mt-2.5 max-w-[56ch] text-base leading-relaxed text-[var(--ink-2)]">{s.body}</p>
                      <div className="mt-4">
                        {s.visual.kind === 'bubble' ? (
                          <div className="bub out !ml-0 max-w-[420px] !rounded-[16px_16px_16px_6px]">{s.visual.text}</div>
                        ) : (
                          <span className={`chip ${s.visual.tone} !px-3 !py-1.5 !text-[11px]`}>{s.visual.text}</span>
                        )}
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
