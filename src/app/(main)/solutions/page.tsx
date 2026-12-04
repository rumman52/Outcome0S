import { RequestAccessSection } from "@/components/main/home/request-access-section";
import { AgenciesSection } from "@/components/main/solutions/agencies-section";
import { CommerceSection } from "@/components/main/solutions/commerce-section";
import { SolutionsHero } from "@/components/main/solutions/hero";
import { IndustryTabs } from "@/components/main/solutions/industry-tabs";
import { ServicesSection } from "@/components/main/solutions/services-section";
import { SOLUTIONS_CTA_COPY } from "@/constants/solutions.constant";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions — OutcomeOS",
  description:
    "Outcome verification for e-commerce, F-commerce COD merchants, marketing agencies, and service businesses.",
};

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHero />
      <IndustryTabs />
      <CommerceSection />
      <AgenciesSection />
      <ServicesSection />
      <RequestAccessSection copy={SOLUTIONS_CTA_COPY} />
    </>
  );
}
