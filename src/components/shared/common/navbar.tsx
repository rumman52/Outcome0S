import Link from "next/link";

import { BrandLogo } from "@/components/shared/common/brand-logo";
import { DesktopNavLinks } from "@/components/shared/common/desktop-nav-links";
import { MobileNavLinks } from "@/components/shared/common/mobile-nav-links";
import { buttonVariants } from "@/components/ui/button";
import { NAV_AUTH_LINKS, NAV_ITEMS } from "@/constants/nav.constant";
import type { NavbarProps } from "@/types/nav.type";

export function Navbar({
  items = NAV_ITEMS,
  signInHref = NAV_AUTH_LINKS.signIn.href,
  requestAccessHref = NAV_AUTH_LINKS.requestAccess.href,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-6">
        <BrandLogo className="-ml-2" />

        <DesktopNavLinks items={items} />

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href={signInHref}
            className={buttonVariants({ variant: "outline", size: "default" })}
          >
            {NAV_AUTH_LINKS.signIn.label}
          </Link>
          <Link
            href={requestAccessHref}
            className={buttonVariants({ variant: "default", size: "default" })}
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
