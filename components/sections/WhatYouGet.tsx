import { Check, ClipboardList, Globe, Repeat, Video } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/ui/Reveal';

const FREE_ITEMS = [
  'Setup done for you',
  'Your old data moved in (up to about 3,000 patients from one old software)',
  '14-day free trial with sample data',
  'Cancel any time after 3 months',
];

export function WhatYouGet() {
  return (
    <section id="what-you-get" className="scroll-mt-24 py-16 sm:py-24 lg:py-28 2xl:py-36">
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl 2xl:text-5xl">
              Everything your front desk needs, in one place
            </h2>
            <p className="mt-3 text-base text-[var(--ink-2)] sm:text-lg 2xl:text-xl">
              Start with Core. Add what you need as you grow.
            </p>
          </div>
        </Reveal>

        {/* Bento Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          {/* Core */}
          <Reveal direction="left" className="md:col-span-5">
            <GlassCard hoverLift className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <ClipboardList className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Base plan
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">
                Core: Run the clinic
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-2)]">
                Booking and queue, patient records, dentist notes, billing and
                expenses, owner dashboard across all branches, WhatsApp
                confirmation and reminder.
              </p>
            </GlassCard>
          </Reveal>

          {/* Retain (Highlighted) */}
          <Reveal direction="right" delay={0.06} className="md:col-span-7">
            <GlassCard
              strong
              hoverLift
              className="flex h-full flex-col border-[var(--primary)]/30 bg-gradient-to-br from-white/90 to-[var(--primary-soft)]/45 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <Repeat className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
                <Badge tone="primary">Recommended</Badge>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">
                Retain: Bring patients back
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-2)]">
                Everything in Core, plus follow-ups for multi-visit treatments,
                check-up and cleaning recalls, a &ldquo;Call today&rdquo; list,
                an after-treatment message, a WhatsApp receptionist, and a
                recovered-revenue report.
              </p>
              <p className="mt-4 text-xs font-medium text-[var(--muted)]">
                Our WhatsApp receptionist answers timings, fees and bookings only — never medical advice.
              </p>
            </GlassCard>
          </Reveal>

          {/* Discover */}
          <Reveal delay={0.1} direction="up" className="md:col-span-6">
            <GlassCard hoverLift className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <Globe className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
                <Badge tone="muted">Add-on</Badge>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">
                Discover: Be found online
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-2)]">
                A simple, factual website and Google profile upkeep.
              </p>
            </GlassCard>
          </Reveal>

          {/* Studio */}
          <Reveal delay={0.14} direction="up" className="md:col-span-6">
            <GlassCard hoverLift className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <Video className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
                <Badge tone="muted">Add-on</Badge>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">
                Studio: Tell your story
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-2)]">
                Instagram and YouTube content made by our team, approved by your
                dentist before posting.
              </p>
            </GlassCard>
          </Reveal>
        </div>

        {/* Free with every plan strip */}
        <Reveal delay={0.18}>
          <GlassCard strong className="mt-6 p-6 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--primary)]">
              Free with every plan
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FREE_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>

        {/* Small honest note — always above cards, inside section flow */}
        <Reveal delay={0.22}>
          <div className="relative z-10 mt-6 flex items-center gap-3 text-xs leading-relaxed text-[var(--muted)]">
            <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-[var(--line)]" />
            <p className="rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 text-center shadow-xs">
              Our websites and content stay factual: no testimonials, no before/after photos, no &ldquo;best dentist&rdquo; claims. We build to stay within dental advertising guidelines.
            </p>
            <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-[var(--line)]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
