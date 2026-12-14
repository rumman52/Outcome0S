import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiGrowthInsightCardProps } from "@/types/dashboard-overview.type";

export function AiGrowthInsightCard({ insight }: AiGrowthInsightCardProps) {
  return (
    <Card className="h-full justify-between border-emerald/25 bg-mint-soft/45 text-ink">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-emerald uppercase">
            <Sparkles className="size-3.5" aria-hidden="true" />
            AI Growth Insight
          </span>
          <Badge variant="neutral" className="bg-card text-[10px]">
            Sample Insight
          </Badge>
        </div>
        <CardTitle className="mt-1 font-heading text-lg leading-snug text-ink">
          {insight.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-3.5">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {insight.summary}
        </p>

        <div className="rounded-xl border border-emerald/20 bg-card px-3.5 py-2.5">
          <p className="text-[11px] text-muted-foreground">
            Estimated Contribution Opportunity
          </p>
          <p className="font-heading text-xl font-semibold text-emerald tabular-nums">
            {insight.projectedLiftBdt}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {insight.confidenceLabel}
          </p>
        </div>

        <ul className="flex flex-col gap-2 text-xs text-ink/90">
          {insight.evidencePoints.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 size-3.5 shrink-0 text-emerald"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 pt-1 sm:flex-row xl:flex-col">
          <LinkButton
            href={insight.actionHref}
            variant="default"
            size="sm"
            className="w-full justify-between"
          >
            <span>{insight.actionLabel}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </LinkButton>
          <LinkButton
            href="/dashboard/outcomes"
            variant="outline"
            size="sm"
            className="w-full justify-between bg-card"
          >
            <span>Inspect Supporting Outcomes</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </LinkButton>
        </div>
      </CardContent>
    </Card>
  );
}
