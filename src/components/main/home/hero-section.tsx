import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { HeroShowcase } from "@/components/main/home/hero-showcase";
import { buttonVariants } from "@/components/ui/button";
import { HERO_COPY } from "@/constants/home.constant";
import { cn } from "@/lib/utils";
import { HERO_SHOWCASE_MOCK } from "@/mocks/home.mock";
import type { HeroSectionProps } from "@/types/home.type";

export function HeroSection({
  copy = HERO_COPY,
  showcase = HERO_SHOWCASE_MOCK,
}: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-background pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-105 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,var(--mint-soft),transparent)] opacity-80"
      />

      <div className="container relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <h1
            id="hero-heading"
            className="font-heading text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[4rem] lg:leading-[1.06]"
          >
            <span className="block">{copy.headlinePrimary}</span>
            <span className="block text-emerald">{copy.headlineSecondary}</span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {copy.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href={copy.primaryAction.href}
              className={buttonVariants({
                variant: copy.primaryAction.variant,
                size: "lg",
              })}
            >
              {copy.primaryAction.label}
              <ArrowRight data-icon="inline-end" />
            </Link>
            <Link
              href={copy.secondaryAction.href}
              className={cn(
                buttonVariants({
                  variant: copy.secondaryAction.variant,
                  size: "lg",
                }),
                "bg-card",
              )}
            >
              {copy.secondaryAction.label}
            </Link>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-xs font-medium text-muted-foreground">
            {copy.trustHighlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="size-3.5 shrink-0 text-emerald"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <HeroShowcase showcase={showcase} />
      </div>
    </section>
  );
}
