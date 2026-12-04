import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { VerifyOtpForm } from "@/components/auth/verify-otp-form";

export const metadata: Metadata = {
  title: "Verify your email — OutcomeOS",
  description:
    "Confirm your work email address with a 6-digit verification code.",
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        badge="Email Verification"
        title="Verify your work email"
        description="Enter the 6-digit code we sent to confirm your early-access workspace email."
      />
      <VerifyOtpForm mode="email-verification" defaultEmail={params.email} />
    </div>
  );
}
