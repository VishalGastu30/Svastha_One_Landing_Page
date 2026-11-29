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
      <h3 className="text-lg font-bold text-[var(--ink)]">4. Add-ons</h3>
      <p className="mt-1 text-sm text-[var(--ink-2)]">
        Optional extras you can add now or later.{' '}
        <a
          href="#contact"
          className="font-medium text-[var(--primary)] underline underline-offset-4 hover:text-[var(--primary-hover)]"
        >
          Only need a website? Talk to us.
        </a>
      </p>

      <div className="mt-4 space-y-3.5">
        {/* Discover */}
        <div className="glass rounded-[20px] p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <Globe
                className="mt-1 h-5 w-5 shrink-0 text-[var(--primary)]"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-base font-bold text-[var(--ink)]">
                  Discover: website and Google profile
                </h4>
                <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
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
                  className="neu inline-flex min-h-[44px] items-center gap-2 rounded-[14px] px-4 py-2 text-sm font-semibold text-[var(--ink)] cursor-pointer hover:border-[var(--primary)]/40 transition-colors"
                >
                  <Plus className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  <span>Add website</span>
                </button>
              ) : maxWebsites <= 1 ? (
                /* Single branch — simple "Added" toggle, click to remove */
                <button
                  type="button"
                  role="switch"
                  aria-checked={true}
                  onClick={() => onDiscoverChange(0)}
                  className="neu inline-flex min-h-[44px] items-center gap-2 rounded-[14px] border-2 border-[var(--primary)] bg-[var(--primary-soft)] px-4 py-2 text-sm font-semibold text-[var(--primary)] cursor-pointer transition-colors"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Added</span>
                </button>
              ) : (
                /* Multiple branches — stepper so they can pick how many */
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
        <div className="glass rounded-[20px] p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <Video
                className="mt-1 h-5 w-5 shrink-0 text-[var(--primary)]"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-base font-bold text-[var(--ink)]">
                  Studio: Instagram and YouTube content
                </h4>
                <p className="mt-1 text-sm font-medium text-[var(--ink-2)]">
                  Custom price after a short chat. Minimum 3 months.
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={studioInterest}
              onClick={() => onStudioChange(!studioInterest)}
              className={`neu inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[14px] px-4 py-2 text-sm font-semibold cursor-pointer ${
                studioInterest
                  ? 'border-2 border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'text-[var(--ink)]'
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
          className="glass rounded-[20px] p-5 opacity-60"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <Mic className="h-5 w-5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
              <div>
                <h4 className="text-base font-bold text-[var(--ink)]">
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
