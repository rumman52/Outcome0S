"use client";

import { ArrowLeft, Compass, RotateCcw } from "lucide-react";

import { BrandLogo } from "@/components/shared/common/brand-logo";
import { StatusIllustration } from "@/components/shared/common/status-illustration";
import { Button, LinkButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { StatusScreenProps } from "@/types/status.type";

export function StatusScreen({
  variant,
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  onPrimaryClick,
  secondaryLabel,
  secondaryHref,
  showBrand = true,
  fullViewport = true,
}: StatusScreenProps) {
  const isNotFound = variant === "not-found";

  return (
    <main
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden bg-forest px-4 py-12 text-light sm:px-6",
        fullViewport ? "min-h-dvh" : "min-h-[calc(100dvh-3.5rem)]",
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(189,243,216,0.08)_0%,transparent_60%)]"
        aria-hidden="true"
      />

      {showBrand ? (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 sm:top-8">
          <BrandLogo href="/" tone="dark" />
        </div>
      ) : null}

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <StatusIllustration variant={variant} />

        <p className="mt-5 font-heading text-xs font-bold tracking-[0.26em] text-mint uppercase sm:text-sm">
          {eyebrow}
        </p>

        <h1 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.03em] text-light sm:text-3xl">
          {title}
        </h1>

        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-sage-border sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          {primaryHref ? (
            <LinkButton href={primaryHref} variant="accent" size="lg">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {primaryLabel}
            </LinkButton>
          ) : (
            <Button
              type="button"
              variant="accent"
              size="lg"
              onClick={onPrimaryClick}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              {primaryLabel}
            </Button>
          )}

          <LinkButton href={secondaryHref} variant="outline-dark" size="lg">
            {isNotFound ? (
              <Compass className="size-4" aria-hidden="true" />
            ) : (
              <ArrowLeft className="size-4" aria-hidden="true" />
            )}
            {secondaryLabel}
          </LinkButton>
        </div>
      </div>
    </main>
  );
}

