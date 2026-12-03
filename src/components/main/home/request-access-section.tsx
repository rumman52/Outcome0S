import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { REQUEST_ACCESS_COPY } from "@/constants/landing.constant";
import { cn } from "@/lib/utils";

import type { RequestAccessSectionProps } from "@/types/landing.type";

export function RequestAccessSection({
  copy = REQUEST_ACCESS_COPY,
}: RequestAccessSectionProps) {
  return (
    <section
      id="access"
      aria-labelledby="request-access-heading"
      className="w-full bg-mint py-16 text-foreground lg:py-20"
    >
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-ink">
              {copy.eyebrow}
            </p>
            <h2
              id="request-access-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]"
            >
              {copy.title}
            </h2>
            <p className="text-base leading-relaxed text-ink">
              {copy.description}
            </p>
          </div>

          <Link
            href={copy.ctaHref}
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-mint",
            )}
          >
            <span>{copy.ctaLabel}</span>
            <ArrowRight data-icon="inline-end" />
          </Link>
        </div>
      </div>
    </section>
  );
}
