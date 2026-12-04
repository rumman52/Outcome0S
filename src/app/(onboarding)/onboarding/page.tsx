import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard";
import { BrandLogo } from "@/components/shared/common/brand-logo";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workspace Setup · OutcomeOS",
  description:
    "Set up your OutcomeOS profit verification workspace in a few guided steps.",
};

export default function OnboardingPage() {
  return (
    <div className="min-h-dvh bg-background">
      <header className="sticky top-0 z-40 border-b border-pine bg-forest/95 text-light backdrop-blur-xs">
        <div className="container flex min-h-16 items-center justify-between gap-4">
          <BrandLogo tone="dark" />

          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-sage-border transition-colors hover:text-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to OutcomeOS</span>
          </Link>
        </div>
      </header>

      <main>
        <OnboardingWizard />
      </main>
    </div>
  );
}
