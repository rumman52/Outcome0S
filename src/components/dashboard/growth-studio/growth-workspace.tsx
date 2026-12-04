"use client";

import { useState } from "react";
import { CreativeView } from "@/components/dashboard/growth-studio/creative-view";
import { ExperimentsView } from "@/components/dashboard/growth-studio/experiments-view";
import { GrowthOverview } from "@/components/dashboard/growth-studio/growth-overview";
import { ResearchView } from "@/components/dashboard/growth-studio/research-view";
import { StrategyView } from "@/components/dashboard/growth-studio/strategy-view";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { INITIAL_GROWTH_PLAN } from "@/mocks/growth-studio.mock";
import type { GrowthPlan, GrowthView } from "@/types/growth-studio.type";

export function GrowthWorkspace() {
  const [view, setView] = useState<GrowthView>("overview");
  const [plan, setPlan] = useState(INITIAL_GROWTH_PLAN);
  function updatePlan(field: keyof GrowthPlan, value: string) {
    setPlan((current) => ({ ...current, [field]: value }));
  }
  function changeView(value: string | number | null) {
    if (
      value === "overview" ||
      value === "research" ||
      value === "strategy" ||
      value === "creative" ||
      value === "experiments"
    )
      setView(value);
  }
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <DashboardPageHeader
        title="Growth Studio"
        description="Turn ideas into considered plans, creative and experiments."
      />
      <p className="text-xs text-muted-foreground">
        Fictional workspace content · Changes remain in this session
      </p>
      <Tabs value={view} onValueChange={changeView} className="gap-5">
        <div className="overflow-x-auto">
          <TabsList variant="line" aria-label="Growth Studio workspaces">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="research">Research</TabsTrigger>
            <TabsTrigger value="strategy">Strategy</TabsTrigger>
            <TabsTrigger value="creative">Creative</TabsTrigger>
            <TabsTrigger value="experiments">Experiments</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="overview">
          <GrowthOverview onNavigate={setView} />
        </TabsContent>
        <TabsContent value="research">
          <ResearchView />
        </TabsContent>
        <TabsContent value="strategy">
          <StrategyView plan={plan} onChange={updatePlan} />
        </TabsContent>
        <TabsContent value="creative" keepMounted>
          <CreativeView plan={plan} onChange={updatePlan} />
        </TabsContent>
        <TabsContent value="experiments" keepMounted>
          <ExperimentsView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
