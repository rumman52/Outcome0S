import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Set new password — OutcomeOS",
  description: "Choose a new password for your OutcomeOS workspace account.",
};

export default function ResetPasswordPage() {
  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        badge="Step 3 of 3"
        title="Set a new password"
        description="Choose a strong password you have not used on another service."
      />
      <ResetPasswordForm />
    </div>
  );
}
