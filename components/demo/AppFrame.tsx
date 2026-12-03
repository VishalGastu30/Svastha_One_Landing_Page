import React from 'react';

interface AppFrameProps {
  title?: string;
  sidebar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/** Window around a replica of the Svastha One app (same chrome as the real product). */
export function AppFrame({ title = 'Sunrise Dental · Sample clinic', sidebar, children, className = '' }: AppFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-[10px] border border-[var(--ink)] bg-[var(--surface)] shadow-[0_30px_80px_-30px_rgba(14,30,39,0.45),0_2px_6px_rgba(14,30,39,0.08)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--surface-muted)] px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--line-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--line-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--line-strong)]" />
        </div>
        <span className="font-mono-num truncate text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">{title}</span>
        <span className="chip warn">Sample data</span>
      </div>
      <div className="sv-app flex flex-col md:flex-row">
        {sidebar}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
