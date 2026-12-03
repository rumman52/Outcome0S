import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { ShowcaseProfitViewProps } from "@/types/home.type";

export function ShowcaseProfitView({ data }: ShowcaseProfitViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {data.metrics.map((metric) => (
          <Card key={metric.id} size="sm" className="gap-2">
            <CardHeader className="gap-1">
              <CardDescription className="text-xs font-medium">
                {metric.label}
              </CardDescription>
              <CardTitle className="text-2xl font-semibold tracking-tight tabular-nums">
                {metric.value}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant={metric.tone}>{metric.delta}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Card size="sm" className="gap-3 lg:col-span-3">
          <CardHeader className="gap-0.5">
            <CardTitle>
              <h2 className="text-base font-semibold">
                Courier &amp; COD Settlement
              </h2>
            </CardTitle>
            <CardDescription className="text-xs">
              Verified delivery rates and settled BDT across active partners
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {data.couriers.map((item) => (
              <div key={item.id} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-foreground">
                    {item.courier}
                  </span>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span className="text-muted-foreground">
                      {item.deliveredRate}
                    </span>
                    <span className="font-semibold text-foreground">
                      {item.settledBdt}
                    </span>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="h-2 w-full overflow-hidden rounded-full bg-muted"
                >
                  <div
                    className="h-full rounded-full bg-emerald"
                    style={{
                      width: `${Math.min(100, Math.max(0, item.progressPercent))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card size="sm" className="justify-between gap-3 bg-forest text-light lg:col-span-2">
          <CardHeader className="gap-1">
            <span className="text-[0.6875rem] font-bold tracking-wider uppercase text-mint">
              {data.featuredOrderCode}
            </span>
            <CardTitle className="text-2xl font-semibold tabular-nums text-light">
              {data.featuredOrderAmount}
            </CardTitle>
            <CardDescription className="text-xs text-sage-border">
              {data.featuredOrderSummary}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-2 border-t border-pine pt-3">
            <Badge variant="verified">Verified Outcome</Badge>
            <span className="text-xs text-sage-border">Rule v1.2</span>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

