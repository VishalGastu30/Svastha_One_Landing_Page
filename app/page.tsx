import { AuroraBackground } from '@/components/ui/AuroraBackground';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { CapabilityTicker } from '@/components/sections/CapabilityTicker';
import { Problem } from '@/components/sections/Problem';
import { ClinicWalkthrough } from '@/components/sections/ClinicWalkthrough';
import { WhatYouGet } from '@/components/sections/WhatYouGet';
import { PricingSection } from '@/components/sections/Pricing';
import { Promises } from '@/components/sections/Promises';
import { Expect } from '@/components/sections/Expect';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <AuroraBackground />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <CapabilityTicker />
        <Problem />
        <ClinicWalkthrough />
        <WhatYouGet />
        <PricingSection />
        <Promises />
        <Expect />
        <Faq />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
