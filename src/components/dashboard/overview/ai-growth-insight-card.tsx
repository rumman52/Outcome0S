import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

import { LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiGrowthInsight } from "@/types/dashboard-overview.type";

type AiGrowthInsightCardProps = {
  insight: AiGrowthInsight;
};

export function AiGrowthInsightCard({ insight }: AiGrowthInsightCardProps) {
  return (
    <Card className="h-full justify-between border-pine bg-forest text-light">
      <CardHeader className="pb-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-mint uppercase">
          <Sparkles className="size-3.5" aria-hidden="true" />
          AI Growth Insight
        </span>
        <CardTitle className="mt-1 font-heading text-lg leading-snug text-light">
          {insight.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <p className="text-xs leading-relaxed text-sage-border">
          {insight.summary}
        </p>

        <div className="rounded-xl border border-pine bg-forest-surface px-3.5 py-2.5">
          <p className="text-[11px] text-sage-border">
            Projected Contribution Lift
          </p>
          <p className="font-heading text-xl font-semibold text-mint tabular-nums">
            {insight.projectedLiftBdt}
          </p>
          <p className="mt-0.5 text-[11px] text-sage-border/90">
            {insight.confidenceLabel}
          </p>
        </div>

        <ul className="flex flex-col gap-2 text-xs text-light/90">
          {insight.evidencePoints.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 size-3.5 shrink-0 text-mint"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <LinkButton
          href={insight.actionHref}
          variant="accent"
          size="sm"
          className="w-full justify-between"
        >
          <span>{insight.actionLabel}</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </LinkButton>
      </CardContent>
    </Card>
  );
}
