import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { VerifyOtpForm } from "@/components/auth/verify-otp-form";

import type { AuthEmailSearchParamsPageProps } from "@/types/auth.type";

export const metadata: Metadata = {
  title: "Verify your email — OutcomeOS",
  description:
    "Confirm your work email address with a 6-digit verification code.",
};

export default async function VerifyEmailPage({
  searchParams,
}: AuthEmailSearchParamsPageProps) {
  const params = await searchParams;

  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        title="Verify your work email"
        description="Enter the 6-digit code we sent to confirm your email address."
      />
      <VerifyOtpForm
        mode="email-verification"
        defaultEmail={params.email?.trim() || undefined}
      />
    </div>
  );
}
