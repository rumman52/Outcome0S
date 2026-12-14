import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { DashboardPreviewFrame } from "@/components/shared/common/dashboard-preview-frame";
import { PROBLEM_SECTION_COPY } from "@/constants/landing.constant";

import type { ProblemSectionProps } from "@/types/landing.type";

export function ProblemSection({
  copy = PROBLEM_SECTION_COPY,
}: ProblemSectionProps) {
  return (
    <section
      id="platform"
      aria-labelledby="problem-heading"
      className="w-full bg-background py-16 lg:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-3 lg:col-span-5">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
              {copy.eyebrow}
            </p>
            <h2
              id="problem-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]"
            >
              {copy.title}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              {copy.description}
            </p>
            <Link
              href={copy.linkHref}
              className="mt-2 inline-flex h-11 items-center gap-2 rounded-lg text-sm font-semibold text-foreground transition-colors hover:text-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span>{copy.linkLabel}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <DashboardPreviewFrame
              src="/images/previews/profit-analytics.png"
              alt="OutcomeOS Profit Analytics dashboard showing BDT revenue, courier deductions, and contribution profit"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
