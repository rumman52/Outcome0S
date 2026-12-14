"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { AnalyticsFilters } from "@/components/dashboard/analytics/analytics-filters";
import { CostComposition } from "@/components/dashboard/analytics/cost-composition";
import { FinancialInsight } from "@/components/dashboard/analytics/financial-insight";
import { OrderImpact } from "@/components/dashboard/analytics/order-impact";
import { ProfitComparison } from "@/components/dashboard/analytics/profit-comparison";
import { ProfitSimulator } from "@/components/dashboard/analytics/profit-simulator";
import { ProfitSummary } from "@/components/dashboard/analytics/profit-summary";
import { ProfitTable } from "@/components/dashboard/analytics/profit-table";
import { ProfitTrend } from "@/components/dashboard/analytics/profit-trend";
import { WaterfallChart } from "@/components/dashboard/analytics/waterfall-chart";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { PROFIT_ENTRIES } from "@/mocks/profit-analytics.mock";
import { profitOf } from "@/lib/profit-analytics.util";
import type { ProfitEntry, ProfitPeriod } from "@/types/profit-analytics.type";

function exportReport(entries: readonly ProfitEntry[]) {
  const rows = [
    [
      "Week",
      "Product",
      "Campaign",
      "Channel",
      "Verified sales",
      "Revenue",
      "Goods",
      "Advertising",
      "Courier and COD",
      "Returns",
      "Contribution",
    ],
    ...entries.map((entry) => [
      entry.week,
      entry.product,
      entry.campaign,
      entry.channel,
      entry.sales,
      entry.revenue.toFixed(2),
      entry.goods.toFixed(2),
      entry.ads.toFixed(2),
      entry.delivery.toFixed(2),
      entry.returns.toFixed(2),
      profitOf(entry).toFixed(2),
    ]),
  ];
  const csv = rows
    .map((row) =>
      row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "profit-analytics-illustrative.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export function AnalyticsWorkspace() {
  const [period, setPeriod] = useState<ProfitPeriod>("30d");
  const [channel, setChannel] = useState("All channels");
  const [product, setProduct] = useState("All products");
  const [campaign, setCampaign] = useState("All campaigns");
  const entries = PROFIT_ENTRIES.filter(
    (entry) =>
      (period === "30d" || entry.week === "W4") &&
      (channel === "All channels" || entry.channel === channel) &&
      (product === "All products" || entry.product === product) &&
      (campaign === "All campaigns" || entry.campaign === campaign),
  );
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <DashboardPageHeader
        title="Profit Analytics"
        description="Understand what remains after the variable costs of delivering each outcome."
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportReport(entries)}
          >
            <Download /> Export report
          </Button>
        }
      />
      <p className="text-xs leading-relaxed text-muted-foreground">
        Illustrative data: the 30-day revenue and contribution totals follow the
        Overview. Product, campaign and cost allocations are examples, not
        observed attribution. Amounts are rounded for display.
      </p>
      <AnalyticsFilters
        period={period}
        channel={channel}
        product={product}
        campaign={campaign}
        onPeriodChange={setPeriod}
        onChannelChange={setChannel}
        onProductChange={setProduct}
        onCampaignChange={setCampaign}
      />
      <ProfitSummary entries={entries} />
      <div className="grid min-w-0 gap-4 xl:grid-cols-2">
        <WaterfallChart entries={entries} />
        <ProfitTrend entries={entries} />
      </div>
      <div className="grid min-w-0 gap-4 xl:grid-cols-2">
        <CostComposition entries={entries} />
        <OrderImpact />
      </div>
      <div className="grid min-w-0 gap-4 xl:grid-cols-2">
        <ProfitComparison entries={entries} dimension="product" />
        <ProfitComparison entries={entries} dimension="campaign" />
      </div>
      <ProfitTable entries={entries} dimension="product" />
      <ProfitTable entries={entries} dimension="campaign" />
      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ProfitSimulator />
        </div>
        <FinancialInsight entries={entries} />
      </div>
    </div>
  );
}
