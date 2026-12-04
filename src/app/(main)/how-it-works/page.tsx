import { RequestAccessSection } from "@/components/main/home/request-access-section";
import { ActionReview } from "@/components/main/how-it-works/action-review";
import { HowItWorksHero } from "@/components/main/how-it-works/hero";
import { ProfitBreakdown } from "@/components/main/how-it-works/profit-breakdown";
import { SetupSteps } from "@/components/main/how-it-works/setup-steps";
import { VerificationSteps } from "@/components/main/how-it-works/verification-steps";
import { HOW_IT_WORKS_CTA_COPY } from "@/constants/how-it-works.constant";

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHero />
      <SetupSteps />
      <VerificationSteps />
      <ProfitBreakdown />
      <ActionReview />
      <RequestAccessSection copy={HOW_IT_WORKS_CTA_COPY} />
    </>
  );
}

