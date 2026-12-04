import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PROBLEM_SECTION_COPY } from "@/constants/landing.constant";
import { PROBLEM_COMPARISON_MOCK } from "@/mocks/home.mock";

import type { ProblemSectionProps } from "@/types/landing.type";

export function ProblemSection({
  copy = PROBLEM_SECTION_COPY,
  comparison = PROBLEM_COMPARISON_MOCK,
}: ProblemSectionProps) {
  return (
    <section
      id="platform"
      aria-labelledby="problem-heading"
      className="w-full bg-background py-16 lg:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col items-start gap-3">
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

          <aside
            aria-label="Illustrative Bangladesh commerce reconciliation"
            className="flex flex-col gap-3 rounded-[0.875rem] border border-pine bg-forest-surface p-6 text-light"
          >
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-mint">
              {comparison.eyebrow}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-sage-border">
                  {comparison.kpiLabel}
                </span>
                <span className="font-heading text-3xl font-semibold tracking-[-0.04em] tabular-nums text-light sm:text-[2.8125rem] sm:leading-[3.125rem]">
                  {comparison.kpiValueBdt}
                </span>
              </div>

              <Badge variant="elevated">
                <Image
                  src="/images/home/status-dot-mint.svg"
                  alt=""
                  width={6}
                  height={6}
                  loading="eager"
                  className="shrink-0"
                />
                {comparison.statusLabel}
              </Badge>
            </div>

            <Separator className="bg-pine" />

            <dl className="flex flex-col gap-2.5">
              {comparison.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 text-[0.8125rem]"
                >
                  <dt className="text-sage-border">{row.label}</dt>
                  <dd className="text-[0.9375rem] font-semibold tabular-nums text-light">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="pt-1 text-xs font-medium text-sage-border">
              {comparison.footnote}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
