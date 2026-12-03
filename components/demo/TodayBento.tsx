'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import type { QueuePatient } from '@/components/demo/QueueBoard';

interface TodayBentoProps {
  queue: QueuePatient[];
  reminders: number;
  roleView: 'business' | 'chairside';
  onRoleViewChange: (v: 'business' | 'chairside') => void;
  onOpenScreen: (screen: 'queue' | 'calls' | 'chart') => void;
}

const CAL_DAYS = [
  { d: 1, done: 8, booked: 0, noshow: 1 },
  { d: 2, done: 11, booked: 0, noshow: 0 },
  { d: 3, done: 9, booked: 0, noshow: 1 },
  { d: 4, done: 12, booked: 0, noshow: 0 },
  { d: 5, done: 10, booked: 0, noshow: 1 },
  { d: 6, done: 6, booked: 0, noshow: 0 },
  { d: 7, done: 0, booked: 0, noshow: 0 },
  { d: 8, done: 9, booked: 0, noshow: 0 },
  { d: 9, done: 13, booked: 0, noshow: 1 },
  { d: 10, done: 11, booked: 0, noshow: 0 },
  { d: 11, done: 10, booked: 0, noshow: 0 },
  { d: 12, done: 0, booked: 4, noshow: 0, today: true },
  { d: 13, done: 0, booked: 7, noshow: 0 },
  { d: 14, done: 0, booked: 0, noshow: 0 },
  { d: 15, done: 0, booked: 6, noshow: 0 },
  { d: 16, done: 0, booked: 5, noshow: 0 },
  { d: 17, done: 0, booked: 4, noshow: 0 },
  { d: 18, done: 0, booked: 3, noshow: 0 },
  { d: 19, done: 0, booked: 4, noshow: 0 },
  { d: 20, done: 0, booked: 2, noshow: 0 },
  { d: 21, done: 0, booked: 0, noshow: 0 },
];

const SPLINE_DAYS = [
  { label: 'Fri', total: 10, done: 9, miss: 1 },
  { label: 'Sat', total: 8, done: 8, miss: 0 },
  { label: 'Sun', total: 0, done: 0, miss: 0 },
  { label: 'Mon', total: 12, done: 11, miss: 1 },
  { label: 'Tue', total: 14, done: 13, miss: 1 },
  { label: 'Wed', total: 11, done: 11, miss: 0 },
  { label: 'Thu', total: 12, done: 11, miss: 1 },
];

const W = 520, H = 175, PX = 24, PY = 18;
const maxY = 14;
const xAt = (i: number) => PX + (i * (W - PX * 2)) / 6;
const yAt = (v: number) => H - PY - (v / maxY) * (H - PY * 2);

function splinePath(vals: number[]) {
  const pts = vals.map((v, i) => [xAt(i), yAt(v)]);
  return pts.reduce((acc, [x, y], i, a) => {
    if (i === 0) return `M ${x.toFixed(1)} ${y.toFixed(1)}`;
    const [px, py] = a[i - 1];
    const cx = ((px + x) / 2).toFixed(1);
    return `${acc} C ${cx} ${py.toFixed(1)}, ${cx} ${y.toFixed(1)}, ${x.toFixed(1)} ${y.toFixed(1)}`;
  }, '');
}

/** 1:1 DentRa Today Bento view (mirrors svastha-one/src/routes/app-today.js & views/bento.js). */
export function TodayBento({
  queue,
  reminders,
  roleView,
  onRoleViewChange,
  onOpenScreen,
}: TodayBentoProps) {
  const [selectedDay, setSelectedDay] = useState<(typeof CAL_DAYS)[number] | null>(null);
  const [activePoint, setActivePoint] = useState(SPLINE_DAYS.length - 1);

  const doneCount = queue.filter((p) => p.status === 'done').length;
  const waitingCount = queue.filter((p) => p.status === 'arrived').length;
  const consultCount = queue.filter((p) => p.status === 'in_consult').length;
  const utilPct = Math.round(((doneCount + consultCount) / queue.length) * 100);
  const inChair = queue.find((p) => p.status === 'in_consult');
  const nextWaiting = queue.find((p) => p.status === 'arrived');

  const kpis = [
    {
      label: 'Recovered this month',
      value: `₹${(42500 + reminders * 1500).toLocaleString('en-IN')}`,
      delta: `${8 + reminders} sittings`,
      deltaKind: 'good',
      barLabel: 'Recalls converted',
      barPct: Math.min(100, 68 + reminders * 8),
      barColor: '#D4E82C',
    },
    {
      label: 'Appointments today',
      value: String(queue.length),
      delta: `${doneCount} done`,
      deltaKind: 'good',
      barLabel: 'Schedule utilization',
      barPct: utilPct || 16,
      barColor: '#1EC98B',
    },
    {
      label: 'No-shows today',
      value: '0',
      delta: '4% month rate',
      deltaKind: '',
      barLabel: 'No-show rate',
      barPct: 4,
      barColor: '#EF4444',
    },
    {
      label: 'Received this month',
      value: '₹1,18,400',
      delta: '₹18,200 open',
      deltaKind: '',
      barLabel: 'Collection health',
      barPct: 87,
      barColor: '#38BDF8',
    },
  ];

  const pt = SPLINE_DAYS[activePoint];
  const ptRate = pt.total ? Math.round((pt.done / pt.total) * 100) : 100;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.015em] text-[#111413]">
            Today
          </h3>
          <p className="mt-0.5 text-[13px] text-[var(--muted)]">
            Sunrise Dental · Live KPIs, dot-grid calendar &amp; clinic performance.
          </p>
        </div>

        <div className="inline-flex rounded-full bg-[#E8ECEA]/80 p-1">
          <button
            type="button"
            onClick={() => onRoleViewChange('business')}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              roleView === 'business' ? 'bg-white text-[#111413] shadow-2xs' : 'text-[#3A4240]'
            }`}
          >
            Business view
          </button>
          <button
            type="button"
            onClick={() => onRoleViewChange('chairside')}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              roleView === 'chairside' ? 'bg-white text-[#111413] shadow-2xs' : 'text-[#3A4240]'
            }`}
          >
            Chairside view
          </button>
        </div>
      </div>

      {roleView === 'business' ? (
        <>
          {/* Bento KPI Strip (.b-kpi-strip) */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((k) => (
              <div key={k.label} className="b-kpi">
                <div className="flex flex-wrap items-baseline gap-2">
                  <b className="b-kpi-val">{k.value}</b>
                  <span className="b-kpi-label">{k.label}</span>
                  <span className={`b-delta ${k.deltaKind}`}>{k.delta}</span>
                </div>
                <div className="flex justify-between text-[11.5px] text-[var(--muted)]">
                  <span>{k.barLabel}</span>
                  <span className="font-mono-num">{k.barPct}%</span>
                </div>
                <div className="b-bar">
                  <i style={{ width: `${Math.max(4, k.barPct)}%`, background: k.barColor }} />
                </div>
              </div>
            ))}
          </div>

          {/* Calendar + SVG Spline Chart (.b-grid) */}
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Appointments Calendar (.b-cal-card) */}
            <section className="b-card lg:col-span-5">
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-[15.5px] font-semibold text-[#111413]">Appointments Calendar</h4>
                  <p className="text-[12px] text-[var(--muted)]">Tap any day dot to inspect</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenScreen('queue')}
                  className="cursor-pointer rounded-full bg-black/5 px-2.5 py-1 text-[11.5px] font-bold text-[#111413] hover:bg-[#111413] hover:text-white"
                >
                  Open ↗
                </button>
              </div>
              <div className="mb-2 grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[var(--muted)]">
                {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {CAL_DAYS.map((day) => {
                  const total = day.done + day.booked + day.noshow;
                  const isSelected = selectedDay?.d === day.d;
                  return (
                    <button
                      key={day.d}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      aria-label={`Day ${day.d}: ${total} appointments`}
                      className={`b-cal-dot ${day.today ? 'today' : ''} ${total > 0 ? 'has' : ''} ${
                        isSelected ? 'selected' : ''
                      }`}
                    >
                      {day.done > 0 && !day.today ? '✓' : day.d}
                    </button>
                  );
                })}
              </div>

              {selectedDay && (
                <div className="mt-3 rounded-[16px] border border-white bg-white/95 p-3 shadow-[0_12px_30px_rgba(17,20,19,0.12)]">
                  <div className="flex items-center justify-between">
                    <strong className="text-sm text-[#111413]">
                      Dec {selectedDay.d} · {selectedDay.done + selectedDay.booked + selectedDay.noshow} visits
                    </strong>
                    <button
                      type="button"
                      aria-label="Close day details"
                      onClick={() => setSelectedDay(null)}
                      className="cursor-pointer rounded-full bg-black/5 p-1 hover:bg-black/10"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-3 text-[11.5px] text-[var(--muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <i className="inline-block h-2 w-2 rounded-full bg-[#1EC98B]" /> Completed{' '}
                      <strong className="text-[#111413]">{selectedDay.done}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <i className="inline-block h-2 w-2 rounded-full bg-[#111413]" /> Booked{' '}
                      <strong className="text-[#111413]">{selectedDay.booked}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <i className="inline-block h-2 w-2 rounded-full bg-[#EF4444]" /> No-show{' '}
                      <strong className="text-[#111413]">{selectedDay.noshow}</strong>
                    </span>
                  </div>
                </div>
              )}
            </section>

            {/* Clinic Performance SVG Spline Chart (.b-chart-card) */}
            <section className="b-card lg:col-span-7">
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-[15.5px] font-semibold text-[#111413]">Clinic Performance</h4>
                  <p className="text-[12px] text-[var(--muted)]">Last 7 days · completed vs booked</p>
                </div>
                <div className="rounded-[14px] border border-white/95 bg-white/90 px-3 py-1.5 text-right shadow-xs">
                  <strong className="block font-serif-display text-lg leading-none text-[#111413]">
                    {ptRate}%
                  </strong>
                  <span className="text-[11px] text-[var(--muted)]">
                    {pt.label}: {pt.done} of {pt.total} done
                  </span>
                </div>
              </div>

              <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="Clinic Performance">
                <defs>
                  <pattern id="demo-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(17,20,19,0.06)" strokeWidth="2" />
                  </pattern>
                </defs>
                <rect x={xAt(1)} y={PY} width={xAt(2) - xAt(1)} height={H - PY * 2} fill="url(#demo-hatch)" rx="6" />
                <rect x={xAt(4)} y={PY} width={xAt(5) - xAt(4)} height={H - PY * 2} fill="url(#demo-hatch)" rx="6" />
                <line x1={PX} y1={H - PY} x2={W - PX} y2={H - PY} stroke="rgba(17,20,19,0.08)" />
                <path d={splinePath(SPLINE_DAYS.map((d) => d.total))} fill="none" stroke="#111413" strokeWidth="2.2" strokeLinecap="round" />
                <path d={splinePath(SPLINE_DAYS.map((d) => d.done))} fill="none" stroke="#1EC98B" strokeWidth="2.6" strokeLinecap="round" />
                <path d={splinePath(SPLINE_DAYS.map((d) => d.miss))} fill="none" stroke="#D4E82C" strokeWidth="2.2" strokeLinecap="round" />
                {SPLINE_DAYS.map((d, i) => (
                  <circle
                    key={d.label}
                    cx={xAt(i)}
                    cy={yAt(d.done)}
                    r={activePoint === i ? 6.5 : 4.5}
                    fill="#1EC98B"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onClick={() => setActivePoint(i)}
                    onMouseEnter={() => setActivePoint(i)}
                  />
                ))}
              </svg>
              <div className="flex justify-between px-4 pt-1 font-mono-num text-[11px] text-[var(--muted)]">
                {SPLINE_DAYS.map((d, i) => (
                  <button
                    key={d.label}
                    type="button"
                    onClick={() => setActivePoint(i)}
                    className={`cursor-pointer ${activePoint === i ? 'font-bold text-[#111413]' : ''}`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </>
      ) : (
        /* Chairside Dentist View (matches dentistView in app-today.js) */
        <div className="space-y-4">
          {/* Glance strip */}
          <ul className="flex flex-wrap gap-2" aria-label="Today at a glance">
            <li className="inline-flex items-baseline gap-1.5 rounded-full border border-[rgba(17,20,19,0.08)] bg-white/86 px-3.5 py-1.5 text-xs text-[var(--muted)]">
              <b className="font-mono-num text-sm font-bold text-[#111413]">{queue.length}</b> patients today
            </li>
            <li className="inline-flex items-baseline gap-1.5 rounded-full border border-[rgba(17,20,19,0.08)] bg-white/86 px-3.5 py-1.5 text-xs text-[var(--muted)]">
              <b className="font-mono-num text-sm font-bold text-[#111413]">{doneCount}</b> done
            </li>
            <li className={`inline-flex items-baseline gap-1.5 rounded-full border px-3.5 py-1.5 text-xs ${
              waitingCount > 0 ? 'border-[#F5D9A8] bg-[#FFF4E5] text-[#9A5A00]' : 'border-[rgba(17,20,19,0.08)] bg-white/86 text-[var(--muted)]'
            }`}>
              <b className="font-mono-num text-sm font-bold">{waitingCount}</b> waiting
            </li>
          </ul>

          {/* In-chair / waiting spotlight */}
          {(inChair || nextWaiting) && (
            <section className="b-card border border-[#1EC98B]/30 bg-[#E7F7EE]/55">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="sv-label">{inChair ? 'In consult' : 'Waiting now'}</span>
                  <h4 className="mt-1 text-lg font-semibold text-[#111413]">
                    {(inChair || nextWaiting)!.name}
                  </h4>
                  <p className="text-xs text-[var(--muted)]">
                    {(inChair || nextWaiting)!.reason} · {(inChair || nextWaiting)!.time}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenScreen('chart')}
                    className="sv-btn primary"
                  >
                    Open 3D Tooth Chart
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenScreen('queue')}
                    className="sv-btn quiet"
                  >
                    Open Queue
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Stacked Clinical Insights */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="b-card">
              <span className="sv-label">Lab results &amp; re-collections</span>
              <div className="mt-3 flex items-center justify-between rounded-[14px] bg-[#F4F5F4]/80 px-3.5 py-2.5 text-xs">
                <div>
                  <strong className="block text-[#111413]">LAB-042 · Meera K.</strong>
                  <span className="text-[var(--muted)]">Zirconia crown · Completed today</span>
                </div>
                <span className="chip ok">Ready</span>
              </div>
            </div>
            <div className="b-card">
              <span className="sv-label">Treatments needing a date</span>
              <div className="mt-3 flex items-center justify-between rounded-[14px] bg-[#F4F5F4]/80 px-3.5 py-2.5 text-xs">
                <div>
                  <strong className="block text-[#111413]">Asha M.</strong>
                  <span className="text-[var(--muted)]">Root canal · Sitting 3 unscheduled</span>
                </div>
                <button type="button" onClick={() => onOpenScreen('queue')} className="sv-btn !min-h-[26px] !px-2.5 !text-[11px]">
                  Set date
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
