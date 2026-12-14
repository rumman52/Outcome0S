import { AlertTriangle, ArrowRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AUTH_ERROR_DETAILS } from "@/constants/auth.constant";
import { cn } from "@/lib/utils";

import type { AuthErrorCardProps, AuthErrorReason } from "@/types/auth.type";

const ERROR_REASONS: readonly AuthErrorReason[] = [
  "invalid-credentials",
  "expired-otp",
  "oauth-cancelled",
  "access-pending",
  "account-locked",
];

export function AuthErrorCard({ reason }: AuthErrorCardProps) {
  const detail = AUTH_ERROR_DETAILS[reason];

  return (
    <div className="flex flex-col gap-6">
      <Card className="border-destructive/30 shadow-none">
        <CardContent className="flex flex-col gap-4 pt-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-status-rejected-bg text-status-rejected-fg">
              <AlertTriangle className="size-5" aria-hidden="true" />
            </div>
            <Badge variant="rejected" className="font-mono">
              {detail.code}
            </Badge>
          </div>

          <div className="flex flex-col gap-1.5">
            <h2 className="font-heading text-lg font-semibold text-foreground">
              {detail.title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {detail.description}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <LinkButton
          href={detail.primaryActionHref}
          size="lg"
          className="flex-1"
        >
          <span>{detail.primaryActionLabel}</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </LinkButton>
        <LinkButton
          href={detail.secondaryActionHref}
          variant="outline"
          size="lg"
          className="flex-1 bg-card"
        >
          {detail.secondaryActionLabel}
        </LinkButton>
      </div>

      <div className="flex flex-col gap-2 border-t border-border pt-4">
        <p className="text-[0.6875rem] font-bold tracking-[0.08em] uppercase text-muted-foreground">
          Preview error states
        </p>
        <div className="flex flex-wrap gap-2">
          {ERROR_REASONS.map((item) => (
            <Link
              key={item}
              href={`/auth-error?reason=${item}`}
              className={cn(
                "inline-flex min-h-9 items-center rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                item === reason
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
