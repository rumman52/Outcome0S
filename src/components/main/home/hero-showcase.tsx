"use client";

import { Activity, BarChart3, Layers } from "lucide-react";

import { EvidenceLedger } from "@/components/main/home/evidence-ledger";
import { ShowcaseChannelsView } from "@/components/main/home/showcase-channels-view";
import { ShowcaseProfitView } from "@/components/main/home/showcase-profit-view";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import type { HeroShowcaseProps } from "@/types/home.type";

export function HeroShowcase({ showcase }: HeroShowcaseProps) {
  return (
    <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:mt-14">
      <Tabs defaultValue="profit" className="gap-0">
        <div className="flex flex-col gap-3 border-b border-border bg-secondary/40 px-4 pt-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-wrap items-center gap-2 pb-1 sm:pb-3">
            <span className="text-xs font-semibold text-foreground">
              {showcase.workspaceLabel}
            </span>
            <Badge variant="verified">{showcase.sampleBadge}</Badge>
          </div>

          <div className="w-full overflow-x-auto pb-1.5 sm:w-auto sm:pb-1.5">
            <TabsList
              variant="line"
              aria-label="OutcomeOS workspace preview views"
              className="h-auto group-data-horizontal/tabs:h-auto"
            >
              <TabsTrigger
                value="profit"
                className="h-9 px-3 py-1.5 text-xs has-data-[icon=inline-start]:pl-3 sm:text-sm"
              >
                <BarChart3 data-icon="inline-start" />
                Profit Overview
              </TabsTrigger>
              <TabsTrigger
                value="ledger"
                className="h-9 px-3 py-1.5 text-xs has-data-[icon=inline-start]:pl-3 sm:text-sm"
              >
                <Activity data-icon="inline-start" />
                Evidence Ledger
              </TabsTrigger>
              <TabsTrigger
                value="channels"
                className="h-9 px-3 py-1.5 text-xs has-data-[icon=inline-start]:pl-3 sm:text-sm"
              >
                <Layers data-icon="inline-start" />
                Channel Truth
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <div className="bg-background/40 p-4 sm:p-6">
          <TabsContent value="profit">
            <ShowcaseProfitView data={showcase.profitView} />
          </TabsContent>
          <TabsContent value="ledger">
            <EvidenceLedger record={showcase.evidenceRecord} />
          </TabsContent>
          <TabsContent value="channels">
            <ShowcaseChannelsView channels={showcase.channelsView} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
