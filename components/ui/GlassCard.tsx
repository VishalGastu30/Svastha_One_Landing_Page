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
          ? 'transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(31,60,100,0.14)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
