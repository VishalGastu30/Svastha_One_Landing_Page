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
          ? 'transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(17,20,19,0.07)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
