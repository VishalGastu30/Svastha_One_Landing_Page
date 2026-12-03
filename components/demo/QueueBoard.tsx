'use client';

import { motion, useReducedMotion } from 'framer-motion';

export type QueueStatus = 'booked' | 'arrived' | 'in_consult' | 'done';

export interface QueuePatient {
  id: string;
  name: string;
  time: string;
  reason: string;
  status: QueueStatus;
  /** Present when the visit belongs to a multi-sitting treatment. */
  sitting?: string;
}

export const COLUMNS: { key: QueueStatus; label: string; empty: string }[] = [
  { key: 'booked', label: 'Expected', empty: 'No expected visits' },
  { key: 'arrived', label: 'Waiting', empty: 'No patients waiting' },
  { key: 'in_consult', label: 'In consult', empty: 'No consults in progress' },
  { key: 'done', label: 'Done', empty: 'No finished visits yet' },
];

const ACTION: Record<QueueStatus, string | null> = {
  booked: 'Arrived',
  arrived: 'Start consult',
  in_consult: 'Finish visit',
  done: null,
};

interface QueueBoardProps {
  patients: QueuePatient[];
  onAdvance?: (id: string) => void;
  highlightId?: string | null;
  compact?: boolean;
}

/** DentRa Queue Board (matches svastha-one/src/routes/app-daily.js). */
export function QueueBoard({ patients, onAdvance, highlightId, compact }: QueueBoardProps) {
  const reduced = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {COLUMNS.map((col) => {
        const items = patients.filter((p) => p.status === col.key);
        return (
          <section
            key={col.key}
            className={`qcol ${compact ? '!min-h-[144px]' : ''}`}
            aria-label={col.label}
          >
            <h3>
              <span>{col.label}</span>
              <span className="font-mono-num text-[11px] font-semibold text-[var(--muted)]">
                {items.length}
              </span>
            </h3>
            <div>
              {items.map((p) => {
                const label = ACTION[p.status];
                return (
                  <motion.div
                    key={`${p.id}-${p.status}`}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className={`qcard ${highlightId === p.id ? 'picked' : ''}`}
                  >
                    <div>
                      <b className="block leading-tight">{p.name}</b>
                      <span className="mt-0.5 block text-[12px] text-[var(--muted)]">
                        <span className="font-mono-num">{p.time}</span> · {p.reason}
                      </span>
                      {p.sitting && <span className="chip accent mt-2">{p.sitting}</span>}
                    </div>
                    {label && onAdvance && (
                      <button
                        type="button"
                        className={`sv-btn ${p.status === 'booked' ? 'quiet' : 'primary'} w-full`}
                        onClick={() => onAdvance(p.id)}
                        aria-label={`${label}: ${p.name}`}
                      >
                        {label}
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>
            {items.length === 0 && (
              <p className="px-2 py-6 text-center text-[12px] text-[var(--muted)]">
                {col.empty}
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
