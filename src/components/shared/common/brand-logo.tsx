import Image from "next/image";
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
        "inline-flex h-12 shrink-0 items-center rounded-lg px-2 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        isDark
          ? "focus-visible:ring-mint focus-visible:ring-offset-forest-deep"
          : "bg-forest focus-visible:ring-ring focus-visible:ring-offset-background",
        className,
      )}
    >
      <Image
        src="/logo/logo.png"
        alt="OutcomeOS"
        width={192}
        height={64}
        priority
        className="h-11 w-auto object-contain"
      />
    </Link>
  );
}
