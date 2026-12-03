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
              variant="outline"
              size="icon"
              aria-label="Open navigation menu"
            />
          }
        >
          <Menu />
        </SheetTrigger>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="overflow-y-auto border-border bg-card text-card-foreground lg:hidden"
        >
          <SheetHeader className="flex flex-row items-center justify-between gap-4 border-b border-border px-6 py-4">
            <div>
              <BrandLogo onClick={handleClose} />
              <SheetTitle className="sr-only">Primary navigation</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate OutcomeOS sections and account actions.
              </SheetDescription>
            </div>
            <SheetClose
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Close navigation menu"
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
                className="flex h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="px-6">
            <Separator />
          </div>

          <div className="flex flex-col gap-3 px-6 py-4">
            <Link
              href={signInHref}
              onClick={handleClose}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}
            >
              {signInLabel}
            </Link>
            <Link
              href={requestAccessHref}
              onClick={handleClose}
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full")}
            >
              {requestAccessLabel}
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
