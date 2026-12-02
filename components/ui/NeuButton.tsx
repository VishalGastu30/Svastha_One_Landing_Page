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
    sm: 'min-h-[40px] px-4 py-2 text-sm',
    md: 'min-h-[46px] px-5 py-2.5 text-sm sm:text-base',
    lg: 'min-h-[50px] px-6 py-3 text-base',
  }[size];

  const variantClasses = {
    primary:
      'bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] shadow-xs active:scale-[0.99]',
    neu: 'neu text-[var(--ink)] hover:border-[var(--primary)]/40 hover:text-[var(--primary)]',
    ghost:
      'bg-white text-[var(--ink)] border border-[var(--line)] hover:border-[#CFCBC2] hover:bg-[var(--surface-muted)]/60',
  }[variant];

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-150 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
