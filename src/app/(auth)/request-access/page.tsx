import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { RequestAccessForm } from "@/components/auth/request-access-form";

export const metadata: Metadata = {
  title: "Request early access — OutcomeOS",
  description:
    "Request early access to OutcomeOS for e-commerce brands, COD merchants, marketing agencies, and service teams.",
};

export default function RequestAccessPage() {
  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        title="Request early access"
        description="Tell us about your store or agency. We onboard teams in batches with BDT ledger templates."
      />
      <RequestAccessForm />
    </div>
  );
}
