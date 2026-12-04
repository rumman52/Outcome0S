import Link from "next/link";

import { PlatformEvidencePreview } from "@/components/main/platform/platform-evidence-preview";
import { buttonVariants } from "@/components/ui/button";
import { PLATFORM_HERO_COPY } from "@/constants/platform.constant";
import { cn } from "@/lib/utils";
import { PLATFORM_EVIDENCE_PREVIEW_MOCK } from "@/mocks/platform.mock";

import type { PlatformHeroSectionProps } from "@/types/platform.type";

export function PlatformHeroSection({
  copy = PLATFORM_HERO_COPY,
  record = PLATFORM_EVIDENCE_PREVIEW_MOCK,
}: PlatformHeroSectionProps) {
  return (
    <section
      id="platform"
      aria-labelledby="platform-hero-heading"
      className="w-full bg-forest py-16 lg:py-21"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-6">
          <div className="flex flex-col items-start gap-4.25">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-widest uppercase text-mint">
              {copy.eyebrow}
            </p>

            <h1
              id="platform-hero-heading"
              className="font-heading text-4xl leading-[1.08] font-semibold tracking-[-0.052em] text-light sm:text-5xl lg:text-[4.3125rem] lg:leading-[1.116]"
            >
              {copy.headline}
            </h1>

            <p className="text-base leading-6 font-normal text-sage-border sm:text-[1.0625rem]">
              {copy.description}
            </p>

            <Link
              href={copy.ctaHref}
              className={cn(
                buttonVariants({ variant: "accent", size: "lg" }),
                "focus-visible:border-mint focus-visible:ring-mint/80",
              )}
            >
              {copy.ctaLabel}
            </Link>
          </div>

          <PlatformEvidencePreview record={record} />
        </div>
      </div>
    </section>
  );
}

