import type { Metadata } from "next";

import { AuthErrorCard } from "@/components/auth/auth-error-card";
import { AuthHeader } from "@/components/auth/auth-header";
import { isAuthErrorReason } from "@/types/auth.type";

import type { AuthErrorPageProps } from "@/types/auth.type";

export const metadata: Metadata = {
  title: "Authentication issue — OutcomeOS",
  description:
    "Recover from sign-in, verification code, or early-access invitation issues on OutcomeOS.",
};

export default async function AuthErrorPage({
  searchParams,
}: AuthErrorPageProps) {
  const params = await searchParams;
  const reason = isAuthErrorReason(params.reason)
    ? params.reason
    : "invalid-credentials";

  return (
    <div className="flex flex-col gap-7">
      <AuthHeader
        title="Authentication could not complete"
        description="Review the issue below and choose the next step to recover your workspace access."
      />
      <AuthErrorCard reason={reason} />
    </div>
  );
}
