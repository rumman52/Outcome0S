import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { VerifyOtpForm } from "@/components/auth/verify-otp-form";

export const metadata: Metadata = {
  title: "Verify reset code — OutcomeOS",
  description:
    "Enter the 6-digit verification code to continue resetting your OutcomeOS password.",
};

export default async function ForgotPasswordVerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        badge="Password Recovery"
        title="Check your email for a code"
        description="Enter the 6-digit verification code below to set a new password for your workspace."
      />
      <VerifyOtpForm mode="forgot-password" defaultEmail={params.email} />
    </div>
  );
}
