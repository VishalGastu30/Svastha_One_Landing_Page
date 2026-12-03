import React from 'react';

interface BadgeProps {
  tone?: 'primary' | 'offer' | 'muted';
  children: React.ReactNode;
  className?: string;
}

export function Badge({ tone = 'primary', children, className = '' }: BadgeProps) {
  const tones = {
    primary: 'bg-[var(--primary-soft)] text-[var(--primary)] border border-[var(--primary)]/15',
    offer: 'bg-[var(--offer-soft)] text-[var(--offer)] border border-[var(--offer)]/20',
    muted: 'bg-[var(--surface-muted)] text-[var(--ink-2)] border border-[var(--line)]',
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 font-mono-num text-[11px] font-medium uppercase tracking-[0.04em] ${tones} ${className}`}
    >
      {children}
    </span>
  );
}
