'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NeuButton } from '@/components/ui/NeuButton';

const NAV_LINKS = [
  { href: '#what-you-get', label: 'What you get' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function BrandLogo() {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[var(--ink)]"
    >
      {/* TODO(founders): Replace placeholder SVG with official {{LOGO}} SVG */}
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-white shadow-sm">
        <svg
          width="20"
          height="20"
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
      <span style={{ fontFamily: 'var(--font-manrope)' }}>Svastha One</span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 isolate px-[clamp(1rem,4vw,4rem)] pt-3">
      <div
        className={`mx-auto max-w-[1400px] 2xl:max-w-[1600px] rounded-[20px] transition-[padding,box-shadow,background-color] duration-200 ${
          scrolled
            ? 'glass-strong px-4 py-2.5 sm:px-6'
            : 'bg-white/85 backdrop-blur-md border border-white/90 px-4 py-3 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <BrandLogo />

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 2xl:gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="#pricing">
              <NeuButton size="sm">Build your plan</NeuButton>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-sheet"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-[var(--ink)] hover:bg-white/70 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-sheet"
            aria-label="Mobile"
            className="mt-3 flex flex-col gap-1 border-t border-[var(--line)] pt-3 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[var(--ink-2)] hover:bg-white/70 hover:text-[var(--primary)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setMobileOpen(false)}
              className="mt-2"
            >
              <NeuButton className="w-full" size="md">
                Build your plan
              </NeuButton>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
