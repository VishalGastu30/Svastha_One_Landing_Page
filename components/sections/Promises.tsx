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
  return (
    <section className="border-t border-[var(--line)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-num text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
                Our promises
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl">
                Plain terms written on every invoice.
              </h2>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 grid divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-white sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {PROMISES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 sm:p-7 transition-colors hover:bg-[var(--bg)]/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--primary)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono-num text-xs font-medium text-[var(--muted)]">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
