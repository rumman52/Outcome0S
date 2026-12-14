import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { RequestReceivedCard } from "@/components/auth/request-received-card";

import type { RequestReceivedPageProps } from "@/types/auth.type";

export const metadata: Metadata = {
  title: "Request received — OutcomeOS",
  description: "Your OutcomeOS early-access request has been received.",
};

export default async function RequestReceivedPage({
  searchParams,
}: RequestReceivedPageProps) {
  const params = await searchParams;

  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        title="We received your request"
        description="Our onboarding team reviews new cohorts every week. Here is a summary of your submission."
      />
      <RequestReceivedCard
        email={params.email?.trim() || undefined}
        businessName={params.business?.trim() || undefined}
        businessType={params.model?.trim() || undefined}
      />
    </div>
  );
}
