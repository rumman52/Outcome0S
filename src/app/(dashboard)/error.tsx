"use client";

import { useEffect } from "react";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";

import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { Badge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";

type DashboardErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DashboardErrorPage({
  error,
  reset,
}: DashboardErrorPageProps) {
  useEffect(() => {
    console.error("Dashboard route error:", error);
  }, [error]);

  return (
    <DashboardContent className="justify-center py-12">
      <div className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex flex-col gap-4 bg-forest px-8 py-7 sm:px-10">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold tracking-[0.1em] text-mint uppercase">
              Workspace Recovery
            </span>
            <Badge variant="rejected">
              <AlertTriangle className="size-3" aria-hidden="true" />
              Render Error
            </Badge>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-heading text-5xl font-semibold tracking-[-0.05em] text-mint tabular-nums sm:text-6xl">
              500
            </span>
            <span className="text-sm text-sage-border">
              Unable to load section
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6 p-8 sm:p-10">
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-ink">
              Something interrupted this workspace view
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Retry loading this view or head back to the dashboard overview.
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
              href="/dashboard"
              variant="outline"
              size="lg"
              className="sm:flex-1"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Dashboard overview
            </LinkButton>
          </div>
        </div>
      </div>
    </DashboardContent>
  );
}
