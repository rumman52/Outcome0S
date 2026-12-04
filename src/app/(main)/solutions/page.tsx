import { RequestAccessSection } from "@/components/main/home/request-access-section";
import { AgenciesSection } from "@/components/main/solutions/agencies-section";
import { CommerceSolutionsSection } from "@/components/main/solutions/commerce-solutions-section";
import { ServicesSection } from "@/components/main/solutions/services-section";
import { SolutionsHeroSection } from "@/components/main/solutions/solutions-hero-section";
import { SolutionsShowcaseSection } from "@/components/main/solutions/solutions-showcase-section";
import { SOLUTIONS_CTA_COPY } from "@/constants/solutions.constant";

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHeroSection />
      <SolutionsShowcaseSection />
      <CommerceSolutionsSection />
      <AgenciesSection />
      <ServicesSection />
      <RequestAccessSection copy={SOLUTIONS_CTA_COPY} />
    </>
  );
}

