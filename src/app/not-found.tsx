import { ArrowLeft, Compass } from "lucide-react";

import { BrandLogo } from "@/components/shared/common/brand-logo";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-12 sm:px-6">
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex flex-col gap-5 bg-forest px-8 py-8 sm:px-10 sm:py-10">
          <div className="flex items-center justify-between gap-4">
            <BrandLogo href="/" tone="dark" className="px-0" />
            <Badge variant="elevated" className="border border-pine">
              Route Unavailable
            </Badge>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="font-heading text-6xl font-semibold tracking-[-0.05em] text-mint tabular-nums sm:text-7xl">
              404
            </span>
            <span className="text-sm font-medium text-sage-border">
              Page not found
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6 p-8 sm:p-10">
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
              We couldn&apos;t find that page
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              The link you followed may be broken, moved, or this workspace
              module is still being rolled out.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/dashboard" size="lg" className="sm:flex-1">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to dashboard
            </LinkButton>
            <LinkButton
              href="/"
              variant="outline"
              size="lg"
              className="sm:flex-1"
            >
              <Compass className="size-4" aria-hidden="true" />
              Go to home
            </LinkButton>
          </div>
        </div>
      </div>
    </main>
  );
}
