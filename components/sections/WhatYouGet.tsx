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
    <section
      id="what-you-get"
      className="scroll-mt-20 border-t border-[var(--line)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono-num text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
              What you get
            </p>
            <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[42px]">
              Everything your front desk needs,{' '}
              <em className="italic font-normal text-[var(--primary)]">in one place.</em>
            </h2>
            <p className="mt-3 text-base text-[var(--ink-2)] sm:text-lg">
              Start with Core. Add what you need as you grow.
            </p>
          </div>
        </Reveal>

        {/* Clean Floating Bento — Plans on white/sage, Add-ons on warm linen */}
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          {/* Core */}
          <Reveal className="md:col-span-5">
            <GlassCard hoverLift className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <ClipboardList className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <span className="font-mono-num text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
                  Base plan
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">
                Core: Run the clinic
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                Booking and queue, patient records, dentist notes, billing and
                expenses, owner dashboard across all branches, WhatsApp
                confirmation and reminder.
              </p>

              <div className="mt-auto pt-6">
                <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5 text-xs">
                  <div className="mb-2 flex items-center justify-between font-mono-num text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                    <span>Front desk log</span>
                    <span>Sample data</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between rounded-lg border border-[var(--line)] bg-white px-2.5 py-2">
                      <span className="font-semibold text-[var(--ink)]">
                        10:30 AM · Root canal (V2)
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--success)]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Confirmed
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-[var(--line)] bg-white px-2.5 py-2">
                      <span className="font-semibold text-[var(--ink)]">
                        GST Bill #408 recorded
                      </span>
                      <span className="tabular-nums font-semibold text-[var(--ink-2)]">
                        ₹1,400
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          {/* Retain (Recommended) */}
          <Reveal delay={0.05} className="md:col-span-7">
            <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-[var(--primary)]/25 bg-[var(--primary-soft)]/70 p-6 sm:p-7 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <Repeat className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <Badge tone="primary">Recommended</Badge>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">
                Retain: Bring patients back
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                Everything in Core, plus follow-ups for multi-visit treatments,
                check-up and cleaning recalls, a &ldquo;Call today&rdquo; list,
                an after-treatment message, a WhatsApp receptionist, and a
                recovered-revenue report.
              </p>

              <div className="mt-auto pt-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--line)] bg-white p-3.5 text-xs">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--primary)]">
                      <span className="inline-flex items-center gap-1.5">
                        <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                        After-treatment
                      </span>
                      <span className="font-mono-num text-[10px] text-[var(--muted)]">Sample</span>
                    </div>
                    <p className="mt-2 font-medium text-[var(--ink)]">
                      &ldquo;Any pain or swelling after yesterday&apos;s visit?&rdquo;
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--muted)]">
                      Concerning replies alert front desk right away.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--primary)]/20 bg-white p-3.5 text-xs">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--primary)]">
                      <span>Recovered revenue</span>
                      <span className="font-mono-num text-[10px] text-[var(--muted)]">Sample</span>
                    </div>
                    <p className="tabular-nums mt-1.5 text-2xl font-bold text-[var(--ink)]">
                      ₹42,500
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--ink-2)]">
                      Returned multi-visit &amp; recall visits this month
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs font-medium text-[var(--ink-2)]">
                  Our WhatsApp receptionist answers timings, fees and bookings only — never medical advice.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Discover */}
          <Reveal delay={0.08} className="md:col-span-6">
            <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface-muted)] p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <Globe className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <Badge tone="muted">Add-on</Badge>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">
                Discover: Be found online
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                A simple, factual website and Google profile upkeep.
              </p>

              <div className="mt-auto pt-5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-white px-3.5 py-3 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[var(--ink)]">
                        Clinic Name · Google Profile &amp; Site
                      </p>
                      <p className="text-[11px] text-[var(--muted)]">
                        Hours, treatments &amp; WhatsApp booking kept current
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-num shrink-0 rounded-full border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 text-[10px] font-medium uppercase text-[var(--muted)]">
                    Sample
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Studio */}
          <Reveal delay={0.12} className="md:col-span-6">
            <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface-muted)] p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <Video className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                <Badge tone="muted">Add-on</Badge>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[var(--ink)]">
                Studio: Tell your story
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                Instagram and YouTube content made by our team, approved by your
                dentist before posting.
              </p>

              <div className="mt-auto pt-5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-white px-3.5 py-3 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-[var(--offer-soft)] text-[var(--offer)]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[var(--ink)]">
                        Draft reel: Toothbrush care basics
                      </p>
                      <p className="text-[11px] text-[var(--muted)]">
                        Held in review until your dentist clicks approve
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-amber-200 bg-[var(--offer-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--offer)]">
                    Approval gate
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Free with every plan strip */}
        <Reveal delay={0.15}>
          <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
            <div className="border-b border-[var(--line)] px-6 py-3">
              <p className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                Included free with every plan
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

        <p className="mt-5 text-center text-xs leading-relaxed text-[var(--muted)]">
          Our websites and content stay factual: no testimonials, no before/after photos, no &ldquo;best dentist&rdquo; claims. We build to stay within dental advertising guidelines.
        </p>
      </div>
    </section>
  );
}
