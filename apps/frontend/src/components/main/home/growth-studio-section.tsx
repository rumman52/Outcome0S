import { ArrowRight } from "lucide-react";

import { DashboardPreviewFrame } from "@/components/shared/common/dashboard-preview-frame";
import { LinkButton } from "@/components/ui/button";
import { GROWTH_STUDIO_COPY } from "@/constants/landing.constant";

import type { GrowthStudioSectionProps } from "@/types/landing.type";

export function GrowthStudioSection({
  copy = GROWTH_STUDIO_COPY,
}: GrowthStudioSectionProps) {
  return (
    <section
      id="growth"
      aria-labelledby="growth-studio-heading"
      className="w-full bg-forest py-16 text-light lg:py-20"
    >
      <div className="container flex flex-col gap-10 lg:gap-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col items-start gap-3">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-mint">
              {copy.eyebrow}
            </p>
            <h2
              id="growth-studio-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-light sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]"
            >
              {copy.title}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-sage-border sm:text-[1.0625rem]">
              {copy.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5">
            <ol className="flex w-full flex-col gap-2.5">
              {copy.steps.map((step) => (
                <li
                  key={step.id}
                  className="flex w-full flex-col gap-0.5 rounded-lg border border-pine bg-forest-surface px-3.5 py-3"
                >
                  <h3 className="text-base font-semibold text-mint">
                    {step.title}
                  </h3>
                  <p className="text-[0.8125rem] leading-5 text-sage-border">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            <LinkButton
              href={copy.ctaHref}
              variant="outline-dark"
              size="lg"
              className="mt-1 focus-visible:border-mint focus-visible:ring-mint/80"
            >
              <span>{copy.ctaLabel}</span>
              <ArrowRight data-icon="inline-end" />
            </LinkButton>
          </div>
        </div>

        <DashboardPreviewFrame
          src="/images/previews/growth-studio.png"
          alt="OutcomeOS Growth Studio workspace with market research, strategy builder, creative studio, and growth experiments"
          tone="dark"
          className="mx-auto w-full max-w-5xl"
        />
      </div>
    </section>
  );
}
