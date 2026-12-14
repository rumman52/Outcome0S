import type { OverviewKpiMetric } from "@/types/dashboard-overview.type";
import type { DashboardSummary } from "@/types/workspace.type";

export function formatMinor(minor: number) {
  const digits = String(Math.abs(minor)).padStart(3, "0");
  return `${minor < 0 ? "−" : ""}৳${digits.slice(0, -2)}.${digits.slice(-2)}`;
}

function countLabel(value: number, label: string) {
  return `${value} ${label}${value === 1 ? "" : "s"}`;
}

export function workspaceMetrics({
  profit,
  funnel,
  campaigns,
}: DashboardSummary): OverviewKpiMetric[] {
  return [
    {
      id: "profit",
      label: "Contribution profit",
      value: formatMinor(profit.contribution_profit_minor),
      contextLine: "After performance fees",
      subValue: "Sandbox · BDT",
      delta: "All time",
      deltaTone: "neutral",
    },
    {
      id: "revenue",
      label: "Performance fee",
      value: formatMinor(profit.performance_fee_minor),
      contextLine: "Net of credits",
      subValue: "From ledger entries",
      delta: "BDT",
      deltaTone: "neutral",
    },
    {
      id: "ad-spend",
      label: "Campaigns",
      value: String(campaigns.length),
      contextLine: "Sandbox campaigns",
      subValue: countLabel(funnel.conversations, "conversation"),
      delta: "All time",
      deltaTone: "neutral",
    },
    {
      id: "outcomes",
      label: "Outcomes",
      value: String(funnel.outcomes),
      contextLine: `${countLabel(funnel.orders, "order")} · ${countLabel(funnel.leads, "lead")}`,
      subValue: countLabel(funnel.disputes, "dispute"),
      delta: "All states",
      deltaTone: "neutral",
    },
  ];
}
