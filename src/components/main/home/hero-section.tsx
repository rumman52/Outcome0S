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
      className="flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-center bg-forest py-12 md:py-16 lg:py-[4.5rem]"
    >
      <div className="container flex flex-col items-center gap-10 lg:gap-12">
        <div className="flex max-w-3xl flex-col items-center gap-5 text-center">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-mint">
            {copy.eyebrow}
          </p>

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
