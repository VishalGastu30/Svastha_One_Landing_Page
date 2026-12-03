import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { GlassCard } from '@/components/ui/GlassCard';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Svastha One handles your clinic and contact information.',
};

// TODO(founders): Replace with lawyer-reviewed privacy policy before public launch.
export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <GlassCard className="p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
            Legal
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Last updated: Draft placeholder pending legal review
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--ink-2)]">
            <section>
              <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                1. Information we collect
              </h2>
              <p className="mt-2">
                When you request a plan or send a message through our contact form, we collect
                the details you provide: your name, clinic name, phone number, email address,
                city, selected plan configuration, and any notes you include.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                2. How we use your information
              </h2>
              <p className="mt-2">
                We use these details solely to reply to your enquiry, prepare your plan quote,
                and help you set up Svastha One if you choose to proceed. We do not sell or
                rent your contact details to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                3. Browser storage
              </h2>
              <p className="mt-2">
                Our pricing calculator stores your selected branches, billing cycle, and
                add-ons in temporary session storage so your selection stays intact while you
                browse this page. No personal contact details are stored in browser storage.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-base font-bold text-[var(--ink)]">
                4. Contact &amp; deletion requests
              </h2>
              <p className="mt-2">
                To update or delete any information you have shared with us, email us via the
                contact section on the home page.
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
