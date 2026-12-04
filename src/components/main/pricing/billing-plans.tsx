"use client";

import { useState } from "react";

import { PlanCard } from "@/components/main/pricing/plan-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PRICING_PLANS_MOCK } from "@/mocks/pricing.mock";

import type { BillingCadence, BillingPlansProps } from "@/types/pricing.type";

export function BillingPlans({
  plans = PRICING_PLANS_MOCK,
}: BillingPlansProps) {
  const [cadence, setCadence] = useState<BillingCadence>("annual");

  function handleCadenceChange(value: string) {
    if (value === "monthly" || value === "annual") {
      setCadence(value);
    }
  }

  return (
    <section
      id="plans"
      aria-label="Illustrative pricing plans"
      className="w-full bg-forest pb-16 text-light lg:pb-20"
    >
      <div className="container">
        <Tabs
          value={cadence}
          onValueChange={handleCadenceChange}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col justify-between gap-4 border-t border-pine pt-8 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-light">
                Select billing cadence
              </p>
              <p className="text-xs text-sage-border">
                Toggle between monthly and annual illustrative BDT schedules.
              </p>
            </div>

            <TabsList
              aria-label="Billing cadence"
              className="h-auto rounded-xl border border-pine bg-forest-surface p-1"
            >
              <TabsTrigger
                value="monthly"
                className="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-sage-border hover:bg-forest-elevated/70 hover:text-light focus-visible:border-mint focus-visible:ring-mint/80 focus-visible:outline-mint data-active:bg-lime data-active:text-forest data-active:hover:bg-lime data-active:hover:text-forest"
              >
                Monthly
              </TabsTrigger>
              <TabsTrigger
                value="annual"
                className="cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold text-sage-border hover:bg-forest-elevated/70 hover:text-light focus-visible:border-mint focus-visible:ring-mint/80 focus-visible:outline-mint data-active:bg-lime data-active:text-forest data-active:hover:bg-lime data-active:hover:text-forest"
              >
                Annual
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value={cadence} className="mt-0">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {plans.map((plan) => (
                <PlanCard key={plan.id} plan={plan} cadence={cadence} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
