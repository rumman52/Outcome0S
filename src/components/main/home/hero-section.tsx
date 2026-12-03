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
    <section aria-labelledby="hero-heading" className="w-full bg-forest">
      <div className="app-container py-12 md:py-16 xl:py-[72px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[43px]">
          <div className="flex flex-col items-start gap-[21px]">
            <p className="text-[11px] leading-4 font-bold tracking-[1.55px] uppercase text-mint">
              {copy.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="font-heading text-5xl leading-[1.08] font-semibold tracking-[-0.048em] sm:text-6xl lg:text-[64px] lg:leading-[72px] lg:tracking-[-3.2px] xl:text-[85px] xl:leading-[95px] xl:tracking-[-4.42px]"
            >
              <span className="block text-light">{copy.headlinePrimary}</span>
              <span className="block text-mint">{copy.headlineAccent}</span>
            </h1>

            <p className="max-w-[540px] text-base leading-6 font-normal text-sage-border sm:text-lg sm:leading-[26px]">
              {copy.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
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

          <EvidenceLedger record={record} />
        </div>
      </div>
    </section>
  );
}
