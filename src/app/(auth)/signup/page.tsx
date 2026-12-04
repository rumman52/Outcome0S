import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Create account — OutcomeOS",
  description:
    "Create your invited OutcomeOS early-access account or request access for your Bangladeshi e-commerce or agency team.",
};

export default function SignupPage() {
  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        badge="Invited Workspace"
        title="Create your account"
        description="Set up your OutcomeOS login to verify your work email and preview the workspace."
      />
      <SignupForm />
    </div>
  );
}
