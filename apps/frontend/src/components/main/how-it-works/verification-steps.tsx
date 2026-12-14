import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STAGE_COPY } from "@/constants/how-it-works.constant";
import {
  EVIDENCE_TIMELINE_MOCK,
  VERIFICATION_RECORDS_MOCK,
} from "@/mocks/how-it-works.mock";

export function VerificationSteps() {
  const { stage3, stage4 } = STAGE_COPY;

  return (
    <section
      aria-labelledby="stage-3-heading"
      className="w-full border-y border-border bg-card py-16 lg:py-20"
    >
      <div className="container flex flex-col gap-16">
        <div id="stage-3" className="flex flex-col gap-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-2">
              <p className="text-[0.6875rem] leading-4 font-bold tracking-widest uppercase text-emerald">
                {stage3.eyebrow}
              </p>
              <h2
                id="stage-3-heading"
                className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:leading-[1.12]"
              >
                {stage3.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              {stage3.description}
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {EVIDENCE_TIMELINE_MOCK.map((item, index) => (
              <li
                key={item.id}
                className="relative flex flex-col justify-between gap-4 rounded-[0.875rem] border border-border bg-background p-5"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.6875rem] font-bold tracking-[0.08em] uppercase text-emerald">
                      {item.step}
                    </span>
                    <span className="font-mono text-[0.6875rem] text-muted-foreground tabular-nums">
                      {item.timestamp}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {item.source}
                  </h3>
                  <p className="text-sm leading-5 text-muted-foreground">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-3">
                  <span className="font-mono text-[0.6875rem] font-medium text-foreground">
                    {item.reference}
                  </span>
                  {index < EVIDENCE_TIMELINE_MOCK.length - 1 && (
                    <ArrowRight
                      className="hidden size-4 text-emerald lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          id="stage-4"
          className="grid grid-cols-1 items-start gap-10 border-t border-border pt-14 lg:grid-cols-12 lg:gap-10"
        >
          <div className="flex flex-col gap-4 lg:col-span-5">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
              {stage4.eyebrow}
            </p>
            <h2
              id="stage-4-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            >
              {stage4.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {stage4.description}
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <Card className="gap-3 border-border bg-background shadow-none">
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <CardTitle className="text-base font-semibold text-foreground">
                  Verification & Conflict Queue
                </CardTitle>
                <span className="font-mono text-[0.6875rem] font-semibold text-muted-foreground">
                  3 sample records
                </span>
              </CardHeader>
              <CardContent className="divide-y divide-border">
                {VERIFICATION_RECORDS_MOCK.map((record) => (
                  <div
                    key={record.id}
                    className="flex flex-col gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-foreground">
                          {record.orderCode}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {record.channel}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {record.evidenceNote}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 sm:justify-end">
                      <span className="font-mono text-xs font-semibold tabular-nums text-foreground">
                        {record.amount}
                      </span>
                      <Badge variant={record.status}>
                        {record.statusLabel}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
