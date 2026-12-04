import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { HOW_IT_WORKS_HERO_COPY } from "@/constants/how-it-works.constant";
import { cn } from "@/lib/utils";

export function HowItWorksHero() {
  const copy = HOW_IT_WORKS_HERO_COPY;

  return (
    <section
      aria-labelledby="how-it-works-hero-heading"
      className="w-full bg-forest py-16 text-light lg:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-widest uppercase text-mint">
              {copy.eyebrow}
            </p>

            <h1
              id="how-it-works-hero-heading"
              className="font-heading text-4xl leading-[1.06] font-semibold tracking-[-0.045em] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]"
            >
              <span className="block text-light">{copy.headlinePrimary}</span>
              <span className="block text-mint">{copy.headlineAccent}</span>
            </h1>

            <p className="max-w-xl text-base leading-6 text-sage-border sm:text-[1.0625rem] sm:leading-6.5">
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
              aria-label="Walkthrough stages"
              className="flex flex-wrap items-center gap-2 pt-2"
            >
              {copy.anchors.map((anchor) => (
                <Link
                  key={anchor.id}
                  href={anchor.href}
                  className="inline-flex h-8 items-center rounded-md border border-pine bg-forest-surface px-2.5 text-xs font-semibold text-light transition-colors hover:border-mint hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                >
                  {anchor.label}
                </Link>
              ))}
            </nav>
          </div>

          <aside
            aria-labelledby="pipeline-summary-heading"
            className="flex flex-col gap-3 rounded-[0.875rem] border border-pine bg-forest-surface p-5 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pine pb-3">
              <h2
                id="pipeline-summary-heading"
                className="text-sm font-semibold text-mint"
              >
                {copy.summaryTitle}
              </h2>
              <span className="text-[0.625rem] font-bold tracking-[0.08em] uppercase text-sage-border">
                {copy.summaryBadge}
              </span>
            </div>

            <ol className="divide-y divide-pine">
              {copy.phases.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-1 py-3.5 first:pt-1 last:pb-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-light">
                      {item.phase}
                    </span>
                    <span className="font-mono text-xs font-semibold text-mint tabular-nums">
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-[0.6875rem] font-bold tracking-[0.06em] uppercase text-sage-border">
                    {item.stages}
                  </p>
                  <p className="text-xs leading-5 text-sage-border">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
