import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password — OutcomeOS",
  description:
    "Request a 6-digit verification code to reset your OutcomeOS workspace password.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        title="Reset your password"
        description="Enter your work email and we will send a 6-digit verification code to confirm your identity."
      />
      <ForgotPasswordForm />
    </div>
  );
}
