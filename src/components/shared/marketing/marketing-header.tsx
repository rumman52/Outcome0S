import Link from "next/link";

import { BrandWordmark } from "@/components/shared/common/brand-wordmark";
import { MarketingMobileNav } from "@/components/shared/marketing/marketing-mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import {
  MARKETING_AUTH_LINKS,
  MARKETING_NAV_ITEMS,
} from "@/constants/marketing.constant";
import { cn } from "@/lib/utils";

import type { MarketingHeaderProps } from "@/types/marketing.type";

export function MarketingHeader({
  navItems = MARKETING_NAV_ITEMS,
  signInHref = MARKETING_AUTH_LINKS.signIn.href,
  requestAccessHref = MARKETING_AUTH_LINKS.requestAccess.href,
}: MarketingHeaderProps) {
  return (
    <header className="w-full border-b border-pine bg-forest">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-4 py-3 sm:px-6 md:px-12 xl:px-24">
        <BrandWordmark className="-ml-2" />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="inline-flex h-11 items-center justify-center rounded-lg px-2 text-sm leading-5 font-semibold whitespace-nowrap text-light transition-colors hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          <Link
            href={signInHref}
            className="inline-flex h-11 items-center justify-center rounded-lg px-2 text-sm leading-5 font-semibold whitespace-nowrap text-light transition-colors hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            {MARKETING_AUTH_LINKS.signIn.label}
          </Link>
          <Link
            href={requestAccessHref}
            className={cn(
              buttonVariants({ variant: "accent", size: "lg" }),
              "focus-visible:border-mint focus-visible:ring-mint/80",
            )}
          >
            {MARKETING_AUTH_LINKS.requestAccess.label}
          </Link>
        </div>

        <MarketingMobileNav
          navItems={navItems}
          signInLabel={MARKETING_AUTH_LINKS.signIn.label}
          signInHref={signInHref}
          requestAccessLabel={MARKETING_AUTH_LINKS.requestAccess.label}
          requestAccessHref={requestAccessHref}
        />
      </div>
    </header>
  );
}
