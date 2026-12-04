import {
  CheckCircle2,
  CircleDollarSign,
  Megaphone,
  TrendingUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { OverviewKpiMetric } from "@/types/dashboard-overview.type";

type OverviewKpiGridProps = {
  kpis: readonly OverviewKpiMetric[];
};

const KPI_ICON_MAP = {
  revenue: CircleDollarSign,
  profit: TrendingUp,
  "ad-spend": Megaphone,
  outcomes: CheckCircle2,
} as const;

export function OverviewKpiGrid({ kpis }: OverviewKpiGridProps) {
  return (
    <section aria-label="Key financial metrics">
      <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = KPI_ICON_MAP[kpi.id];
          const badgeVariant =
            kpi.deltaTone === "positive"
              ? "verified"
              : kpi.deltaTone === "negative"
                ? "rejected"
                : "neutral";

          return (
            <Card key={kpi.id} className="gap-3 py-4">
              <CardContent className="flex flex-col gap-3 px-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Icon
                      className="size-3.5 shrink-0 text-emerald"
                      aria-hidden="true"
                    />
                    {kpi.label}
                  </span>
                  <Badge variant={badgeVariant}>{kpi.delta}</Badge>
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
    </section>
  );
}
