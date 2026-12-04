"use client";

import { AnalyticsSelect } from "@/components/dashboard/analytics/analytics-select";
import { PROFIT_ENTRIES } from "@/mocks/profit-analytics.mock";
import type { AnalyticsFilterProps } from "@/types/profit-analytics.type";

export function AnalyticsFilters(props: AnalyticsFilterProps) {
  return (
    <div className="flex flex-wrap items-end gap-3 rounded-xl border bg-card p-4">
      <AnalyticsSelect
        label="Period"
        value={props.period === "30d" ? "Last 30 days" : "Latest week"}
        options={["Last 30 days", "Latest week"]}
        onChange={(value) =>
          props.onPeriodChange(value === "Last 30 days" ? "30d" : "7d")
        }
      />
      <AnalyticsSelect
        label="Channel"
        value={props.channel}
        options={[
          "All channels",
          ...new Set(PROFIT_ENTRIES.map((entry) => entry.channel)),
        ]}
        onChange={props.onChannelChange}
      />
      <AnalyticsSelect
        label="Product"
        value={props.product}
        options={[
          "All products",
          ...new Set(PROFIT_ENTRIES.map((entry) => entry.product)),
        ]}
        onChange={props.onProductChange}
      />
      <AnalyticsSelect
        label="Campaign"
        value={props.campaign}
        options={[
          "All campaigns",
          ...new Set(PROFIT_ENTRIES.map((entry) => entry.campaign)),
        ]}
        onChange={props.onCampaignChange}
      />
    </div>
  );
}
