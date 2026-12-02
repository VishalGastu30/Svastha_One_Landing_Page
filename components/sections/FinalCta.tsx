import { ArrowRight } from 'lucide-react';
import { NeuButton } from '@/components/ui/NeuButton';
import { Reveal } from '@/components/ui/Reveal';

export function FinalCta() {
  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <Reveal>
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface-muted)] px-6 py-12 text-center sm:px-12 sm:py-16">
            <p className="font-mono-num text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
              14-day sample trial · Free data move
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[44px]">
              Ready to see Svastha One on{' '}
              <em className="italic font-normal text-[var(--primary)]">your own clinic?</em>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--ink-2)] sm:text-base">
              Build your plan in under a minute, or message us directly with any
              question about your branches or old software.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#pricing">
                <NeuButton size="lg">
                  <span>Yes, show me my plan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </NeuButton>
              </a>
              <a href="#contact">
                <NeuButton variant="ghost" size="lg">
                  Or talk to us first
                </NeuButton>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
