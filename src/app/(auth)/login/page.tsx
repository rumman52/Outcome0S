import type { Metadata } from "next";

import { AuthHeader } from "@/components/auth/auth-header";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in — OutcomeOS",
  description:
    "Sign in to your OutcomeOS early-access workspace to inspect verified outcomes and BDT contribution profit.",
};

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        title="Welcome back"
        description="Sign in to access your verified outcome ledger and profit analytics."
      />
      <LoginForm />
    </div>
  );
}
