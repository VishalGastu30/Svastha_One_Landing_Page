'use client';

import { Check, Globe, Mic, Plus, Video } from 'lucide-react';
import { DISCOVER, GST_RATE } from '@/lib/pricing.config';
import { formatINR } from '@/lib/format';
import { Badge } from '@/components/ui/Badge';
import { NeuStepper } from '@/components/ui/NeuStepper';

interface AddOnsProps {
  maxWebsites: number;
  discoverCount: number;
  onDiscoverChange: (next: number) => void;
  studioInterest: boolean;
  onStudioChange: (next: boolean) => void;
}

export function AddOns({
  maxWebsites,
  discoverCount,
  onDiscoverChange,
  studioInterest,
  onStudioChange,
}: AddOnsProps) {
  const discoverWithGst =
    DISCOVER.buildOneTime + Math.round(DISCOVER.buildOneTime * GST_RATE);

  return (
    <div>
      <h3 className="text-base font-bold text-[var(--ink)]">Optional add-ons</h3>
      <p className="mt-0.5 text-sm text-[var(--ink-2)]">
        Add what you need now or later.{' '}
        <a
          href="#contact"
          className="font-medium text-[var(--primary)] underline underline-offset-4 hover:text-[var(--primary-hover)]"
        >
          Only need a website? Talk to us.
        </a>
      </p>

      <div className="mt-4 divide-y divide-[var(--line)] overflow-hidden rounded-[10px] border border-[var(--line)] bg-[var(--surface)]">
        {/* Discover */}
        <div className="p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--bg)] text-[var(--primary)]">
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-[var(--ink)] sm:text-base">
                  Discover: website and Google profile
                </h4>
                <p className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
                  <span className="tabular-nums">{formatINR(DISCOVER.buildOneTime)}</span>{' '}
                  one time + GST per website{' '}
                  <span className="text-xs font-normal text-[var(--muted)]">
                    ({formatINR(discoverWithGst)} with GST)
                  </span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">
                  Hosting, small changes and Google profile upkeep free for the
                  first 12 months. Then ₹499 + GST a month. Domain name billed
                  at cost yearly.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              {discoverCount === 0 ? (
                <button
                  type="button"
                  onClick={() => onDiscoverChange(1)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  <span>Add website</span>
                </button>
              ) : maxWebsites <= 1 ? (
                <button
                  type="button"
                  role="switch"
                  aria-checked={true}
                  onClick={() => onDiscoverChange(0)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-[4px] border border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-2 text-sm font-semibold text-[var(--primary)] cursor-pointer transition-colors"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Added</span>
                </button>
              ) : (
                <NeuStepper
                  value={discoverCount}
                  min={0}
                  max={maxWebsites}
                  onChange={onDiscoverChange}
                  label="Discover websites"
                  unitLabel={discoverCount === 1 ? 'website' : 'websites'}
                />
              )}
            </div>
          </div>
        </div>

        {/* Studio */}
        <div className="p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--bg)] text-[var(--primary)]">
                <Video className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-[var(--ink)] sm:text-base">
                  Studio: Instagram and YouTube content
                </h4>
                <p className="mt-0.5 text-xs font-medium text-[var(--ink-2)] sm:text-sm">
                  Custom price after a short chat. Minimum 3 months.
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={studioInterest}
              onClick={() => onStudioChange(!studioInterest)}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-[4px] border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                studioInterest
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--primary)]'
              }`}
            >
              {studioInterest && <Check className="h-4 w-4" aria-hidden="true" />}
              <span>{studioInterest ? 'Interested (added)' : "I'm interested"}</span>
            </button>
          </div>
        </div>

        {/* Voice receptionist (disabled) */}
        <div
          aria-disabled="true"
          className="bg-[var(--surface-muted)]/60 p-5 opacity-70"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]">
                <Mic className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-[var(--ink)]">
                  Voice receptionist
                </h4>
                <p className="text-xs text-[var(--ink-2)]">
                  Automated voice calls for appointment confirmations and recalls.
                </p>
              </div>
            </div>
            <Badge tone="muted">Coming later</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
