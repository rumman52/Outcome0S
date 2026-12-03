"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/shared/common/brand-logo";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import type { MobileNavLinksProps } from "@/types/nav.type";

export function MobileNavLinks({
  items,
  signInLabel,
  signInHref,
  requestAccessLabel,
  requestAccessHref,
}: MobileNavLinksProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 64rem)");

    function handleViewportChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleViewportChange);
    return () => {
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, []);

  function handleClose() {
    setOpen(false);
  }

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              type="button"
              variant="outline-dark"
              size="icon"
              aria-label="Open navigation menu"
              className="focus-visible:border-mint focus-visible:ring-mint/80"
            />
          }
        >
          <Menu />
        </SheetTrigger>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="overflow-y-auto border-pine bg-forest text-light lg:hidden"
        >
          <SheetHeader className="flex flex-row items-center justify-between gap-4 border-b border-pine px-6 py-4">
            <div>
              <BrandLogo tone="dark" onClick={handleClose} />
              <SheetTitle className="sr-only">Primary navigation</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate OutcomeOS sections and account actions.
              </SheetDescription>
            </div>
            <SheetClose
              render={
                <Button
                  type="button"
                  variant="outline-dark"
                  size="icon"
                  aria-label="Close navigation menu"
                  className="focus-visible:border-mint focus-visible:ring-mint/80"
                />
              }
            >
              <X />
            </SheetClose>
          </SheetHeader>

          <nav aria-label="Mobile primary" className="flex flex-col gap-1 px-6 py-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={handleClose}
                className="flex h-11 items-center rounded-lg px-2 text-sm font-semibold text-light transition-colors hover:bg-forest-elevated hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="px-6">
            <Separator className="bg-pine" />
          </div>

          <div className="flex flex-col gap-3 px-6 py-4">
            <Link
              href={signInHref}
              onClick={handleClose}
              className={cn(
                buttonVariants({ variant: "outline-dark", size: "lg" }),
                "w-full focus-visible:border-mint focus-visible:ring-mint/80",
              )}
            >
              {signInLabel}
            </Link>
            <Link
              href={requestAccessHref}
              onClick={handleClose}
              className={cn(
                buttonVariants({ variant: "accent", size: "lg" }),
                "w-full focus-visible:border-mint focus-visible:ring-mint/80",
              )}
            >
              {requestAccessLabel}
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
