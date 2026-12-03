import React from 'react';
import Link from 'next/link';

type CommonProps = {
  variant?: 'primary' | 'neu' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

export type NeuButtonProps = ButtonAsButton | ButtonAsLink;

const SIZE_CLASSES = {
  sm: 'min-h-[38px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-[15px]',
  lg: 'min-h-[50px] px-6 py-3 text-[15px]',
} as const;

const VARIANT_CLASSES = {
  primary:
    'border border-[#111413] bg-[#111413] text-white hover:border-[#262C2A] hover:bg-[#262C2A] shadow-[0_6px_18px_rgba(17,20,19,0.12)]',
  neu: 'neu text-[var(--ink)] hover:border-[var(--ink)]',
  ghost:
    'border border-[rgba(17,20,19,0.14)] bg-white/86 text-[var(--ink)] hover:border-[#111413] hover:bg-[#111413] hover:text-white',
} as const;

/** Synced with Svastha One DentRa pill buttons: 999px corners, 700 weight, obsidian primary. */
export function NeuButton(props: NeuButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
  } = props;

  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-bold transition-[background-color,border-color,color,transform,box-shadow] duration-160 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`;

  if (typeof props.href === 'string') {
    const { href, ...anchorProps } = rest as Omit<ButtonAsLink, keyof CommonProps>;
    if (href.startsWith('#')) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { type = 'button', ...buttonProps } = rest as Omit<
    ButtonAsButton,
    keyof CommonProps
  >;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
