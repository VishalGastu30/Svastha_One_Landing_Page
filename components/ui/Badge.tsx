import React from 'react';

interface BadgeProps {
  tone?: 'primary' | 'offer' | 'muted' | 'ok';
  children: React.ReactNode;
  className?: string;
}

export function Badge({ tone = 'primary', children, className = '' }: BadgeProps) {
  const tones = {
    primary: 'bg-[#E8EEFD] text-[#1C46C8]',
    offer: 'bg-[#FEF3C7] text-[#92400E]',
    muted: 'bg-[rgba(17,20,19,0.06)] text-[#3A4240]',
    ok: 'bg-[#E3F9EE] text-[#0E7A50]',
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-num text-[11px] font-bold uppercase tracking-[0.04em] ${tones} ${className}`}
    >
      {children}
    </span>
  );
}
