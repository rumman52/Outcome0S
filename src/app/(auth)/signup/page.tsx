import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create account — OutcomeOS",
  description:
    "Create your OutcomeOS account or request early access for your e-commerce, agency, or service team.",
};

export default function SignupPage() {
  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        title="Create your account"
        description="Set up your OutcomeOS workspace to start tracking verified outcomes."
      />
      <SignupForm />
    </div>
  );
}
