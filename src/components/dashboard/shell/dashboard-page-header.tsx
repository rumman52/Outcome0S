import { Badge } from "@/components/ui/badge";

import type { DashboardPageHeaderProps } from "@/types/dashboard.type";

export function DashboardPageHeader({
  title,
  description,
  eyebrow,
  badgeLabel,
  actions,
}: DashboardPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1.5">
        {eyebrow ? (
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] text-emerald uppercase">
            {eyebrow}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
            {title}
          </h1>
          {badgeLabel ? <Badge variant="verified">{badgeLabel}</Badge> : null}
        </div>
        {description ? (
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>

      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      ) : null}
    </div>
  );
}
