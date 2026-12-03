import Link from "next/link";

import type { DesktopNavLinksProps } from "@/types/nav.type";

export function DesktopNavLinks({ items }: DesktopNavLinksProps) {
  return (
    <nav
      aria-label="Primary"
      className="hidden items-center gap-1 lg:flex"
    >
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className="inline-flex h-9 items-center justify-center rounded-lg px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
