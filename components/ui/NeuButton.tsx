import React from 'react';

interface NeuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'neu' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function NeuButton({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}: NeuButtonProps) {
  const sizeClasses = {
    sm: 'min-h-[44px] px-4 py-2 text-sm',
    md: 'min-h-[48px] px-6 py-3 text-base',
    lg: 'min-h-[52px] px-7 py-3.5 text-base',
  }[size];

  const variantClasses = {
    primary:
      'bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] shadow-[0_8px_20px_rgba(10,127,114,0.22)] active:translate-y-px',
    neu: 'neu text-[var(--ink)] hover:text-[var(--primary)]',
    ghost:
      'bg-transparent text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-white/60 border border-[var(--line)]',
  }[variant];

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-semibold transition-[background-color,color,transform,box-shadow] duration-150 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
