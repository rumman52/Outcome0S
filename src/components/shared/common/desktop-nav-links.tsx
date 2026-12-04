"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useNavHash } from "@/hooks/use-nav-hash";
import { isNavItemActive } from "@/lib/nav.util";
import { cn } from "@/lib/utils";

import type { DesktopNavLinksProps } from "@/types/nav.type";

export function DesktopNavLinks({ items }: DesktopNavLinksProps) {
  const pathname = usePathname();
  const { hash, updateHashFromHref } = useNavHash();

  return (
    <nav
      aria-label="Primary"
      className="hidden items-center gap-4 lg:flex xl:gap-6"
    >
      {items.map((item) => {
        const isActive = isNavItemActive(pathname, hash, item.href);

        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            onClick={() => updateHashFromHref(item.href)}
            className={cn(
              "relative inline-flex h-11 items-center justify-center rounded-lg px-2 text-sm leading-5 font-semibold whitespace-nowrap transition-colors duration-200 after:pointer-events-none after:absolute after:inset-x-2 after:bottom-1.5 after:h-0.5 after:origin-left after:rounded-full after:bg-mint after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest",
              isActive
                ? "text-mint after:scale-x-100"
                : "text-light after:scale-x-0 hover:text-mint hover:after:scale-x-100 active:text-mint active:after:scale-x-100",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
