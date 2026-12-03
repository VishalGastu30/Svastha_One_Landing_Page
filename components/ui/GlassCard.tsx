import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  strong?: boolean;
  hoverLift?: boolean;
  children: React.ReactNode;
}

export function GlassCard({
  strong = false,
  hoverLift = false,
  className = '',
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={`${strong ? 'glass-strong' : 'glass'} ${
        hoverLift
          ? 'transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:shadow-[0_10px_28px_rgba(14,30,39,0.07)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
