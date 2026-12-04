import { RequestAccessSection } from "@/components/main/home/request-access-section";
import { BillingPlans } from "@/components/main/pricing/billing-plans";
import { PricingHero } from "@/components/main/pricing/hero";
import { PlanComparison } from "@/components/main/pricing/plan-comparison";
import { PricingFaq } from "@/components/main/pricing/pricing-faq";
import { UsageMetering } from "@/components/main/pricing/usage-metering";
import { PRICING_CTA_COPY } from "@/constants/pricing.constant";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — OutcomeOS",
  description:
    "Illustrative BDT pricing plans, feature comparison, workspace metering, and FAQ for OutcomeOS.",
};

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <BillingPlans />
      <PlanComparison />
      <UsageMetering />
      <PricingFaq />
      <RequestAccessSection copy={PRICING_CTA_COPY} />
    </>
  );
}
