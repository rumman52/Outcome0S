"use client";

import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";
import {
  BUDGET_TIER_LABELS,
  OPTIONAL_CONNECTORS,
} from "@/constants/onboarding-options.constant";
import { BUSINESS_CATEGORIES } from "@/constants/onboarding.constant";

import type { OnboardingCompleteStepProps } from "@/types/onboarding.type";

export function OnboardingCompleteStep({
  data,
  onRestart,
}: OnboardingCompleteStepProps) {
  const category = BUSINESS_CATEGORIES.find((c) => c.id === data.category);
  const budget = data.budgetTier
    ? BUDGET_TIER_LABELS[data.currency][data.budgetTier]
    : null;
  const connectorCount = data.selectedConnectors.length;
  const connectorNames = OPTIONAL_CONNECTORS.filter((c) =>
    data.selectedConnectors.includes(c.id),
  )
    .map((c) => c.name)
    .join(", ");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-3.5 rounded-xl border border-emerald/30 bg-mint-soft/60 p-4">
        <CheckCircle2
          className="mt-0.5 size-6 shrink-0 text-emerald"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading text-lg font-semibold text-ink">
              {data.workspaceName || "Your workspace"} is configured
            </h2>
            <Badge variant="verified">Ready</Badge>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Review your workspace summary below. You can update any setting
            anytime.
          </p>
        </div>
      </div>

      <dl className="grid gap-3 rounded-xl border border-border bg-secondary/40 p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Business</dt>
          <dd className="font-semibold text-ink">
            {data.businessName || "Not specified"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Category</dt>
          <dd className="font-semibold text-ink">
            {category?.title || "Not specified"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Currency & budget</dt>
          <dd className="font-semibold text-ink tabular-nums">
            {data.currency} · {budget ? budget.range : "Flexible"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Starting mode</dt>
          <dd className="font-semibold text-ink">
            {data.workspaceMode === "demo"
              ? "Interactive demo workspace"
              : "Clean empty workspace"}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs text-muted-foreground">Data source</dt>
          <dd className="font-medium text-ink">
            {data.dataSourceMode === "csv"
              ? `CSV import (${data.csvFileName || "Sample spreadsheet ready"})`
              : data.dataSourceMode === "connectors" && connectorCount > 0
                ? `Planned optional connectors: ${connectorNames}`
                : "Skipped for now — ready to add later"}
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap items-center gap-3">
        <LinkButton href="/how-it-works" size="lg">
          Explore product walkthrough
          <ArrowRight className="size-4" aria-hidden="true" />
        </LinkButton>

        <LinkButton href="/" variant="outline" size="lg">
          Back to home
        </LinkButton>

        <Button
          type="button"
          variant="ghost"
          size="lg"
          onClick={onRestart}
          className="ml-auto"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Restart setup
        </Button>
      </div>
    </div>
  );
}
