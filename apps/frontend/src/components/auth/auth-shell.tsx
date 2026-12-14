import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { AuthBrandPanel } from "@/components/auth/auth-brand-panel";
import { BrandLogo } from "@/components/shared/common/brand-logo";

import type { AuthShellProps } from "@/types/auth.type";

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="grid min-h-dvh w-full bg-background lg:grid-cols-2">
      <AuthBrandPanel />

      <div className="flex min-h-dvh flex-col">
        {/* Intentional mobile header bar with forest brand identity */}
        <header className="flex items-center justify-between border-b border-pine bg-forest px-4 py-3 text-light lg:hidden">
          <BrandLogo tone="dark" />
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-sage-border transition-colors hover:text-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Home
          </Link>
        </header>

        {/* Desktop top utility bar */}
        <div className="hidden items-center px-8 pt-6 lg:flex xl:px-12">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to OutcomeOS
          </Link>
        </div>

        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
          <div className="w-full max-w-[32.5rem] rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-9">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
