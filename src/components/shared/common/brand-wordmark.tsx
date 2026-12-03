import Link from "next/link";

import { cn } from "@/lib/utils";

import type { BrandWordmarkProps } from "@/types/layout.type";

export function BrandWordmark({
  href = "/",
  className,
  onClick,
}: BrandWordmarkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex h-11 shrink-0 items-center rounded-lg px-2 font-heading text-[23px] leading-[29px] font-bold whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest",
        className,
      )}
    >
      <span className="tracking-[-1.28px] text-light">Outcome</span>
      <span className="tracking-[-1.25px] text-mint">OS</span>
    </Link>
  );
}
