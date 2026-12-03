'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { NeuButton } from '@/components/ui/NeuButton';

const NAV_LINKS = [
  { href: '/#demo', id: 'demo', label: 'Live demo' },
  { href: '/#walkthrough', id: 'walkthrough', label: 'Patient loop' },
  { href: '/#what-you-get', id: 'what-you-get', label: 'What you get' },
  { href: '/#pricing', id: 'pricing', label: 'Pricing' },
  { href: '/#faq', id: 'faq', label: 'FAQ' },
];

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 text-[var(--ink)]"
    >
      {/* Synced with svastha-one/src/routes/entry.js brandMark */}
      <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#111413] text-white shadow-xs">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M10.25 6.5h3.5v3.75H17.5v3.5h-3.75v3.75h-3.5v-3.75H6.5v-3.5h3.75V6.5z" fill="currentColor" />
        </svg>
      </span>
      <span className="font-serif-display text-[21px] font-bold tracking-[-0.02em]">
        Svastha One
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  useEffect(() => {
    const els = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'border-b border-white/80 bg-[#F6F8F7]/80 backdrop-blur-xl backdrop-saturate-150 shadow-[0_4px_20px_rgba(17,20,19,0.04)]'
          : 'border-b border-transparent bg-[#F4F5F4]/72 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 px-[clamp(1rem,4vw,3rem)]">
        <BrandLogo />

        {/* Centered DentRa Frosted Segmented Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 rounded-full border border-white/80 bg-[rgba(232,236,234,0.72)] p-1 backdrop-blur-md"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold transition-[background-color,color,box-shadow] duration-150 whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-[#111413] shadow-[0_2px_8px_rgba(17,20,19,0.07)]'
                    : 'text-[#3A4240] hover:bg-white/50 hover:text-[#111413]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="/#contact"
            className="rounded-full px-3 py-1.5 text-sm font-semibold text-[#3A4240] transition-colors hover:text-[#111413]"
          >
            Talk to us
          </a>
          <NeuButton href="/#pricing" size="sm">
            Build your plan
          </NeuButton>
        </div>

        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-sheet"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(17,20,19,0.12)] bg-white/86 text-[var(--ink)] md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-sheet"
          aria-label="Mobile"
          className="border-t border-white/80 bg-[#F6F8F7]/95 backdrop-blur-xl px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-full px-4 text-base font-semibold text-[#3A4240] hover:bg-white hover:text-[#111413]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-full px-4 text-base font-semibold text-[#3A4240] hover:bg-white hover:text-[#111413]"
            >
              Talk to us
            </a>
          </div>
          <NeuButton
            href="/#pricing"
            onClick={() => setMobileOpen(false)}
            className="mt-3 w-full"
            size="md"
          >
            Build your plan
          </NeuButton>
        </nav>
      )}
    </header>
  );
}
