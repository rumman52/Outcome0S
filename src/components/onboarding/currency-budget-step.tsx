"use client";

import { CheckCircle2, ShieldAlert } from "lucide-react";

import { FormSelect } from "@/components/shared/common/form-select";
import { FieldError, FieldLegend, FieldSet } from "@/components/ui/field";
import {
  BUDGET_TIER_LABELS,
  BUDGET_TIER_ORDER,
  CURRENCY_OPTIONS,
  LANGUAGE_OPTIONS,
} from "@/constants/onboarding-options.constant";
import { cn } from "@/lib/utils";
import { isCurrencyCode, isLanguageCode } from "@/types/onboarding.type";

import type { OnboardingStepProps } from "@/types/onboarding.type";

export function CurrencyBudgetStep({
  data,
  errors,
  onChange,
}: OnboardingStepProps) {
  const tiers = BUDGET_TIER_LABELS[data.currency];
  const budgetErrorId = errors.budgetTier
    ? "onboarding-budget-error"
    : undefined;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormSelect
          id="onboarding-currency"
          name="currency"
          label="Reporting currency"
          placeholder="Select currency"
          options={CURRENCY_OPTIONS}
          value={data.currency}
          onValueChange={(value) =>
            onChange("currency", isCurrencyCode(value) ? value : "BDT")
          }
          required
          error={errors.currency}
        />

        <FormSelect
          id="onboarding-language"
          name="language"
          label="Workspace language"
          placeholder="Select language"
          options={LANGUAGE_OPTIONS}
          value={data.language}
          onValueChange={(value) =>
            onChange("language", isLanguageCode(value) ? value : "en")
          }
          required
          error={errors.language}
        />
      </div>

      <FieldSet data-invalid={errors.budgetTier ? "true" : undefined}>
        <FieldLegend id="onboarding-budget-legend" variant="label">
          Estimated monthly marketing budget ({data.currency}){" "}
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        </FieldLegend>

        <div
          role="radiogroup"
          aria-labelledby="onboarding-budget-legend"
          aria-required="true"
          aria-invalid={errors.budgetTier ? true : undefined}
          aria-describedby={budgetErrorId}
          className="grid gap-3 sm:grid-cols-2"
        >
          {BUDGET_TIER_ORDER.map((tierId) => {
            const tier = tiers[tierId];
            const isSelected = data.budgetTier === tierId;
            return (
              <label
                key={tierId}
                className={cn(
                  "flex min-h-16 cursor-pointer flex-col justify-between gap-1 rounded-xl border p-4 text-left transition-colors focus-within:ring-2 focus-within:ring-ring",
                  isSelected
                    ? "border-emerald bg-mint-soft/50"
                    : "border-border bg-card hover:border-emerald/50",
                )}
              >
                <input
                  type="radio"
                  name="budgetTier"
                  value={tierId}
                  checked={isSelected}
                  onChange={() => onChange("budgetTier", tierId)}
                  className="sr-only"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-muted-foreground">
                    {tier.title}
                  </span>
                  {isSelected ? (
                    <CheckCircle2
                      className="size-4 shrink-0 text-emerald"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <span className="font-heading text-base font-semibold text-ink tabular-nums">
                  {tier.range}
                </span>
              </label>
            );
          })}
        </div>
        {errors.budgetTier ? (
          <FieldError id={budgetErrorId}>{errors.budgetTier}</FieldError>
        ) : null}
      </FieldSet>

      <div className="flex items-start gap-3 rounded-xl border border-border bg-secondary/70 p-4 text-xs leading-relaxed text-muted-foreground">
        <ShieldAlert
          className="mt-0.5 size-4 shrink-0 text-emerald"
          aria-hidden="true"
        />
        <p>
          Your budget range only calibrates alert thresholds and illustrative
          ROAS benchmarks. OutcomeOS never charges your ad account or changes
          live ad spend without your explicit approval.
        </p>
      </div>
    </div>
  );
}
