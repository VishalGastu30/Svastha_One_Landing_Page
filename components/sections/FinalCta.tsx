import { ArrowRight } from 'lucide-react';
import { NeuButton } from '@/components/ui/NeuButton';
import { Reveal } from '@/components/ui/Reveal';

export function FinalCta() {
  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-[clamp(1rem,4vw,3rem)]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#111413] px-6 py-14 text-white shadow-[0_24px_60px_rgba(17,20,19,0.22)] sm:px-14 sm:py-20">
            <div aria-hidden="true" className="hairline-grid-dark pointer-events-none absolute inset-0" />
            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="font-mono-num text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#1EC98B]">
                  14-day sample trial · Free data move
                </p>
                <h2 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                  Ready to see Svastha One on <span className="text-[#D4E82C]">your own clinic?</span>
                </h2>
                <p className="mt-4 max-w-xl text-base text-[#C5D1D6] sm:text-lg">
                  Build your plan in under a minute, or message us directly with any question about your branches or old software.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <NeuButton
                  href="#pricing"
                  size="lg"
                  className="w-full !border-[#D4E82C] !bg-[#D4E82C] !text-[#111413] hover:!bg-[#c5da1d] lg:w-auto"
                >
                  <span>Yes, show me my plan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </NeuButton>
                <NeuButton
                  href="#contact"
                  variant="ghost"
                  size="lg"
                  className="w-full border-white/30 !bg-transparent !text-white hover:!border-white hover:!bg-white hover:!text-[#111413] lg:w-auto"
                >
                  Or talk to us first
                </NeuButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
