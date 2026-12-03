import Link from "next/link";

import { BrandLogo } from "@/components/shared/common/brand-logo";
import { DesktopNavLinks } from "@/components/shared/common/desktop-nav-links";
import { MobileNavLinks } from "@/components/shared/common/mobile-nav-links";
import { buttonVariants } from "@/components/ui/button";
import { NAV_AUTH_LINKS, NAV_ITEMS } from "@/constants/nav.constant";
import { cn } from "@/lib/utils";

import type { NavbarProps } from "@/types/nav.type";

export function Navbar({
  items = NAV_ITEMS,
  signInHref = NAV_AUTH_LINKS.signIn.href,
  requestAccessHref = NAV_AUTH_LINKS.requestAccess.href,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-pine bg-forest/95 backdrop-blur-md">
      <div className="container flex items-center justify-between gap-6 py-2.5">
        <BrandLogo tone="dark" className="-ml-2" />

        <DesktopNavLinks items={items} />

        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          <Link
            href={signInHref}
            className="inline-flex h-11 items-center justify-center rounded-lg px-2 text-sm leading-5 font-semibold whitespace-nowrap text-light transition-colors hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            {NAV_AUTH_LINKS.signIn.label}
          </Link>
          <Link
            href={requestAccessHref}
            className={cn(
              buttonVariants({ variant: "accent", size: "lg" }),
              "focus-visible:border-mint focus-visible:ring-mint/80",
            )}
          >
            {NAV_AUTH_LINKS.requestAccess.label}
          </Link>
        </div>

        <MobileNavLinks
          items={items}
          signInLabel={NAV_AUTH_LINKS.signIn.label}
          signInHref={signInHref}
          requestAccessLabel={NAV_AUTH_LINKS.requestAccess.label}
          requestAccessHref={requestAccessHref}
        />
      </div>
    </header>
  );
}
