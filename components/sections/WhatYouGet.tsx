import {
  Check,
  CheckCircle2,
  ClipboardList,
  Globe,
  MapPin,
  MessageSquareText,
  Repeat,
  ShieldCheck,
  Video,
} from 'lucide-react';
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

        {/* Architectural Hairline-Framed Bento Grid */}
        <div className="mt-10 rounded-[28px] border border-[var(--line)] bg-[var(--line)] p-px shadow-sm">
          <div className="grid gap-px md:grid-cols-12">
            {/* Core */}
            <Reveal direction="left" className="md:col-span-5">
              <GlassCard className="flex h-full flex-col rounded-[27px] rounded-b-none md:rounded-bl-none md:rounded-tr-none border-none p-6 sm:p-7">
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

                {/* Embedded Mini UI */}
                <div className="mt-auto pt-6">
                  <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/85 p-3.5 text-xs">
                    <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      <span>Front desk log</span>
                      <span>Sample data</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 border border-[var(--line)]">
                        <span className="font-semibold text-[var(--ink)]">
                          10:30 AM · Root canal (V2)
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-[var(--success)]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Confirmed
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 border border-[var(--line)]">
                        <span className="font-semibold text-[var(--ink)]">
                          GST Bill #408 recorded
                        </span>
                        <span className="font-mono font-semibold text-[var(--ink-2)] tabular-nums">
                          ₹1,400
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Reveal>

            {/* Retain (Highlighted) */}
            <Reveal direction="right" delay={0.06} className="md:col-span-7">
              <GlassCard
                strong
                className="flex h-full flex-col rounded-[27px] rounded-t-none md:rounded-tl-none md:rounded-br-none md:rounded-tr-[27px] border-none bg-gradient-to-br from-white/95 to-[var(--primary-soft)]/50 p-6 sm:p-7"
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

                {/* Embedded Mini UI */}
                <div className="mt-auto pt-6">
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[var(--primary)]/15 bg-white/90 p-3.5 text-xs">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--primary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                          After-treatment
                        </span>
                        <span className="text-[var(--muted)]">Sample data</span>
                      </div>
                      <p className="mt-2 font-medium text-[var(--ink)]">
                        &ldquo;Any pain or swelling after yesterday&apos;s visit?&rdquo;
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--muted)]">
                        Concerning replies alert front desk immediately.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--primary)]/15 bg-[var(--primary-soft)]/60 p-3.5 text-xs">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--primary)]">
                        <span>Recovered revenue</span>
                        <span className="text-[var(--muted)]">Sample data</span>
                      </div>
                      <p className="mt-1.5 text-2xl font-extrabold text-[var(--ink)] tabular-nums">
                        ₹42,500
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--ink-2)]">
                        Returned multi-visit &amp; recall visits this month
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-medium text-[var(--muted)]">
                    Our WhatsApp receptionist answers timings, fees and bookings only — never medical advice.
                  </p>
                </div>
              </GlassCard>
            </Reveal>

            {/* Discover */}
            <Reveal delay={0.1} direction="up" className="md:col-span-6">
              <GlassCard className="flex h-full flex-col rounded-none md:rounded-bl-[27px] border-none p-6 sm:p-7">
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

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)]/85 px-3.5 py-3 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-bold text-[var(--ink)]">
                          Clinic Name · Google Profile &amp; Site
                        </p>
                        <p className="text-[11px] text-[var(--muted)]">
                          Hours, treatments &amp; WhatsApp booking kept current
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)] border border-[var(--line)]">
                      Sample
                    </span>
                  </div>
                </div>
              </GlassCard>
            </Reveal>

            {/* Studio */}
            <Reveal delay={0.14} direction="up" className="md:col-span-6">
              <GlassCard className="flex h-full flex-col rounded-[27px] rounded-t-none md:rounded-tl-none md:rounded-tr-none md:rounded-bl-none border-none p-6 sm:p-7">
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

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)]/85 px-3.5 py-3 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[var(--offer)] border border-amber-200/70">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-bold text-[var(--ink)]">
                          Draft reel: Toothbrush care basics
                        </p>
                        <p className="text-[11px] text-[var(--muted)]">
                          Held in review until your dentist clicks approve
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-[var(--offer)] border border-amber-200/70">
                      Approval gate
                    </span>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>

        {/* Free with every plan — Architectural Hairline Bar */}
        <Reveal delay={0.18}>
          <div className="mt-6 overflow-hidden rounded-[24px] border border-[var(--line)] bg-white/85 shadow-sm backdrop-blur-md">
            <div className="border-b border-[var(--line)] px-6 py-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                Free with every plan
              </p>
            </div>
            <ul className="grid divide-y divide-[var(--line)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {FREE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 p-5 text-sm font-medium text-[var(--ink)]"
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
