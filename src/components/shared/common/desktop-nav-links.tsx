import Link from "next/link";

import type { DesktopNavLinksProps } from "@/types/nav.type";

export function DesktopNavLinks({ items }: DesktopNavLinksProps) {
  return (
    <nav
      aria-label="Primary"
      className="hidden items-center gap-5 lg:flex xl:gap-7"
    >
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className="inline-flex h-11 items-center justify-center rounded-lg px-2 text-sm leading-5 font-semibold whitespace-nowrap text-light transition-colors hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

