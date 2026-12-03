'use client';

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';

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

export const COLUMNS: { key: QueueStatus; label: string }[] = [
  { key: 'booked', label: 'Expected' },
  { key: 'arrived', label: 'Waiting' },
  { key: 'in_consult', label: 'In consult' },
  { key: 'done', label: 'Done' },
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
  /** Id to ring with a pulse (used by the guided hint and the hero loop). */
  highlightId?: string | null;
  compact?: boolean;
}

/** The app's queue board (src/routes/app-daily.js), four columns, cards move left to right. */
export function QueueBoard({ patients, onAdvance, highlightId, compact }: QueueBoardProps) {
  const reduced = useReducedMotion();

  return (
    <LayoutGroup>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {COLUMNS.map((col) => {
          const items = patients.filter((p) => p.status === col.key);
          return (
            <section
              key={col.key}
              className={`qcol ${compact ? '!min-h-[132px]' : ''}`}
              aria-label={col.label}
            >
              <h3>
                {col.label}
                <span className="font-mono-num text-[11px] text-[var(--muted)]">{items.length}</span>
              </h3>
              <AnimatePresence initial={false}>
                {items.map((p) => {
                  const label = ACTION[p.status];
                  return (
                    <motion.div
                      key={p.id}
                      layout={!reduced}
                      layoutId={reduced ? undefined : `card-${p.id}`}
                      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 36, mass: 0.7 }}
                      className={`qcard ${highlightId === p.id ? 'picked' : ''}`}
                    >
                      <div>
                        <b className="block leading-tight">{p.name}</b>
                        <span className="mt-0.5 block text-[12px] text-[var(--muted)]">
                          <span className="font-mono-num">{p.time}</span> · {p.reason}
                        </span>
                        {p.sitting && <span className="chip accent mt-1.5">{p.sitting}</span>}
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
              </AnimatePresence>
              {items.length === 0 && (
                <p className="px-3 py-5 text-center text-[12px] text-[var(--muted)]">Nobody here</p>
              )}
            </section>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
