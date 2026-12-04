import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { PRICING_HERO_COPY } from "@/constants/pricing.constant";

export function PricingHero() {
  const copy = PRICING_HERO_COPY;

  return (
    <section
      aria-labelledby="pricing-hero-heading"
      className="w-full bg-forest pt-16 pb-10 text-light lg:pt-20 lg:pb-12"
    >
      <div className="container flex flex-col items-start gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-widest uppercase text-mint">
            {copy.eyebrow}
          </p>
          <Badge variant="elevated">BDT Prototype Preview</Badge>
        </div>

        <h1
          id="pricing-hero-heading"
          className="max-w-4xl font-heading text-4xl leading-[1.06] font-semibold tracking-[-0.045em] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]"
        >
          <span className="block text-light">{copy.headlinePrimary}</span>
          <span className="block text-mint">{copy.headlineAccent}</span>
        </h1>

        <p className="max-w-2xl text-base leading-6 text-sage-border sm:text-[1.0625rem] sm:leading-6.5">
          {copy.description}
        </p>

        <p
          role="note"
          className="rounded-lg border border-pine bg-forest-surface px-3.5 py-2.5 text-xs leading-5 text-sage-border"
        >
          {copy.prototypeNotice}
        </p>

        <nav
          aria-label="Pricing page sections"
          className="flex flex-wrap items-center gap-2 pt-1"
        >
          {copy.anchors.map((anchor) => (
            <Link
              key={anchor.id}
              href={anchor.href}
              className="inline-flex min-h-10 items-center rounded-md border border-pine bg-forest-surface px-2.5 text-xs font-semibold text-light transition-colors hover:border-mint hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest sm:min-h-8"
            >
              {anchor.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
