import { GrowthStudioSection } from "@/components/main/home/growth-studio-section";
import { HeroSection } from "@/components/main/home/hero-section";
import { HowItWorksSection } from "@/components/main/home/how-it-works-section";
import { OutcomeTemplatesSection } from "@/components/main/home/outcome-templates-section";
import { ProblemSection } from "@/components/main/home/problem-section";
import { RequestAccessSection } from "@/components/main/home/request-access-section";
import { TrustSection } from "@/components/main/home/trust-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <OutcomeTemplatesSection />
      <GrowthStudioSection />
      <TrustSection />
      <RequestAccessSection />
    </>
  );
}
