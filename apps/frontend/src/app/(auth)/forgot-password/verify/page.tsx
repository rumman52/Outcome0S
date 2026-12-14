import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { VerifyOtpForm } from "@/components/auth/verify-otp-form";

import type { AuthEmailSearchParamsPageProps } from "@/types/auth.type";

export const metadata: Metadata = {
  title: "Verify reset code — OutcomeOS",
  description:
    "Enter the 6-digit verification code to continue resetting your OutcomeOS password.",
};

export default async function ForgotPasswordVerifyPage({
  searchParams,
}: AuthEmailSearchParamsPageProps) {
  const params = await searchParams;

  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        title="Check your email for a code"
        description="Enter the 6-digit verification code below to set a new password."
      />
      <VerifyOtpForm
        mode="forgot-password"
        defaultEmail={params.email?.trim() || undefined}
      />
    </div>
  );
}
