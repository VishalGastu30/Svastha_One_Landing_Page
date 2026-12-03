import { ArrowDown, Check, X } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

const FRICTION_POINTS = [
  {
    code: '01',
    title: 'The root canal that stops at visit one',
    body: "Treatments with two or three visits often stop after the first. The patient doesn't return, the treatment stays unfinished, and nobody at the front desk notices until it's too late.",
  },
  {
    code: '02',
    title: 'The six-month cleaning nobody reminds',
    body: 'Recalls depend on someone remembering. Busy weeks pass, the list gets skipped, and patients come back years later with a bigger problem.',
  },
  {
    code: '03',
    title: 'A front desk juggling five things',
    body: "Phone calls, a paper register, prescriptions in WhatsApp photos, bills on a calculator. Records are everywhere, and you can't see how the clinic is really doing.",
  },
];

const BEFORE_ITEMS = [
  'Paper appointment book or scattered spreadsheets',
  'Personal WhatsApp chats mixed with clinic follow-ups',
  'Manual fee calculators with no clear branch profit view',
  '6-month hygiene recalls skipped during busy weeks',
];

const AFTER_ITEMS = [
  'One live queue, patient record, and dentist note flow',
  'Automatic multi-visit and 6-month WhatsApp reminders',
  'Prioritised "Call today" list for unconfirmed visits',
  'Daily GST bills, expenses, and multi-branch owner view',
];

export function Problem() {
  return (
    <section className="border-t border-[var(--line)] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        {/* Asymmetric Editorial Split */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="eyebrow">
                Sound familiar?
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.05] tracking-[-0.025em] text-[var(--ink)] sm:text-4xl lg:text-[clamp(2.4rem,4vw,3.4rem)]">
                You became a dentist to treat patients,{' '}
                <span className="text-[var(--primary)]">
                  not to chase them.
                </span>
              </h2>
              <a
                href="#walkthrough"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
                <span>Here&apos;s what changes</span>
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
              {FRICTION_POINTS.map((item) => (
                <Reveal key={item.code}>
                  <div className="flex gap-5 py-6 sm:gap-7 sm:py-7">
                    <span className="font-serif-display pt-0.5 text-[32px] font-semibold leading-none tracking-[-0.03em] text-[var(--primary)]">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--ink)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)] sm:text-base">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Before vs. After Comparison (DentRa Bento) */}
        <Reveal delay={0.08}>
          <div className="mt-16 grid overflow-hidden rounded-[24px] border border-white/85 bg-white/84 shadow-[0_10px_30px_rgba(17,20,19,0.04)] backdrop-blur-md md:grid-cols-2">
            <div className="bg-[#E8ECEA]/65 p-6 sm:p-8">
              <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Today&apos;s patchwork
              </p>
              <ul className="mt-5 space-y-3.5">
                {BEFORE_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[var(--ink-2)]"
                  >
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--line)] bg-white/92 p-6 sm:p-8 md:border-t-0 md:border-l">
              <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                With Svastha One
              </p>
              <ul className="mt-5 space-y-3.5">
                {AFTER_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-[var(--ink)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
