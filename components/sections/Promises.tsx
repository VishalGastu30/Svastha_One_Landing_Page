'use client';

import React from 'react';
import { BadgeIndianRupee, Database, ShieldCheck, UserCheck } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

const PROMISES = [
  {
    code: '01',
    icon: BadgeIndianRupee,
    title: 'Flat fee.',
    body: 'One price per branch. No commission per patient, ever.',
  },
  {
    code: '02',
    icon: Database,
    title: 'Your data is yours.',
    body: 'You can download it any time.',
  },
  {
    code: '03',
    icon: UserCheck,
    title: 'Dentist in control.',
    body: 'Anything clinical on your website or social pages goes live only after your dentist approves it.',
  },
  {
    code: '04',
    icon: ShieldCheck,
    title: 'No pressure.',
    body: '14-day free trial. Cancel any time after 3 months.',
  },
];

export function Promises() {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="py-16 sm:py-24 2xl:py-36">
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
              Our promises
            </h2>
            <p className="text-sm text-[var(--muted)]">
              Plain terms written on every invoice.
            </p>
          </div>
        </Reveal>

        {/* Architectural 1px-hairline spotlight grid (Hustla-inspired) */}
        <Reveal delay={0.08}>
          <div className="mt-8 overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--line)] shadow-sm">
            <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
              {PROMISES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    onPointerMove={handlePointerMove}
                    className="spotlight-cell group bg-white/90 p-7 sm:p-8 transition-colors duration-300 hover:bg-white"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg)]/80 text-[var(--primary)] shadow-xs transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:-rotate-3">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-[var(--muted)] tabular-nums">
                        {item.code}
                      </span>
                    </div>

                    <div className="relative z-10 mt-6">
                      <h3 className="text-lg font-bold text-[var(--ink)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
