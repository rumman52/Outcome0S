import { Check } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { PlanCardProps } from "@/types/pricing.type";

export function PlanCard({ plan, cadence }: PlanCardProps) {
  const isAnnual = cadence === "annual";
  const displayPrice = isAnnual ? plan.annualBdtPerMonth : plan.monthlyBdt;
  const cadenceNote = isAnnual
    ? plan.cadenceNoteAnnual
    : plan.cadenceNoteMonthly;

  return (
    <article
      aria-labelledby={`plan-heading-${plan.id}`}
      className={cn(
        "flex flex-col justify-between gap-6 rounded-[1.1875rem] border bg-forest-surface p-6 transition-colors",
        plan.highlighted ? "border-mint/70 ring-1 ring-mint/25" : "border-pine",
      )}
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <h2
              id={`plan-heading-${plan.id}`}
              className="font-heading text-xl font-semibold text-light"
            >
              {plan.name}
            </h2>
            {plan.badgeLabel ? (
              <Badge variant={plan.highlighted ? "verified" : "elevated"}>
                {plan.badgeLabel}
              </Badge>
            ) : null}
          </div>
          <p className="text-sm leading-5 text-sage-border">{plan.tagline}</p>
        </div>

        <div className="flex flex-col gap-1 border-y border-pine py-4">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-3xl font-semibold tracking-tight text-light tabular-nums">
              {displayPrice}
            </span>
          </div>
          <p className="text-xs text-sage-border">{cadenceNote}</p>
          {isAnnual ? (
            <p className="text-xs font-medium text-mint tabular-nums">
              {plan.annualTotalBdt}
            </p>
          ) : null}
        </div>

        <dl className="grid grid-cols-1 gap-2 rounded-xl border border-pine bg-forest p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-sage-border">Workspaces</dt>
            <dd className="font-semibold text-light tabular-nums">
              {plan.workspacesLimit}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-sage-border">Verified outcomes</dt>
            <dd className="font-semibold text-light tabular-nums">
              {plan.outcomesLimit}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-sage-border">AI Copilot</dt>
            <dd className="font-semibold text-mint tabular-nums">
              {plan.aiAllowance}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-sage-border">Team access</dt>
            <dd className="font-semibold text-light tabular-nums">
              {plan.seatsLimit}
            </dd>
          </div>
        </dl>

        <ul className="flex flex-col gap-2.5 text-sm leading-5 text-light/90">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 size-4 shrink-0 text-mint"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={plan.ctaHref}
        className={cn(
          buttonVariants({
            variant: plan.highlighted ? "accent" : "outline-dark",
            size: "lg",
          }),
          "w-full focus-visible:border-mint focus-visible:ring-mint/80",
        )}
      >
        {plan.ctaLabel}
      </Link>
    </article>
  );
}
