import React from 'react';
import {
  Building2,
  CalendarCheck2,
  CheckCircle2,
  DatabaseBackup,
  FileCheck2,
  IndianRupee,
  MessageSquareText,
  PhoneCall,
  ReceiptIndianRupee,
  Repeat,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface TickerItem {
  label: string;
  icon: LucideIcon;
  tone?: 'primary' | 'neutral';
}

const WORKFLOW_ITEMS: TickerItem[] = [
  { label: 'Booking & waiting queue', icon: CalendarCheck2, tone: 'primary' },
  { label: 'Multi-visit root canal follow-ups', icon: Repeat },
  { label: '6-month cleaning recalls', icon: Sparkles, tone: 'primary' },
  { label: '"Call today" priority list', icon: PhoneCall },
  { label: '1-2 day post-visit check-ins', icon: MessageSquareText },
  { label: 'Multi-branch owner dashboard', icon: Building2, tone: 'primary' },
  { label: 'Daily bills & expense log', icon: ReceiptIndianRupee },
  { label: 'Up to ~3,000 patients moved free', icon: DatabaseBackup },
];

const GUARANTEE_ITEMS: TickerItem[] = [
  { label: 'Flat fee per branch', icon: IndianRupee, tone: 'primary' },
  { label: 'No commission per patient', icon: ShieldCheck },
  { label: '1,000 WhatsApp messages / mo included', icon: MessageSquareText },
  { label: 'Timings & fees only (no medical advice)', icon: FileCheck2, tone: 'primary' },
  { label: 'Dentist approves clinical posts', icon: UserCheck },
  { label: 'Download your data any time', icon: DatabaseBackup },
  { label: '14-day free sample trial', icon: CheckCircle2, tone: 'primary' },
  { label: 'Cancel any time after 3 months', icon: CalendarCheck2 },
];

function TickerPill({ item }: { item: TickerItem }) {
  const Icon = item.icon;
  const isPrimary = item.tone === 'primary';
  return (
    <li
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold tracking-tight whitespace-nowrap shadow-xs backdrop-blur-md transition-colors ${
        isPrimary
          ? 'border-[var(--primary)]/20 bg-[var(--primary-soft)]/80 text-[var(--ink)]'
          : 'border-[var(--line)] bg-white/80 text-[var(--ink-2)]'
      }`}
    >
      <Icon
        className={`h-3.5 w-3.5 shrink-0 ${
          isPrimary ? 'text-[var(--primary)]' : 'text-[var(--muted)]'
        }`}
        aria-hidden="true"
      />
      <span>{item.label}</span>
    </li>
  );
}

function TickerRow({
  items,
  direction,
}: {
  items: TickerItem[];
  direction: 'left' | 'right';
}) {
  const trackClass =
    direction === 'left' ? 'ticker-track-left' : 'ticker-track-right';

  return (
    <div className="flex w-full overflow-x-clip py-1">
      <div className={`flex w-max shrink-0 items-center gap-3 ${trackClass}`}>
        <ul className="flex shrink-0 items-center gap-3 pr-3">
          {items.map((item) => (
            <TickerPill key={`${direction}-a-${item.label}`} item={item} />
          ))}
        </ul>
        <ul aria-hidden="true" className="ticker-clone flex shrink-0 items-center gap-3 pr-3">
          {items.map((item) => (
            <TickerPill key={`${direction}-b-${item.label}`} item={item} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CapabilityTicker() {
  return (
    <section
      aria-label="Included clinic workflows and commitments"
      className="relative py-6 sm:py-8"
    >
      <div className="mx-auto max-w-[1400px] 2xl:max-w-[1600px] px-[clamp(1rem,4vw,4rem)]">
        <div
          className="ticker-group relative overflow-hidden rounded-3xl border border-[var(--line)] bg-white/45 py-4 backdrop-blur-md"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <div className="flex flex-col gap-2.5">
            <TickerRow items={WORKFLOW_ITEMS} direction="left" />
            <TickerRow items={GUARANTEE_ITEMS} direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
}
