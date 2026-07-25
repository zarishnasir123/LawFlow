import { useEffect } from "react";
import CaseTypes from "../components/CaseTypes";
import Differentiators from "../components/Differentiators";
import Faq from "../components/Faq";
import FinalCta from "../components/FinalCta";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import MarketingFooter from "../components/MarketingFooter";
import MarketingNav from "../components/MarketingNav";
import RoleShowcase from "../components/RoleShowcase";
import TrustSection from "../components/TrustSection";
import WhatIsLawFlow from "../components/WhatIsLawFlow";
import { clearSectionHash } from "../utils/scrollToSection";

export default function Landing() {
  // A hash left in the URL from an earlier visit would otherwise reopen the page
  // part-way down, which reads as a bug rather than as a remembered position.
  useEffect(clearSectionHash, []);

  return (
    <div className="min-h-screen bg-paper">
      <MarketingNav />

      <main>
        <Hero />
        <WhatIsLawFlow />
        <HowItWorks />
        <RoleShowcase />
        <Differentiators />
        <CaseTypes />
        <TrustSection />
        <Faq />
        <FinalCta />
      </main>

      <MarketingFooter />
    </div>
  );
}
