import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { RecentOutcomesCardProps } from "@/types/dashboard-overview.type";

const OUTCOME_STATUS_LABEL = {
  verified: "Verified",
  pending: "Pending POD",
  rejected: "RTO / Void",
} as const;

export function RecentOutcomesCard({ outcomes }: RecentOutcomesCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base">
              Recent Verified Outcomes
            </CardTitle>
            <CardDescription>
              Latest order-level reconciliations across couriers and ad
              channels.
            </CardDescription>
          </div>
          <LinkButton href="/dashboard/outcomes" variant="outline" size="xs">
            Full ledger
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </LinkButton>
        </div>
      </CardHeader>

      <CardContent>
        {outcomes.length === 0 && (
          <p className="py-4 text-sm text-muted-foreground">
            No outcomes for this source.
          </p>
        )}
        <ul className="divide-y divide-border/70">
          {outcomes.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs first:pt-1 last:pb-0"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {item.orderCode}
                  </span>
                  <span className="truncate text-muted-foreground">
                    {item.customerArea}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {item.sourceLabel} · {item.courierLabel} · {item.timestamp}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-semibold text-ink tabular-nums">
                    {item.collectedBdt}
                  </p>
                  <p
                    className={`text-[11px] font-medium tabular-nums ${
                      item.status === "verified"
                        ? "text-emerald"
                        : item.status === "rejected"
                          ? "text-destructive"
                          : "text-muted-foreground"
                    }`}
                  >
                    {item.netProfitBdt}
                  </p>
                </div>
                <Badge variant={item.status}>
                  {OUTCOME_STATUS_LABEL[item.status]}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
