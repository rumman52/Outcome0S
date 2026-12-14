import { TrendingUp } from "lucide-react";
import Image from "next/image";

import { HeroHeadline } from "@/components/main/home/hero-headline";
import { LinkButton } from "@/components/ui/button";
import { HERO_COPY } from "@/constants/home.constant";

import type { HeroSectionProps } from "@/types/home.type";

export function HeroSection({ copy = HERO_COPY }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4.5rem)] w-full flex-col justify-center overflow-hidden bg-forest py-14 lg:py-20"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--pine)_28%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--pine)_28%,transparent)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] opacity-60"
      />
      <div className="container relative z-10 flex flex-col items-center gap-10 lg:gap-12">
        <div className="flex max-w-5xl flex-col items-center gap-5 text-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-pine bg-forest-surface/90 px-3.5 py-1.5 text-xs font-medium text-light">
            <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-green/20 text-mint">
              <TrendingUp className="size-3" aria-hidden="true" />
            </span>
            <span>{copy.eyebrow}</span>
          </div>

          <HeroHeadline
            primary={copy.headlinePrimary}
            accentPrefix={copy.headlineAccentPrefix}
            phrases={copy.headlinePhrases}
          />

          <p className="max-w-2xl text-base leading-6 font-normal text-sage-border sm:text-[1.125rem] sm:leading-6.5">
            {copy.description}
          </p>

          <div className="flex w-full flex-col items-center justify-center gap-3 pt-1 sm:w-auto sm:flex-row">
            <LinkButton
              href={copy.primaryAction.href}
              variant={copy.primaryAction.variant}
              size="lg"
              className="w-full focus-visible:border-mint focus-visible:ring-mint/80 sm:w-auto"
            >
              {copy.primaryAction.label}
            </LinkButton>
            <LinkButton
              href={copy.secondaryAction.href}
              variant={copy.secondaryAction.variant}
              size="lg"
              className="w-full focus-visible:border-mint focus-visible:ring-mint/80 sm:w-auto"
            >
              {copy.secondaryAction.label}
            </LinkButton>
          </div>
        </div>

        <div className="w-full max-w-5xl">
          <Image
            src="/images/home/dashboard-mockup.png"
            alt="OutcomeOS Executive Overview dashboard showing BDT contribution profit, verified revenue, and order verification funnel"
            width={1447}
            height={1087}
            priority
            className="h-auto w-full rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
