import {
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Sparkles,
  Store,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  BUDGET_TIER_LABELS,
  OPTIONAL_CONNECTORS,
} from "@/constants/onboarding-options.constant";
import {
  BUSINESS_CATEGORIES,
  OUTCOME_GOALS,
} from "@/constants/onboarding.constant";
import { DEMO_WORKSPACE_PREVIEW } from "@/mocks/onboarding.mock";

import type { OnboardingPreviewProps } from "@/types/onboarding.type";

export function OnboardingPreview({
  data,
  currentStep,
}: OnboardingPreviewProps) {
  const displayWorkspace = data.workspaceName.trim() || "Your Profit Workspace";
  const displayOwner = data.ownerName.trim() || "Workspace owner";
  const categoryItem = BUSINESS_CATEGORIES.find((c) => c.id === data.category);
  const metrics = DEMO_WORKSPACE_PREVIEW[data.currency];
  const budgetInfo = data.budgetTier
    ? BUDGET_TIER_LABELS[data.currency][data.budgetTier]
    : null;

  const selectedGoalLabels = OUTCOME_GOALS.filter((g) =>
    data.goals.includes(g.id),
  ).map((g) => g.label);

  const selectedConnectorNames = OPTIONAL_CONNECTORS.filter((c) =>
    data.selectedConnectors.includes(c.id),
  ).map((c) => c.name);

  return (
    <aside
      aria-label="Live workspace preview"
      className="flex flex-col gap-5 rounded-2xl border border-pine bg-forest p-5 text-light sm:p-6 lg:sticky lg:top-22"
    >
      <div className="flex items-center justify-between gap-3 border-b border-pine pb-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-forest-elevated text-mint">
            <Store className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-light">
              {displayWorkspace}
            </p>
            <p className="truncate text-xs text-sage-border">{displayOwner}</p>
          </div>
        </div>
        <Badge variant="elevated" className="shrink-0">
          {data.currency} · {data.language.toUpperCase()}
        </Badge>
      </div>

      {/* Live Outcome Ledger Snapshot */}
      <div className="rounded-xl border border-pine bg-forest-surface p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-sage-border">
            {data.workspaceMode === "demo"
              ? "Sample data preview"
              : "Clean workspace"}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-mint">
            <Sparkles className="size-3" aria-hidden="true" />
            {currentStep.shortLabel}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-pine/70 bg-forest p-3">
            <p className="text-xs text-sage-border">Verified Collected</p>
            <p className="mt-1 font-heading text-lg font-semibold text-mint tabular-nums">
              {data.workspaceMode === "demo"
                ? metrics.collectedRevenue
                : "Ready for CSV"}
            </p>
          </div>
          <div className="rounded-lg border border-pine/70 bg-forest p-3">
            <p className="text-xs text-sage-border">Net Contribution</p>
            <p className="mt-1 font-heading text-lg font-semibold text-light tabular-nums">
              {data.workspaceMode === "demo"
                ? metrics.verifiedProfit
                : "Awaiting orders"}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-sage-border">
          {data.workspaceMode === "demo"
            ? `Includes ${metrics.sampleOrderId} (${metrics.sampleCourier}) and ${metrics.codReturnRate} COD return reconciliation.`
            : "Starts with an empty ledger so you can import your own CSV anytime."}
        </p>
      </div>

      {/* Setup Summary Checklist */}
      <div className="flex flex-col gap-3 text-xs">
        <p className="font-semibold text-mint">Current configuration</p>

        <div className="flex items-start justify-between gap-3 border-b border-pine/60 pb-2.5">
          <span className="text-sage-border">Business model</span>
          <span className="text-right font-medium text-light">
            {categoryItem ? categoryItem.title : "Not selected yet"}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 border-b border-pine/60 pb-2.5">
          <span className="text-sage-border">Monthly ad budget</span>
          <span className="text-right font-medium text-light tabular-nums">
            {budgetInfo ? budgetInfo.range : "Not set yet"}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 border-b border-pine/60 pb-2.5">
          <span className="shrink-0 text-sage-border">Data source</span>
          <span className="inline-flex min-w-0 items-center gap-1.5 text-right font-medium text-light">
            {data.dataSourceMode === "csv" ? (
              <>
                <FileSpreadsheet
                  className="size-3.5 shrink-0 text-mint"
                  aria-hidden="true"
                />
                <span className="truncate">
                  {data.csvFileName || "CSV / Spreadsheet"}
                </span>
              </>
            ) : data.dataSourceMode === "connectors" ? (
              <>
                <Database
                  className="size-3.5 shrink-0 text-mint"
                  aria-hidden="true"
                />
                {selectedConnectorNames.length > 0
                  ? `${selectedConnectorNames.length} planned`
                  : "Optional connectors"}
              </>
            ) : (
              "Skipped for now"
            )}
          </span>
        </div>

        {selectedGoalLabels.length > 0 ? (
          <div className="flex flex-col gap-1.5 pt-1">
            <span className="text-sage-border">Focus goals</span>
            <ul className="flex flex-col gap-1.5">
              {selectedGoalLabels.slice(0, 3).map((goal) => (
                <li key={goal} className="flex items-center gap-2 text-light">
                  <CheckCircle2
                    className="size-3.5 shrink-0 text-green"
                    aria-hidden="true"
                  />
                  <span>{goal}</span>
                </li>
              ))}
              {selectedGoalLabels.length > 3 ? (
                <li className="pl-5 text-sage-border">
                  +{selectedGoalLabels.length - 3} more selected
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
