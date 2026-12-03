'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { NeuButton } from '@/components/ui/NeuButton';

const NAV_LINKS = [
  { href: '/#walkthrough', label: 'Workflow' },
  { href: '/#what-you-get', label: 'What you get' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#faq', label: 'FAQ' },
];

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 text-[var(--ink)]"
    >
      {/* TODO(founders): Replace placeholder SVG with official {{LOGO}} SVG */}
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 3C8.5 3 6 5.5 6 8.5C6 12 7.5 14.5 8 18.5C8.2 20 9 21 10 21C11 21 11.4 17 12 17C12.6 17 13 21 14 21C15 21 15.8 20 16 18.5C16.5 14.5 18 12 18 8.5C18 5.5 15.5 3 12 3Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-serif-display text-2xl font-medium tracking-tight">
        Svastha One
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-md'
          : 'border-transparent bg-[var(--bg)]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 px-[clamp(1rem,4vw,3rem)]">
        <BrandLogo />

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="/#contact"
            className="text-sm font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
          >
            Talk to us
          </a>
          <a href="/#pricing">
            <NeuButton size="sm">Build your plan</NeuButton>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-sheet"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-white text-[var(--ink)] md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-sheet"
          aria-label="Mobile"
          className="border-t border-[var(--line)] bg-[var(--bg)] px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[var(--ink-2)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[var(--ink-2)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
            >
              Talk to us
            </a>
          </div>
          <a
            href="/#pricing"
            onClick={() => setMobileOpen(false)}
            className="mt-3 block"
          >
            <NeuButton className="w-full" size="md">
              Build your plan
            </NeuButton>
          </a>
        </nav>
      )}
    </header>
  );
}
