"use client";

import { CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { WORKSPACE_MODES } from "@/constants/onboarding-options.constant";
import { cn } from "@/lib/utils";
import { DEMO_WORKSPACE_PREVIEW } from "@/mocks/onboarding.mock";

import type { OnboardingStepProps } from "@/types/onboarding.type";

export function WorkspaceModeStep({ data, onChange }: OnboardingStepProps) {
  const preview = DEMO_WORKSPACE_PREVIEW[data.currency];

  return (
    <div className="flex flex-col gap-5">
      <div
        role="radiogroup"
        aria-label="Workspace starting mode"
        className="flex flex-col gap-3"
      >
        {WORKSPACE_MODES.map((mode) => {
          const Icon = mode.icon;
          const isSelected = data.workspaceMode === mode.id;
          return (
            <label
              key={mode.id}
              className={cn(
                "flex cursor-pointer items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors focus-within:ring-2 focus-within:ring-ring",
                isSelected
                  ? "border-emerald bg-mint-soft/50"
                  : "border-border bg-card hover:border-emerald/50",
              )}
            >
              <input
                type="radio"
                name="workspaceMode"
                value={mode.id}
                checked={isSelected}
                onChange={() => onChange("workspaceMode", mode.id)}
                className="sr-only"
              />
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg",
                    isSelected
                      ? "bg-emerald text-light"
                      : "bg-secondary text-muted-foreground",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-ink">
                      {mode.title}
                    </span>
                    <Badge variant={isSelected ? "verified" : "neutral"}>
                      {mode.badge}
                    </Badge>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {mode.subtitle}
                  </p>
                </div>
              </div>
              <CheckCircle2
                className={cn(
                  "mt-1 size-4 shrink-0",
                  isSelected ? "text-emerald" : "text-border",
                )}
                aria-hidden="true"
              />
            </label>
          );
        })}
      </div>

      {data.workspaceMode === "demo" ? (
        <div className="rounded-xl border border-border bg-secondary/50 p-4">
          <p className="text-xs font-semibold text-ink">
            Included sample {data.currency} metrics
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-3">
              <p className="text-xs text-muted-foreground">Ad-reported</p>
              <p className="mt-0.5 font-heading text-base font-semibold text-ink tabular-nums">
                {preview.reportedRevenue}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-3">
              <p className="text-xs text-muted-foreground">Verified cash</p>
              <p className="mt-0.5 font-heading text-base font-semibold text-emerald tabular-nums">
                {preview.collectedRevenue}
              </p>
            </div>
            <div className="col-span-2 rounded-lg border border-border bg-card p-3 sm:col-span-1">
              <p className="text-xs text-muted-foreground">COD return rate</p>
              <p className="mt-0.5 font-heading text-base font-semibold text-ink tabular-nums">
                {preview.codReturnRate}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
