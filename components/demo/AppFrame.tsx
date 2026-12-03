'use client';

import React, { useState } from 'react';
import { Bell, ListFilter, Search, X } from 'lucide-react';
import type { QueuePatient } from '@/components/demo/QueueBoard';

export interface AppFrameNavItem {
  key: string;
  label: string;
  count?: number;
}

interface AppFrameProps {
  title?: string;
  clinicName?: string;
  navItems?: AppFrameNavItem[];
  activeKey?: string;
  onSelectNav?: (key: string) => void;
  /** Optional slide-out live queue drawer data (1:1 .d-rail replica). */
  railPatients?: QueuePatient[];
  onAdvanceRail?: (id: string) => void;
  alerts?: { label: string; target?: string }[];
  rightExtra?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

const STATUS_META: Record<QueuePatient['status'], { label: string; tone: string }> = {
  booked: { label: 'Booked', tone: 'accent' },
  arrived: { label: 'Waiting', tone: 'warn' },
  in_consult: { label: 'In consult', tone: 'accent' },
  done: { label: 'Done', tone: 'ok' },
};

const NEXT_ACT: Record<QueuePatient['status'], string | null> = {
  booked: 'Arrived',
  arrived: 'Start consult',
  in_consult: 'Finish',
  done: null,
};

/** Window around a 1:1 DentRa Glassmorphic Bento replica of Svastha One. */
export function AppFrame({
  title = 'Sunrise Dental · Sample clinic',
  clinicName = 'Sunrise Dental',
  navItems = [],
  activeKey,
  onSelectNav,
  railPatients,
  onAdvanceRail,
  alerts = [],
  rightExtra,
  children,
  className = '',
}: AppFrameProps) {
  const [railOpen, setRailOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [railQuery, setRailQuery] = useState('');
  const [railFilter, setRailFilter] = useState<'all' | 'booked' | 'arrived'>('all');

  const openQueueCount = (railPatients || []).filter((p) => p.status !== 'done').length;
  const filteredRail = (railPatients || []).filter((p) => {
    const okFilter = railFilter === 'all' || p.status === railFilter;
    const q = railQuery.trim().toLowerCase();
    const okQuery = !q || p.name.toLowerCase().includes(q) || p.reason.toLowerCase().includes(q);
    return okFilter && okQuery;
  });

  return (
    <div
      className={`overflow-hidden rounded-[24px] border border-white/85 bg-[#F4F5F4] shadow-[0_24px_70px_-24px_rgba(17,20,19,0.28),0_2px_8px_rgba(17,20,19,0.06)] ${className}`}
    >
      {/* Browser preview strip */}
      <div className="flex items-center justify-between gap-3 border-b border-[rgba(17,20,19,0.08)] bg-[#E8ECEA]/80 px-4 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[rgba(17,20,19,0.18)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[rgba(17,20,19,0.18)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[rgba(17,20,19,0.18)]" />
        </div>
        <span className="font-mono-num truncate text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
          {title}
        </span>
        <span className="chip warn !py-1 !text-[10px]">Sample data</span>
      </div>

      {/* Real Svastha One DentRa Shell */}
      <div className="sv-app relative">
        {/* Sticky Frosted Header (.d-header) */}
        <header className="d-header flex-wrap lg:flex-nowrap">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-2 font-serif-display text-[17px] font-bold tracking-[-0.02em] text-[#111413]">
              <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#111413] text-white">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M10.25 6.5h3.5v3.75H17.5v3.5h-3.75v3.75h-3.5v-3.75H6.5v-3.5h3.75V6.5z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="hidden sm:inline">Svastha One</span>
            </span>
            <span className="d-clinic-pill hidden xl:inline-block">{clinicName}</span>
          </div>

          {navItems.length > 0 && (
            <nav aria-label="Workspace screens" className="no-scrollbar order-3 w-full overflow-x-auto lg:order-none lg:w-auto">
              <div className="d-pill-track">
                {navItems.map((item) => {
                  const active = item.key === activeKey;
                  if (onSelectNav) {
                    return (
                      <button
                        key={item.key}
                        type="button"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => onSelectNav(item.key)}
                      >
                        <span>{item.label}</span>
                        {item.count !== undefined && item.count > 0 && (
                          <span className="d-pill-count">{item.count}</span>
                        )}
                      </button>
                    );
                  }
                  return (
                    <span key={item.key} data-active={active ? 'true' : undefined}>
                      <span>{item.label}</span>
                      {item.count !== undefined && item.count > 0 && (
                        <span className="d-pill-count">{item.count}</span>
                      )}
                    </span>
                  );
                })}
              </div>
            </nav>
          )}

          <div className="flex items-center gap-2">
            {rightExtra}
            {railPatients && (
              <button
                type="button"
                className="d-circle-btn"
                aria-expanded={railOpen}
                aria-label="Toggle live patient queue drawer"
                title="Today's queue"
                onClick={() => {
                  setRailOpen((v) => !v);
                  setBellOpen(false);
                }}
              >
                <ListFilter className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <div className="relative">
              <button
                type="button"
                className="d-circle-btn"
                aria-expanded={bellOpen}
                aria-label="Notifications"
                onClick={() => setBellOpen((v) => !v)}
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                {alerts.length > 0 && <span className="d-bell-dot" aria-hidden="true" />}
              </button>
              {bellOpen && (
                <div className="absolute right-0 top-10 z-30 w-64 rounded-[18px] border border-white/90 bg-white/95 p-2 shadow-[0_16px_40px_rgba(17,20,19,0.14)] backdrop-blur-xl">
                  <div className="flex items-center justify-between px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                    <span>Notifications</span>
                    <button
                      type="button"
                      aria-label="Close notifications"
                      onClick={() => setBellOpen(false)}
                      className="cursor-pointer rounded-full p-1 hover:bg-black/5"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {alerts.length > 0 ? (
                    <div className="mt-1 space-y-1">
                      {alerts.map((a) => (
                        <button
                          key={a.label}
                          type="button"
                          onClick={() => {
                            if (a.target && onSelectNav) onSelectNav(a.target);
                            setBellOpen(false);
                          }}
                          className="flex w-full cursor-pointer items-center justify-between rounded-[12px] px-2.5 py-2 text-left text-xs font-semibold text-[#111413] hover:bg-[#E7F7EE]"
                        >
                          <span>{a.label}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="px-2.5 py-2 text-xs text-[var(--muted)]">No new alerts</p>
                  )}
                </div>
              )}
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/84 py-1 pl-1 pr-2.5 shadow-2xs">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111413] text-[10px] font-bold text-white">
                DP
              </span>
              <span className="font-mono-num text-[10px] font-bold uppercase text-[#0E7A50]">OWN</span>
            </div>
          </div>
        </header>

        {/* Main workspace */}
        <div className="relative min-w-0">
          {children}

          {/* Slide-out Live Queue Drawer (.d-rail replica) */}
          {railPatients && railOpen && (
            <>
              <div
                className="absolute inset-0 z-20 bg-[#111413]/20 backdrop-blur-[2px]"
                onClick={() => setRailOpen(false)}
                aria-hidden="true"
              />
              <aside
                aria-label="Live queue drawer"
                className="absolute right-0 top-0 bottom-0 z-30 flex w-[min(320px,92%)] flex-col gap-3 border-l border-white/90 bg-[#F4F5F4]/96 p-4 shadow-[-12px_0_36px_rgba(17,20,19,0.12)] backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-semibold text-[#111413]">Patient Queue</h4>
                    <span className="rounded-full bg-[#111413] px-2 py-0.5 font-mono-num text-[11px] font-bold text-white">
                      {openQueueCount}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRailOpen(false)}
                    aria-label="Close live queue drawer"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/5 text-[#111413] hover:bg-black/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[rgba(17,20,19,0.1)] bg-white/90 px-3 py-1.5">
                  <Search className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
                  <input
                    type="search"
                    value={railQuery}
                    onChange={(e) => setRailQuery(e.target.value)}
                    placeholder="Search for patient"
                    aria-label="Search live queue"
                    className="w-full bg-transparent text-xs text-[#111413] outline-none placeholder:text-[var(--muted)]"
                  />
                </div>

                <div className="flex gap-1.5" role="group" aria-label="Filter queue drawer">
                  {(
                    [
                      ['all', 'All'],
                      ['booked', 'Booked'],
                      ['arrived', 'Waiting'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setRailFilter(key)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        railFilter === key
                          ? 'bg-[#111413] text-white'
                          : 'bg-white/80 text-[#3A4240] hover:bg-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto pr-0.5">
                  {filteredRail.map((p, idx) => {
                    const meta = STATUS_META[p.status];
                    const act = NEXT_ACT[p.status];
                    return (
                      <div key={p.id} className={`d-qcard pastel-${idx % 3}`}>
                        <div className="flex items-center gap-2.5">
                          <span className="d-avatar">{initials(p.name)}</span>
                          <div className="min-w-0 flex-1">
                            <strong className="block truncate text-[13px] text-[#111413]">{p.name}</strong>
                            <small className="block truncate text-[11.5px] text-[var(--muted)]">
                              {p.reason} · {p.time}
                            </small>
                          </div>
                          <span className="font-mono-num text-[11px] font-semibold text-[var(--muted)]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`chip ${meta.tone}`}>{meta.label}</span>
                          {act && onAdvanceRail && (
                            <button
                              type="button"
                              onClick={() => onAdvanceRail(p.id)}
                              className="cursor-pointer rounded-full bg-[#111413] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#262C2A]"
                            >
                              {act}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {filteredRail.length === 0 && (
                    <p className="py-6 text-center text-xs text-[var(--muted)]">
                      No matching patients in queue.
                    </p>
                  )}
                </div>
              </aside>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
