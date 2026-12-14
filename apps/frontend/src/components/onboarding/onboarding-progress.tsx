"use client";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

import type { OnboardingProgressProps } from "@/types/onboarding.type";

export function OnboardingProgress({
  steps,
  currentStepIndex,
  onStepSelect,
}: OnboardingProgressProps) {
  const totalSteps = steps.length;
  const activeStep = steps[currentStepIndex];
  const progressPercent = Math.round(
    ((currentStepIndex + 1) / totalSteps) * 100,
  );

  return (
    <nav aria-label="Onboarding progress" className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4 text-xs">
        <span className="font-semibold text-emerald tabular-nums">
          Step {currentStepIndex + 1} of {totalSteps}
        </span>
        <span className="font-medium text-muted-foreground">
          {activeStep?.shortLabel}
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={currentStepIndex + 1}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-label={`Onboarding progress: step ${currentStepIndex + 1} of ${totalSteps}`}
        className="h-2 w-full overflow-hidden rounded-full bg-secondary"
      >
        <div
          className="h-full rounded-full bg-emerald transition-[width] duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Desktop 7-column segmented stepper with checkmark boxes */}
      <ol className="hidden grid-cols-7 gap-2 md:grid">
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isCurrent = index === currentStepIndex;
          const isClickable = index < currentStepIndex;

          return (
            <li key={step.id} className="min-w-0">
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => {
                  if (isClickable) onStepSelect(index);
                }}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "flex min-h-10 w-full min-w-0 items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isCurrent &&
                    "border-emerald bg-mint-soft/75 font-semibold text-ink",
                  isCompleted &&
                    "cursor-pointer border-emerald/35 bg-card font-medium text-ink hover:border-emerald",
                  !isCurrent &&
                    !isCompleted &&
                    "cursor-default border-border/70 bg-card/60 text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-5 shrink-0 items-center justify-center rounded-md border text-[0.6875rem] font-bold tabular-nums",
                    isCompleted && "border-emerald bg-emerald text-light",
                    isCurrent && "border-ink bg-ink text-light",
                    !isCompleted &&
                      !isCurrent &&
                      "border-border bg-secondary text-muted-foreground",
                  )}
                >
                  {isCompleted ? (
                    <Check className="size-3 stroke-[2.5]" aria-hidden="true" />
                  ) : (
                    step.stepNumber
                  )}
                </span>
                <span className="truncate">{step.shortLabel}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
