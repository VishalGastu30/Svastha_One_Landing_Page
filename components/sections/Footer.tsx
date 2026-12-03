import Link from 'next/link';
import { BrandLogo } from '@/components/sections/Navbar';

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-white/75 backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)] py-12">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-3 max-w-xs text-sm text-[var(--ink-2)]">
              The front desk for dental clinics in India.
            </p>
            {/* TODO(founders): Add {{COMPANY_LEGAL_NAME}}, {{ADDRESS}}, GSTIN: {{GSTIN}} when registered */}
            <p className="font-mono-num mt-4 text-xs text-[var(--muted)]">
              Svastha One · India
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Product
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a href="/#walkthrough" className="text-[var(--ink-2)] hover:text-[var(--primary)]">
                  Workflow
                </a>
              </li>
              <li>
                <a href="/#what-you-get" className="text-[var(--ink-2)] hover:text-[var(--primary)]">
                  What you get
                </a>
              </li>
              <li>
                <a href="/#pricing" className="text-[var(--ink-2)] hover:text-[var(--primary)]">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/#faq" className="text-[var(--ink-2)] hover:text-[var(--primary)]">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Legal &amp; Contact
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="text-[var(--ink-2)] hover:text-[var(--primary)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[var(--ink-2)] hover:text-[var(--primary)]">
                  Terms of Service
                </Link>
              </li>
              <li className="text-[var(--muted)]">
                {process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@svasthaone.in'}
              </li>
              {/* TODO(founders): Add social icons only for accounts that exist ({{INSTAGRAM}}, {{LINKEDIN}}, {{YOUTUBE}}) */}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <p>© 2026 Svastha One</p>
          <p>Flat monthly fee per branch · No commission per patient, ever.</p>
        </div>
      </div>
    </footer>
  );
}
