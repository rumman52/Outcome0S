"use client";

import { CheckCircle2 } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { FieldError, FieldLegend, FieldSet } from "@/components/ui/field";
import {
  BUSINESS_CATEGORIES,
  OUTCOME_GOALS,
} from "@/constants/onboarding.constant";
import { cn } from "@/lib/utils";

import type {
  OnboardingStepProps,
  OutcomeGoalId,
} from "@/types/onboarding.type";

export function CategoryGoalsStep({
  data,
  errors,
  onChange,
}: OnboardingStepProps) {
  function handleGoalToggle(goalId: OutcomeGoalId) {
    const exists = data.goals.includes(goalId);
    const nextGoals = exists
      ? data.goals.filter((g) => g !== goalId)
      : [...data.goals, goalId];
    onChange("goals", nextGoals);
  }

  const categoryErrorId = errors.category
    ? "onboarding-category-error"
    : undefined;
  const goalsErrorId = errors.goals ? "onboarding-goals-error" : undefined;

  return (
    <div className="flex flex-col gap-7">
      <FieldSet data-invalid={errors.category ? "true" : undefined}>
        <FieldLegend id="onboarding-category-legend" variant="label">
          Business category{" "}
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        </FieldLegend>

        <div
          role="radiogroup"
          aria-labelledby="onboarding-category-legend"
          aria-required="true"
          aria-invalid={errors.category ? true : undefined}
          aria-describedby={categoryErrorId}
          className="grid gap-3 sm:grid-cols-2"
        >
          {BUSINESS_CATEGORIES.map((item) => {
            const isSelected = data.category === item.id;
            return (
              <label
                key={item.id}
                className={cn(
                  "flex cursor-pointer flex-col gap-1.5 rounded-xl border p-4 text-left transition-colors focus-within:ring-2 focus-within:ring-ring",
                  isSelected
                    ? "border-emerald bg-mint-soft/50"
                    : "border-border bg-card hover:border-emerald/50",
                )}
              >
                <input
                  type="radio"
                  name="businessCategory"
                  value={item.id}
                  checked={isSelected}
                  onChange={() => onChange("category", item.id)}
                  className="sr-only"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink">
                    {item.title}
                  </span>
                  {isSelected ? (
                    <CheckCircle2
                      className="size-4 shrink-0 text-emerald"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.subtitle}
                </p>
                <p className="mt-1 text-xs font-medium text-emerald">
                  Tracks: {item.exampleOutcome}
                </p>
              </label>
            );
          })}
        </div>
        {errors.category ? (
          <FieldError id={categoryErrorId}>{errors.category}</FieldError>
        ) : null}
      </FieldSet>

      <FieldSet data-invalid={errors.goals ? "true" : undefined}>
        <FieldLegend id="onboarding-goals-legend" variant="label">
          What outcomes matter most right now?{" "}
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        </FieldLegend>

        <div
          role="group"
          aria-labelledby="onboarding-goals-legend"
          aria-describedby={goalsErrorId}
          className="flex flex-col gap-2.5"
        >
          {OUTCOME_GOALS.map((goal) => {
            const isChecked = data.goals.includes(goal.id);
            const inputId = `goal-${goal.id}`;
            return (
              <label
                key={goal.id}
                htmlFor={inputId}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors",
                  isChecked
                    ? "border-emerald bg-mint-soft/40"
                    : "border-border bg-card hover:border-emerald/40",
                )}
              >
                <Checkbox
                  id={inputId}
                  checked={isChecked}
                  onCheckedChange={() => handleGoalToggle(goal.id)}
                  className="mt-0.5"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-ink">
                    {goal.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {goal.description}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
        {errors.goals ? (
          <FieldError id={goalsErrorId}>{errors.goals}</FieldError>
        ) : null}
      </FieldSet>
    </div>
  );
}
