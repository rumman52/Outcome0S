import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { RequestReceivedCard } from "@/components/auth/request-received-card";

export const metadata: Metadata = {
  title: "Request received — OutcomeOS",
  description:
    "Your OutcomeOS early-access request has been logged in this static prototype.",
};

export default async function RequestReceivedPage({
  searchParams,
}: {
  searchParams: Promise<{
    email?: string;
    business?: string;
    model?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        title="We received your request"
        description="Our onboarding team reviews new cohorts every week. Here is a summary of your submission."
      />
      <RequestReceivedCard
        email={params.email}
        businessName={params.business}
        businessType={params.model}
      />
    </div>
  );
}
