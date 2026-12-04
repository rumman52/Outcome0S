"use client";

import { useEffect } from "react";
import { AlertTriangle, Compass, RotateCcw } from "lucide-react";

import { BrandLogo } from "@/components/shared/common/brand-logo";
import { Badge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";

type GlobalErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalErrorPage({
  error,
  reset,
}: GlobalErrorPageProps) {
  useEffect(() => {
    console.error("OutcomeOS route error:", error);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-12 sm:px-6">
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex flex-col gap-5 bg-forest px-8 py-8 sm:px-10 sm:py-10">
          <div className="flex items-center justify-between gap-4">
            <BrandLogo href="/" tone="dark" className="px-0" />
            <Badge variant="rejected">
              <AlertTriangle className="size-3" aria-hidden="true" />
              Runtime Error
            </Badge>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="font-heading text-6xl font-semibold tracking-[-0.05em] text-mint tabular-nums sm:text-7xl">
              500
            </span>
            <span className="text-sm font-medium text-sage-border">
              Something went wrong
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6 p-8 sm:p-10">
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
              This view ran into an issue
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              An unexpected error interrupted rendering. Retry loading this page
              or return to the home screen.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              size="lg"
              onClick={reset}
              className="sm:flex-1"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Try again
            </Button>
            <LinkButton
              href="/"
              variant="outline"
              size="lg"
              className="sm:flex-1"
            >
              <Compass className="size-4" aria-hidden="true" />
              Go to home
            </LinkButton>
          </div>
        </div>
      </div>
    </main>
  );
}
