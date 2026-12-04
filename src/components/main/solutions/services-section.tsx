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
import { SERVICES_SECTION_COPY } from "@/constants/solutions.constant";

import type { ServicesSectionProps } from "@/types/solutions.type";

export function ServicesSection({
  copy = SERVICES_SECTION_COPY,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-forest py-16 text-light lg:py-20"
    >
      <div className="container flex flex-col gap-10">
        <div className="flex max-w-2xl flex-col gap-2.5">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-mint">
            {copy.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="font-heading text-3xl font-semibold tracking-[-0.03em] text-light sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-sage-border">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {copy.pairs.map((pair) => (
              <div
                key={pair.id}
                className="flex flex-col gap-2 rounded-[0.875rem] border border-pine bg-forest-surface p-4"
              >
                <p className="text-xs leading-5 text-sage-border">
                  <span className="font-bold uppercase text-mint">
                    Challenge:{" "}
                  </span>
                  {pair.challenge}
                </p>
                <Separator className="bg-pine" />
                <p className="text-xs leading-5 font-medium text-light">
                  <span className="font-bold uppercase text-lime">
                    Solution:{" "}
                  </span>
                  {pair.solution}
                </p>
              </div>
            ))}
          </div>

          <aside
            aria-label={copy.statusTitle}
            className="rounded-[1.1875rem] border border-pine bg-forest-surface p-3.5 sm:p-5 lg:col-span-7"
          >
            <Card className="gap-2.5 border-0 shadow-none">
              <CardHeader className="gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[0.6875rem]">
                  <span className="font-bold tracking-[0.1em] uppercase text-emerald">
                    {copy.recordCode}
                  </span>
                  <span className="font-medium text-muted-foreground">
                    {copy.recordTag}
                  </span>
                </div>
                <Separator />
                <div className="flex flex-col gap-0.5">
                  <CardTitle className="text-2xl">{copy.statusTitle}</CardTitle>
                  <CardDescription>{copy.subtitle}</CardDescription>
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-3">
                <ol className="flex flex-col divide-y divide-border">
                  {copy.steps.map((step) => (
                    <EvidenceStepRow key={step.sequence} step={step} />
                  ))}
                </ol>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted px-3 py-2">
                  <Badge variant="verified">{copy.verifiedLabel}</Badge>
                  <span className="font-mono text-[0.6875rem] font-medium text-muted-foreground">
                    {copy.ruleVersion}
                  </span>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </section>
  );
}
