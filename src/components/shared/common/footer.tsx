import Link from "next/link";

import { BrandLogo } from "@/components/shared/common/brand-logo";
import { Separator } from "@/components/ui/separator";
import {
  FOOTER_COLUMNS,
  FOOTER_COPYRIGHT,
  FOOTER_TAGLINE,
} from "@/constants/nav.constant";

import type { FooterProps } from "@/types/nav.type";

export function Footer({
  tagline = FOOTER_TAGLINE,
  columns = FOOTER_COLUMNS,
  copyright = FOOTER_COPYRIGHT,
}: FooterProps) {
  return (
    <footer className="w-full border-t border-pine bg-forest-deep text-light">
      <div className="container py-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-start gap-2">
            <BrandLogo tone="dark" className="-ml-2" />
            <p className="max-w-xs text-sm leading-5 text-sage-border">
              {tagline}
            </p>
          </div>

          {columns.map((column) => (
            <nav
              key={column.id}
              aria-label={column.heading}
              className="flex flex-col gap-1"
            >
              <h2 className="mb-1 text-xs font-semibold tracking-wide text-mint">
                {column.heading}
              </h2>
              <ul className="flex flex-col gap-0.5">
                {column.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex h-10 items-center rounded-lg px-2 -ml-2 text-sm font-semibold text-light transition-colors hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest-deep"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <Separator className="my-6 bg-pine" />

        <p className="text-xs font-medium text-sage-border">{copyright}</p>
      </div>
    </footer>
  );
}
