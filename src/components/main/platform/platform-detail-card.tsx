import Link from "next/link";

import type { PlatformDetailCardProps } from "@/types/platform.type";

export function PlatformDetailCard({ item }: PlatformDetailCardProps) {
  return (
    <article className="flex flex-col items-start gap-2.5 rounded-[0.875rem] border border-border bg-card p-[1.4375rem]">
      <h3 className="font-heading text-[1.375rem] leading-7 font-semibold text-foreground">
        {item.title}
      </h3>
      <p className="text-sm leading-5 font-normal text-muted-foreground">
        {item.description}
      </p>
      <Link
        href={item.ctaHref}
        className="inline-flex h-11 items-center justify-center rounded-lg text-sm leading-5 font-semibold text-foreground transition-colors hover:text-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {item.ctaLabel}
      </Link>
    </article>
  );
}

