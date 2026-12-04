import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type {
  DeliveryHealthSummary,
  VerificationFunnelStage,
} from "@/types/dashboard-overview.type";

type VerificationFunnelCardProps = {
  stages: readonly VerificationFunnelStage[];
  deliveryHealth: DeliveryHealthSummary;
};

const STAGE_BAR_CLASS = {
  neutral: "bg-muted-foreground/35",
  pending: "bg-green",
  verified: "bg-emerald",
  profit: "bg-forest",
} as const;

export function VerificationFunnelCard({
  stages,
  deliveryHealth,
}: VerificationFunnelCardProps) {
  return (
    <Card className="h-full justify-between">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-base">
              Order Verification Funnel
            </CardTitle>
            <CardDescription>
              How placed orders convert to collected cash and profit.
            </CardDescription>
          </div>
          <Badge variant="verified">
            {deliveryHealth.deliveryRate}% delivered
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          {stages.map((stage) => (
            <div key={stage.id} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-ink">{stage.label}</span>
                <span className="font-semibold text-ink tabular-nums">
                  {stage.count.toLocaleString("en-IN")} · {stage.amountBdt}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className={`h-full rounded-full transition-all ${STAGE_BAR_CLASS[stage.tone]}`}
                  style={{ width: `${Math.min(100, stage.sharePercent)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{stage.note}</span>
                <span className="tabular-nums">{stage.sharePercent}%</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-lg border border-border bg-background/60 p-2.5 text-xs">
          <div>
            <p className="text-[11px] text-muted-foreground">RTO Rate</p>
            <p className="font-semibold text-destructive tabular-nums">
              {deliveryHealth.rtoRate}%
            </p>
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground">Uncollected Gap</p>
            <p className="font-semibold text-ink tabular-nums">
              {deliveryHealth.leakagePreventedBdt}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-muted-foreground">Avg Settlement</p>
            <p className="font-semibold text-emerald tabular-nums">
              {deliveryHealth.avgSettlementHours}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
