"use client";

import { useState } from "react";

import { AiGrowthInsightCard } from "@/components/dashboard/overview/ai-growth-insight-card";
import { CampaignComparisonCard } from "@/components/dashboard/overview/campaign-comparison-card";
import { IntegrationHealthCard } from "@/components/dashboard/overview/integration-health-card";
import { OverviewFilterBar } from "@/components/dashboard/overview/overview-filter-bar";
import { OverviewKpiGrid } from "@/components/dashboard/overview/overview-kpi-grid";
import { ProductProfitabilityCard } from "@/components/dashboard/overview/product-profitability-card";
import { RecentOutcomesCard } from "@/components/dashboard/overview/recent-outcomes-card";
import { RevenueProfitChart } from "@/components/dashboard/overview/revenue-profit-chart";
import { VerificationFunnelCard } from "@/components/dashboard/overview/verification-funnel-card";
import {
  getOverviewSnapshot,
  INTEGRATION_HEALTH_ITEMS,
  MISSING_EVIDENCE_WARNINGS,
} from "@/mocks/dashboard-overview.mock";
import type {
  OverviewDateRange,
  OverviewSourceFilter,
} from "@/types/dashboard-overview.type";

export function OverviewDashboard() {
  const [dateRange, setDateRange] = useState<OverviewDateRange>("30d");
  const [source, setSource] = useState<OverviewSourceFilter>("all");

  const snapshot = getOverviewSnapshot(dateRange, source);

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <OverviewFilterBar
        dateRange={dateRange}
        source={source}
        onDateRangeChange={setDateRange}
        onSourceChange={setSource}
      />

      <OverviewKpiGrid kpis={snapshot.kpis} trends={snapshot.trends} />

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <RevenueProfitChart trends={snapshot.trends} />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <VerificationFunnelCard
            stages={snapshot.funnel}
            deliveryHealth={snapshot.deliveryHealth}
          />
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-8">
          <CampaignComparisonCard campaigns={snapshot.campaigns} />
        </div>
        <div className="min-w-0 xl:col-span-4">
          <AiGrowthInsightCard insight={snapshot.aiInsight} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <ProductProfitabilityCard products={snapshot.products} />
        </div>
        <div className="min-w-0 lg:col-span-6">
          <RecentOutcomesCard outcomes={snapshot.recentOutcomes} />
        </div>
      </div>

      <IntegrationHealthCard
        integrations={INTEGRATION_HEALTH_ITEMS}
        warnings={MISSING_EVIDENCE_WARNINGS}
      />
    </div>
  );
}
