import { CheckCircle2, ShieldCheck } from "lucide-react";

import { DataSourceTabs } from "@/components/main/how-it-works/data-source-tabs";
import { DashboardPreviewFrame } from "@/components/shared/common/dashboard-preview-frame";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STAGE_COPY } from "@/constants/how-it-works.constant";
import { RULE_CRITERIA_MOCK } from "@/mocks/how-it-works.mock";

export function SetupSteps() {
  const { stage1, stage2 } = STAGE_COPY;

  return (
    <section
      aria-labelledby="stage-1-heading"
      className="w-full bg-background py-16 lg:py-20"
    >
      <div className="container flex flex-col gap-16">
        <div
          id="stage-1"
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10"
        >
          <div className="flex flex-col gap-4 lg:col-span-5">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
              {stage1.eyebrow}
            </p>
            <h2
              id="stage-1-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:leading-[1.12]"
            >
              {stage1.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {stage1.description}
            </p>
            <ul className="flex flex-col gap-2.5 pt-1">
              {stage1.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-emerald"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <DataSourceTabs />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[0.6875rem] font-bold tracking-[0.08em] uppercase text-emerald">
              Guided 7-Step Workspace Onboarding
            </p>
            <span className="text-xs text-muted-foreground">
              Workspace setup · BDT currency · Data sources · Demo or clean mode
            </span>
          </div>
          <DashboardPreviewFrame
            src="/images/previews/onboarding-setup.png"
            alt="OutcomeOS 7-step guided onboarding wizard with live BDT profit workspace preview"
          />
        </div>

        <div
          id="stage-2"
          className="grid grid-cols-1 items-start gap-10 border-t border-border pt-14 lg:grid-cols-12 lg:gap-10"
        >
          <div className="order-2 lg:order-1 lg:col-span-7">
            <Card className="gap-4 border-border shadow-none">
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-mint-soft text-emerald">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <CardTitle className="text-base font-semibold text-foreground">
                      Outcome Contract · COD Apparel
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">
                      Active verification policy · Rule v2.4
                    </p>
                  </div>
                </div>
                <Badge variant="verified">Versioned</Badge>
              </CardHeader>

              <CardContent className="divide-y divide-border">
                {RULE_CRITERIA_MOCK.map((rule) => (
                  <div
                    key={rule.id}
                    className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                      {rule.label}
                    </span>
                    <Badge
                      variant={rule.tone}
                      className="h-auto min-h-6.5 max-w-full whitespace-normal text-left text-xs"
                    >
                      {rule.value}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="order-1 flex flex-col gap-4 lg:order-2 lg:col-span-5">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
              {stage2.eyebrow}
            </p>
            <h2
              id="stage-2-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:leading-[1.12]"
            >
              {stage2.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {stage2.description}
            </p>
            <ul className="flex flex-col gap-2.5 pt-1">
              {stage2.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-emerald"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
