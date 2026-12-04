import { ArrowUpRight, TrendingUp } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { buildSparklinePoints } from "@/lib/dashboard-overview.util";
import type { ContributionProfitHeroCardProps } from "@/types/dashboard-overview.type";

export function ContributionProfitHeroCard({
  metric,
  trends,
}: ContributionProfitHeroCardProps) {
  const sparkValues = trends.map((point) => point.contributionProfit);
  const polylinePoints = buildSparklinePoints(sparkValues);

  return (
    <Card className="h-full justify-between border-pine bg-forest py-4 text-light">
      <CardContent className="flex h-full flex-col justify-between gap-4 px-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-forest-surface text-mint">
              <TrendingUp className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-mint">{metric.label}</p>
              <p className="text-[11px] text-sage-border">
                After COGS, courier &amp; ad spend
              </p>
            </div>
          </div>

          <Badge
            variant="elevated"
            className="shrink-0 border-pine bg-forest-surface text-lime"
          >
            {metric.delta}
          </Badge>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-heading text-2xl font-semibold tracking-[-0.03em] text-light tabular-nums sm:text-3xl">
              {metric.value}
            </p>
            <p className="mt-1 text-xs font-medium text-mint/90 tabular-nums">
              {metric.contextLine}
            </p>
          </div>

          {polylinePoints ? (
            <svg
              viewBox="0 0 140 40"
              aria-hidden="true"
              className="h-10 w-24 shrink-0 overflow-visible sm:w-28"
            >
              <polyline
                fill="none"
                stroke="var(--lime)"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
              />
            </svg>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-pine/80 pt-2.5 text-[11px]">
          <span className="text-sage-border tabular-nums">
            {metric.subValue}
          </span>
          <Link
            href="/dashboard/analytics"
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-mint transition-colors hover:text-lime"
          >
            <span>Profit Analytics</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
