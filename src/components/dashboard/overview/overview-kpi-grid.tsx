import { CheckCircle2, CircleDollarSign, Megaphone } from "lucide-react";

import { ContributionProfitHeroCard } from "@/components/dashboard/overview/contribution-profit-hero-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { OverviewKpiGridProps } from "@/types/dashboard-overview.type";

const SUPPORTING_ICON_MAP = {
  revenue: CircleDollarSign,
  "ad-spend": Megaphone,
  outcomes: CheckCircle2,
} as const;

export function OverviewKpiGrid({ kpis, trends }: OverviewKpiGridProps) {
  const profitMetric = kpis.find((item) => item.id === "profit") ?? kpis[0];
  const supportingMetrics = kpis.filter((item) => item.id !== profitMetric?.id);

  return (
    <section aria-label="Key financial metrics">
      <div className="grid gap-3.5 xl:grid-cols-12">
        {profitMetric ? (
          <div className="min-w-0 xl:col-span-4">
            <ContributionProfitHeroCard metric={profitMetric} trends={trends} />
          </div>
        ) : null}

        <div className="grid min-w-0 gap-3.5 sm:grid-cols-3 xl:col-span-8">
          {supportingMetrics.map((kpi) => {
            const Icon =
              SUPPORTING_ICON_MAP[kpi.id as keyof typeof SUPPORTING_ICON_MAP] ??
              CircleDollarSign;
            const badgeVariant =
              kpi.deltaTone === "positive"
                ? "verified"
                : kpi.deltaTone === "negative"
                  ? "rejected"
                  : "neutral";

            return (
              <Card key={kpi.id} className="justify-between gap-2 py-4">
                <CardContent className="flex h-full flex-col justify-between gap-3 px-4">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-mint-soft/70 text-emerald">
                        <Icon
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                      <span>{kpi.label}</span>
                    </span>
                    <Badge variant={badgeVariant} className="shrink-0">
                      {kpi.delta}
                    </Badge>
                  </div>

                  <div className="flex flex-col gap-1">
                    <p className="font-heading text-2xl font-semibold tracking-[-0.03em] text-ink tabular-nums">
                      {kpi.value}
                    </p>
                    <p className="text-xs font-medium text-ink/80 tabular-nums">
                      {kpi.contextLine}
                    </p>
                    <p className="text-[11px] text-muted-foreground tabular-nums">
                      {kpi.subValue}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
