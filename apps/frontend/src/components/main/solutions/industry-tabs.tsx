"use client";

import { useState } from "react";

import { IndustryPanel } from "@/components/main/solutions/industry-panel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SOLUTION_PROFILES_MOCK } from "@/mocks/solutions.mock";

import type {
  IndustryTabsProps,
  SolutionProfileId,
} from "@/types/solutions.type";

export function IndustryTabs({
  profiles = SOLUTION_PROFILES_MOCK,
}: IndustryTabsProps) {
  const [activeId, setActiveId] = useState<SolutionProfileId>(
    profiles[0]?.id ?? "ecommerce",
  );

  function handleTabChange(value: string) {
    const matched = profiles.find((profile) => profile.id === value);
    if (matched) {
      setActiveId(matched.id);
    }
  }

  return (
    <section
      aria-labelledby="solutions-showcase-heading"
      className="w-full bg-background py-16 lg:py-20"
    >
      <div className="container flex flex-col gap-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
              INTERACTIVE VERIFICATION PREVIEW
            </p>
            <h2
              id="solutions-showcase-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              Inspect how proof adapts to your revenue model.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-5 text-muted-foreground">
            Switch between business models to inspect qualifying rules, evidence
            timelines, and BDT reconciliation breakdowns.
          </p>
        </div>

        <Tabs value={activeId} onValueChange={handleTabChange}>
          <TabsList
            aria-label="Business model selector"
            className="h-auto w-full flex-wrap justify-start gap-1 rounded-xl border border-border bg-secondary p-1.5 sm:w-fit"
          >
            {profiles.map((profile) => (
              <TabsTrigger
                key={profile.id}
                value={profile.id}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold sm:text-sm data-active:bg-forest data-active:text-light data-active:hover:text-light"
              >
                {profile.tabLabel}
              </TabsTrigger>
            ))}
          </TabsList>

          {profiles.map((profile) => (
            <TabsContent key={profile.id} value={profile.id} className="pt-4">
              <IndustryPanel profile={profile} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
