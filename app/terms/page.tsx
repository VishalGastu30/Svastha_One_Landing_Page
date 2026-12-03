import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { GlassCard } from '@/components/ui/GlassCard';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service and subscription basics for Svastha One.',
};

// TODO(founders): Replace with lawyer-reviewed terms of service before public launch.
export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <GlassCard className="p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
            Legal
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Last updated: Draft placeholder pending legal review
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--ink-2)]">
            <section>
              <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                1. Plan requests and quotes
              </h2>
              <p className="mt-2">
                Submitting a plan request on this website sends us your preferred configuration
                so we can confirm details and share a formal quote. A request on this site is
                not a binding invoice or payment.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                2. Trial and minimum term
              </h2>
              <p className="mt-2">
                Every new clinic starts with a 14-day free trial. Paid subscriptions have a
                3-month minimum commitment, billed monthly or yearly in INR plus applicable
                GST (18%).
              </p>
            </section>

            <section>
              <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                3. Data ownership
              </h2>
              <p className="mt-2">
                Your clinic owns its patient records, appointment history, and clinical data.
                You can request an export of your data at any time.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                4. Scope of software
              </h2>
              <p className="mt-2">
                Svastha One is a clinic operations and patient follow-up tool. It does not
                provide medical advice, diagnosis, or treatment recommendations. Results vary
                by clinic.
              </p>
            </section>
          </div>

          <div className="mt-8 border-t border-[var(--line)] pt-6">
            <Link
              href="/"
              className="text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4"
            >
              &larr; Back to Svastha One
            </Link>
          </div>
        </GlassCard>
      </main>
      <Footer />
    </>
  );
}
