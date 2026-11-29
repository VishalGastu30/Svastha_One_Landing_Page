import { BadgeIndianRupee, Database, ShieldCheck, UserCheck } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';

const PROMISES = [
  {
    icon: BadgeIndianRupee,
    title: 'Flat fee.',
    body: 'One price per branch. No commission per patient, ever.',
  },
  {
    icon: Database,
    title: 'Your data is yours.',
    body: 'You can download it any time.',
  },
  {
    icon: UserCheck,
    title: 'Dentist in control.',
    body: 'Anything clinical on your website or social pages goes live only after your dentist approves it.',
  },
  {
    icon: ShieldCheck,
    title: 'No pressure.',
    body: '14-day free trial. Cancel any time after 3 months.',
  },
];

export function Promises() {
  return (
    <section className="py-16 sm:py-24 2xl:py-36">
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
            Our promises
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={idx * 0.06}
                direction={idx % 2 === 0 ? 'left' : 'right'}
              >
                <GlassCard hoverLift className="h-full p-6">
                  <Icon className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                  <h3 className="mt-3.5 text-base font-bold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-2)]">
                    {item.body}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
