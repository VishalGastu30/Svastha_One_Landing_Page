import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Problem } from '@/components/sections/Problem';
import { LiveDemo } from '@/components/sections/LiveDemo';
import { PatientLoop } from '@/components/sections/PatientLoop';
import { ScrollRail } from '@/components/ui/ScrollRail';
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
      <ScrollRail />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Problem />
        <LiveDemo />
        <PatientLoop />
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
