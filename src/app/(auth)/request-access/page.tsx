import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { RequestAccessForm } from "@/components/auth/request-access-form";

export const metadata: Metadata = {
  title: "Request early access — OutcomeOS",
  description:
    "Request early access to OutcomeOS for Bangladeshi e-commerce, F-commerce COD merchants, and marketing agencies.",
};

export default function RequestAccessPage() {
  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        badge="Early Access Cohort"
        title="Request early access"
        description="Tell us about your store or agency. We onboard teams in batches with BDT ledger templates."
      />
      <RequestAccessForm />
    </div>
  );
}
