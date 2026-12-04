import { TrendingUp } from "lucide-react";
import Link from "next/link";

import { EvidenceLedger } from "@/components/main/home/evidence-ledger";
import { buttonVariants } from "@/components/ui/button";
import { HERO_COPY } from "@/constants/home.constant";
import { cn } from "@/lib/utils";
import { SAMPLE_EVIDENCE_RECORD } from "@/mocks/home.mock";

import type { HeroSectionProps } from "@/types/home.type";

export function HeroSection({
  copy = HERO_COPY,
  record = SAMPLE_EVIDENCE_RECORD,
}: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-center overflow-hidden bg-forest py-12 md:py-16 lg:py-[4.5rem]"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--pine)_28%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--pine)_28%,transparent)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] opacity-60"
      />
      <div className="container relative z-10 flex flex-col items-center gap-10 lg:gap-12">
        <div className="flex max-w-3xl flex-col items-center gap-5 text-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-pine bg-forest-surface/90 px-3.5 py-1.5 text-xs font-medium text-light">
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-green/20 text-mint">
              <TrendingUp className="size-3" aria-hidden="true" />
            </span>
            <span>{copy.eyebrow}</span>
          </div>

          <h1
            id="hero-heading"
            className="font-heading text-5xl leading-[1.06] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.05]"
          >
            <span className="block text-light">{copy.headlinePrimary}</span>
            <span className="block text-mint">{copy.headlineAccent}</span>
          </h1>

          <p className="max-w-2xl text-base leading-6 font-normal text-sage-border sm:text-[1.125rem] sm:leading-[1.625rem]">
            {copy.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href={copy.primaryAction.href}
              className={cn(
                buttonVariants({
                  variant: copy.primaryAction.variant,
                  size: "lg",
                }),
                "focus-visible:border-mint focus-visible:ring-mint/80",
              )}
            >
              {copy.primaryAction.label}
            </Link>
            <Link
              href={copy.secondaryAction.href}
              className={cn(
                buttonVariants({
                  variant: copy.secondaryAction.variant,
                  size: "lg",
                }),
                "focus-visible:border-mint focus-visible:ring-mint/80",
              )}
            >
              {copy.secondaryAction.label}
            </Link>
          </div>
        </div>

        <div className="w-full max-w-4xl">
          <EvidenceLedger record={record} />
        </div>
      </div>
    </section>
  );
}
