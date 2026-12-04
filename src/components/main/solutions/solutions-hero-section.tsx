import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { SOLUTIONS_HERO_COPY } from "@/constants/solutions.constant";
import { cn } from "@/lib/utils";

import type { SolutionsHeroSectionProps } from "@/types/solutions.type";

export function SolutionsHeroSection({
  copy = SOLUTIONS_HERO_COPY,
}: SolutionsHeroSectionProps) {
  return (
    <section
      aria-labelledby="solutions-hero-heading"
      className="w-full bg-forest py-16 text-light lg:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start gap-5 lg:col-span-6">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-mint">
              {copy.eyebrow}
            </p>

            <h1
              id="solutions-hero-heading"
              className="font-heading text-4xl leading-[1.06] font-semibold tracking-[-0.045em] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]"
            >
              <span className="block text-light">{copy.headlinePrimary}</span>
              <span className="block text-mint">{copy.headlineAccent}</span>
            </h1>

            <p className="max-w-xl text-base leading-6 text-sage-border sm:text-[1.0625rem] sm:leading-[1.625rem]">
              {copy.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={copy.primaryCta.href}
                className={cn(
                  buttonVariants({ variant: "accent", size: "lg" }),
                  "focus-visible:border-mint focus-visible:ring-mint/80",
                )}
              >
                {copy.primaryCta.label}
              </Link>
              <Link
                href={copy.secondaryCta.href}
                className={cn(
                  buttonVariants({ variant: "outline-dark", size: "lg" }),
                  "focus-visible:border-mint focus-visible:ring-mint/80",
                )}
              >
                {copy.secondaryCta.label}
              </Link>
            </div>

            <nav
              aria-label="Business models on this page"
              className="flex flex-wrap items-center gap-2 pt-2"
            >
              {copy.anchors.map((anchor) => (
                <Link
                  key={anchor.id}
                  href={anchor.href}
                  className="inline-flex h-8 items-center rounded-md border border-pine bg-forest-surface px-3 text-xs font-semibold text-light transition-colors hover:border-mint hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                >
                  {anchor.label}
                </Link>
              ))}
            </nav>
          </div>

          <aside
            aria-labelledby="outcome-standard-matrix-heading"
            className="flex flex-col gap-3 rounded-[0.875rem] border border-pine bg-forest-surface p-5 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pine pb-3">
              <h2
                id="outcome-standard-matrix-heading"
                className="text-sm font-semibold text-mint"
              >
                {copy.matrixTitle}
              </h2>
              <span className="text-[0.625rem] font-bold tracking-[0.08em] uppercase text-sage-border">
                {copy.matrixSubtitle}
              </span>
            </div>

            <div className="divide-y divide-pine">
              {copy.matrixRows.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-1 gap-1 py-3 first:pt-1 last:pb-1 sm:grid-cols-12 sm:items-center sm:gap-3"
                >
                  <div className="sm:col-span-4">
                    <p className="text-sm font-semibold text-light">
                      {row.businessType}
                    </p>
                    <p className="text-xs text-mint">{row.qualifyingEvent}</p>
                  </div>
                  <p className="text-xs leading-5 text-sage-border sm:col-span-5">
                    {row.requiredEvidence}
                  </p>
                  <p className="font-mono text-[0.6875rem] text-sage-border sm:col-span-3 sm:text-right">
                    {row.settlementWindow}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

