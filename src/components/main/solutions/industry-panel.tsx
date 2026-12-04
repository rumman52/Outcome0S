import { EvidenceStepRow } from "@/components/main/home/evidence-step-row";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import type {
  IndustryPanelProps,
  OutcomeBreakdownSegment,
} from "@/types/solutions.type";

const SEGMENT_TONE_CLASS: Record<OutcomeBreakdownSegment["tone"], string> = {
  verified: "bg-emerald",
  pending: "bg-lime",
  rejected: "bg-destructive/80",
};

const SEGMENT_DOT_CLASS: Record<OutcomeBreakdownSegment["tone"], string> = {
  verified: "bg-emerald",
  pending: "bg-status-pending-fg",
  rejected: "bg-destructive",
};

export function IndustryPanel({ profile }: IndustryPanelProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <div className="flex flex-col gap-5 lg:col-span-5">
        <div className="flex flex-col gap-2">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
            {profile.eyebrow}
          </p>
          <h3 className="font-heading text-2xl leading-tight font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
            {profile.title}
          </h3>
        </div>

        <dl className="flex flex-col gap-3 rounded-[0.875rem] border border-border bg-card p-5">
          <div className="flex flex-col gap-1">
            <dt className="text-xs font-bold tracking-[0.06em] uppercase text-muted-foreground">
              The challenge
            </dt>
            <dd className="text-sm leading-6 text-foreground">
              {profile.challenge}
            </dd>
          </div>
          <Separator />
          <div className="flex flex-col gap-1">
            <dt className="text-xs font-bold tracking-[0.06em] uppercase text-emerald">
              OutcomeOS solution
            </dt>
            <dd className="text-sm leading-6 text-foreground">
              {profile.solution}
            </dd>
          </div>
        </dl>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {profile.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="flex flex-col gap-0.5 rounded-lg border border-border bg-card px-3.5 py-3"
            >
              <span className="text-xs text-muted-foreground">{kpi.label}</span>
              <span className="font-heading text-xl font-semibold tracking-tight tabular-nums text-foreground">
                {kpi.value}
              </span>
              <span className="text-[0.6875rem] text-emerald">{kpi.note}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-[1.1875rem] border border-pine bg-forest-surface p-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-mint">
            Outcome verification workspace
          </span>
          <span className="font-mono text-[0.6875rem] text-sage-border">
            {profile.ruleVersion}
          </span>
        </div>

        <Card className="gap-3 border-0 shadow-none">
          <CardHeader className="gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[0.6875rem]">
              <span className="font-bold tracking-[0.1em] uppercase text-emerald">
                {profile.recordCode}
              </span>
              <Badge variant={profile.statusVariant}>
                {profile.statusLabel}
              </Badge>
            </div>
            <Separator />
            <div className="flex flex-col gap-0.5">
              <CardTitle>{profile.recordTitle}</CardTitle>
              <CardDescription>{profile.recordSubtitle}</CardDescription>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col gap-4">
            <ol className="flex flex-col divide-y divide-border">
              {profile.steps.map((step) => (
                <EvidenceStepRow key={step.sequence} step={step} />
              ))}
            </ol>

            <div className="flex flex-col gap-2.5 rounded-lg bg-muted p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">
                  {profile.breakdownTitle}
                </span>
                <span className="text-[0.6875rem] font-medium text-muted-foreground">
                  Illustrative BDT data
                </span>
              </div>

              <div
                aria-label={profile.breakdownTitle}
                className="flex h-2.5 w-full overflow-hidden rounded-full bg-border"
              >
                {profile.breakdownSegments.map((segment) => (
                  <div
                    key={segment.label}
                    style={{ width: `${segment.sharePercent}%` }}
                    className={cn("h-full", SEGMENT_TONE_CLASS[segment.tone])}
                  />
                ))}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {profile.breakdownSegments.map((segment) => (
                  <div
                    key={segment.label}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs sm:flex-col sm:items-start sm:gap-0.5"
                  >
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-2 rounded-full",
                          SEGMENT_DOT_CLASS[segment.tone],
                        )}
                      />
                      {segment.label}
                    </span>
                    <span className="font-semibold tabular-nums text-foreground">
                      {segment.amountBdt} ({segment.sharePercent}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
