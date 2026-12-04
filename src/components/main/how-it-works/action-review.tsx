import { Sparkles } from "lucide-react";

import { ApprovalQueue } from "@/components/main/how-it-works/approval-queue";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STAGE_COPY } from "@/constants/how-it-works.constant";
import { AI_RECOMMENDATION_MOCK } from "@/mocks/how-it-works-actions.mock";

export function ActionReview() {
  const { stage6, stage7 } = STAGE_COPY;
  const ai = AI_RECOMMENDATION_MOCK;

  return (
    <section
      aria-labelledby="stage-6-heading"
      className="w-full bg-secondary py-16 lg:py-20"
    >
      <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        <div id="stage-6" className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-col gap-2">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
              {stage6.eyebrow}
            </p>
            <h2
              id="stage-6-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            >
              {stage6.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {stage6.description}
            </p>
          </div>

          <Card className="gap-4 border-border shadow-none">
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-mint-soft text-emerald">
                  <Sparkles className="size-4" aria-hidden="true" />
                </span>
                <CardTitle className="text-base font-semibold text-foreground">
                  {ai.title}
                </CardTitle>
              </div>
              <Badge variant="elevated">{ai.badgeLabel}</Badge>
            </CardHeader>

            <CardContent className="flex flex-col gap-4">
              <p className="text-sm leading-6 text-foreground">
                {ai.observation}
              </p>

              <div className="rounded-lg bg-secondary/80 p-3">
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-emerald">
                  Cited Evidence
                </p>
                <ul className="mt-1.5 flex flex-col gap-1 text-xs text-foreground">
                  {ai.evidenceCitations.map((citation) => (
                    <li key={citation}>• {citation}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border pt-3">
                <p className="text-xs font-semibold text-foreground">
                  Proposed Action: {ai.proposedAction}
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-emerald">
                  {ai.projectedImpact}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div id="stage-7" className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-col gap-2">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
              {stage7.eyebrow}
            </p>
            <h2
              id="stage-7-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:leading-[1.12]"
            >
              {stage7.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {stage7.description}
            </p>
          </div>

          <ApprovalQueue />
        </div>
      </div>
    </section>
  );
}
