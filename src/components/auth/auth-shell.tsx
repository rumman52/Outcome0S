import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { AuthBrandPanel } from "@/components/auth/auth-brand-panel";
import { BrandLogo } from "@/components/shared/common/brand-logo";
import { Badge } from "@/components/ui/badge";

import type { AuthShellProps } from "@/types/auth.type";

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="grid min-h-dvh w-full bg-background lg:grid-cols-2">
      <AuthBrandPanel />

      <div className="flex min-h-dvh flex-col justify-between">
        {/* Intentional mobile header bar with forest brand identity */}
        <header className="flex items-center justify-between border-b border-pine bg-forest px-4 py-3 text-light lg:hidden">
          <BrandLogo tone="dark" />
          <Badge
            variant="elevated"
            className="border border-pine text-[0.6875rem]"
          >
            Early Access
          </Badge>
        </header>

        {/* Desktop top utility bar */}
        <div className="hidden items-center justify-between px-8 pt-6 lg:flex xl:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to OutcomeOS
          </Link>
          <span className="text-xs font-medium text-muted-foreground">
            Static Prototype · BDT
          </span>
        </div>

        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
          <div className="w-full max-w-[27.5rem] rounded-2xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(16,31,25,0.04)] sm:p-8">
            {children}
          </div>
        </main>

        <footer className="flex flex-col items-center gap-2 px-4 pb-6 pt-2 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
          <p>Built for Bangladeshi e-commerce, COD &amp; agency teams</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[0.6875rem]">
            <span className="inline-flex items-center gap-1">
              <Lock className="size-3" aria-hidden="true" />
              BDT-native ledger
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="size-3" aria-hidden="true" />
              Human-approved AI
            </span>
            <Link
              href="/security"
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              Security
            </Link>
            <Link
              href="/"
              className="underline-offset-4 hover:text-foreground hover:underline lg:hidden"
            >
              Home
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
