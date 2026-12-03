import { ShieldCheck } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import type { BrandLogoProps } from "@/types/layout.type";

export function BrandLogo({
  href = "/",
  tone = "light",
  className,
  onClick,
}: BrandLogoProps) {
  const isDark = tone === "dark";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-2 rounded-lg px-2 font-heading text-xl font-bold tracking-tight whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        isDark
          ? "text-light focus-visible:ring-mint focus-visible:ring-offset-forest-deep"
          : "text-foreground focus-visible:ring-ring focus-visible:ring-offset-background",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-7 items-center justify-center rounded-lg text-mint",
          isDark ? "bg-forest-elevated" : "bg-primary",
        )}
      >
        <ShieldCheck className="size-4" />
      </span>
      <span>
        Outcome
        <span className={isDark ? "text-mint" : "text-emerald"}>OS</span>
      </span>
    </Link>
  );
}
