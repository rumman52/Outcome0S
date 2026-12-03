import Link from "next/link";

import { HeroEvidenceLedger } from "@/components/shared/marketing/hero-evidence-ledger";
import { buttonVariants } from "@/components/ui/button";
import { MARKETING_HERO_COPY } from "@/constants/marketing.constant";
import { cn } from "@/lib/utils";
import { HERO_EVIDENCE_RECORD_MOCK } from "@/mocks/marketing-hero.mock";

import type { MarketingHeroProps } from "@/types/marketing.type";

export function MarketingHero({
  valueProposition = MARKETING_HERO_COPY,
  evidenceRecord = HERO_EVIDENCE_RECORD_MOCK,
}: MarketingHeroProps) {
  return (
    <section aria-labelledby="hero-heading" className="w-full bg-forest">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 md:px-12 md:py-16 xl:px-24 xl:py-[72px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[43px]">
          <div className="flex flex-col items-start gap-[21px]">
            <p className="text-[11px] leading-4 font-bold tracking-[1.55px] uppercase text-mint">
              {valueProposition.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="font-heading text-5xl leading-[1.08] font-semibold tracking-[-0.048em] sm:text-6xl lg:text-[64px] lg:leading-[72px] lg:tracking-[-3.2px] xl:text-[85px] xl:leading-[95px] xl:tracking-[-4.42px]"
            >
              <span className="block text-light">
                {valueProposition.headlinePrimary}
              </span>
              <span className="block text-mint">
                {valueProposition.headlineAccent}
              </span>
            </h1>

            <p className="max-w-[540px] text-base leading-6 font-normal text-sage-border sm:text-lg sm:leading-[26px]">
              {valueProposition.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={valueProposition.primaryAction.href}
                className={cn(
                  buttonVariants({
                    variant: valueProposition.primaryAction.variant,
                    size: "lg",
                  }),
                  "focus-visible:border-mint focus-visible:ring-mint/80",
                )}
              >
                {valueProposition.primaryAction.label}
              </Link>
              <Link
                href={valueProposition.secondaryAction.href}
                className={cn(
                  buttonVariants({
                    variant: valueProposition.secondaryAction.variant,
                    size: "lg",
                  }),
                  "focus-visible:border-mint focus-visible:ring-mint/80",
                )}
              >
                {valueProposition.secondaryAction.label}
              </Link>
            </div>
          </div>

          <HeroEvidenceLedger record={evidenceRecord} />
        </div>
      </div>
    </section>
  );
}
