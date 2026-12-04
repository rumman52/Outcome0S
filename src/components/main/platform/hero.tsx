import { DashboardPreviewFrame } from "@/components/shared/common/dashboard-preview-frame";
import { LinkButton } from "@/components/ui/button";
import { PLATFORM_HERO_COPY } from "@/constants/platform.constant";

import type { PlatformHeroProps } from "@/types/platform.type";

export function PlatformHero({ copy = PLATFORM_HERO_COPY }: PlatformHeroProps) {
  return (
    <section
      id="platform"
      aria-labelledby="platform-hero-heading"
      className="w-full bg-forest py-16 lg:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-widest uppercase text-mint">
              {copy.eyebrow}
            </p>

            <h1
              id="platform-hero-heading"
              className="font-heading text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-light sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]"
            >
              {copy.headline}
            </h1>

            <p className="text-base leading-6 font-normal text-sage-border sm:text-[1.0625rem]">
              {copy.description}
            </p>

            <LinkButton
              href={copy.ctaHref}
              variant="accent"
              size="lg"
              className="focus-visible:border-mint focus-visible:ring-mint/80"
            >
              {copy.ctaLabel}
            </LinkButton>
          </div>

          <div className="lg:col-span-7">
            <DashboardPreviewFrame
              src="/images/previews/outcomes-ledger.png"
              alt="OutcomeOS Verification Ledger showing verified cash-collected value and order evidence records"
              tone="dark"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
