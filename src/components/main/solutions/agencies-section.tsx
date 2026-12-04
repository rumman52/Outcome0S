import { DashboardPreviewFrame } from "@/components/shared/common/dashboard-preview-frame";
import { Separator } from "@/components/ui/separator";
import { AGENCIES_SECTION_COPY } from "@/constants/solutions.constant";

import type { AgenciesSectionProps } from "@/types/solutions.type";

export function AgenciesSection({
  copy = AGENCIES_SECTION_COPY,
}: AgenciesSectionProps) {
  return (
    <section
      id="agencies"
      aria-labelledby="agencies-heading"
      className="w-full bg-secondary py-16 lg:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <DashboardPreviewFrame
              src="/images/previews/campaigns-roas.png"
              alt="OutcomeOS Campaigns dashboard comparing platform-reported ROAS vs. verified cash-collected ROAS"
            />
          </div>

          <div className="order-1 flex flex-col gap-5 lg:order-2 lg:col-span-5">
            <div className="flex flex-col gap-2.5">
              <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
                {copy.eyebrow}
              </p>
              <h2
                id="agencies-heading"
                className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              >
                {copy.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {copy.description}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {copy.pairs.map((pair) => (
                <div
                  key={pair.id}
                  className="flex flex-col gap-2 rounded-[0.875rem] border border-border bg-background p-4"
                >
                  <p className="text-xs font-semibold text-muted-foreground">
                    <span className="font-bold uppercase text-destructive">
                      Challenge:{" "}
                    </span>
                    {pair.challenge}
                  </p>
                  <Separator />
                  <p className="text-xs leading-5 font-medium text-foreground">
                    <span className="font-bold uppercase text-emerald">
                      Solution:{" "}
                    </span>
                    {pair.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
