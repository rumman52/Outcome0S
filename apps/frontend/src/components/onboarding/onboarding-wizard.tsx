"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { BusinessProfileStep } from "@/components/onboarding/business-profile-step";
import { CategoryGoalsStep } from "@/components/onboarding/category-goals-step";
import { CurrencyBudgetStep } from "@/components/onboarding/currency-budget-step";
import { DataSourcesStep } from "@/components/onboarding/data-sources-step";
import { OnboardingCompleteStep } from "@/components/onboarding/onboarding-complete-step";
import { OnboardingPreview } from "@/components/onboarding/onboarding-preview";
import { OnboardingProgress } from "@/components/onboarding/onboarding-progress";
import { WorkspaceModeStep } from "@/components/onboarding/workspace-mode-step";
import { WorkspaceSetupStep } from "@/components/onboarding/workspace-setup-step";
import { FormAlert } from "@/components/shared/common/form-alert";
import { Button } from "@/components/ui/button";
import {
  INITIAL_ONBOARDING_DATA,
  ONBOARDING_STEPS,
} from "@/constants/onboarding.constant";
import { validateOnboardingStep } from "@/validators/onboarding.validator";

import type {
  OnboardingFieldErrors,
  OnboardingFormData,
} from "@/types/onboarding.type";

export function OnboardingWizard() {
  const [stepIndex, setStepIndex] = useState(0);
  const [data, setData] = useState<OnboardingFormData>(INITIAL_ONBOARDING_DATA);
  const [errors, setErrors] = useState<OnboardingFieldErrors>({});
  const headingRef = useRef<HTMLHeadingElement>(null);

  const currentStep = ONBOARDING_STEPS[stepIndex];
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === ONBOARDING_STEPS.length - 1;
  const isOptionalStep =
    currentStep.id === "sources" || currentStep.id === "demo";

  function moveToStep(nextIndex: number) {
    setErrors({});
    setStepIndex(nextIndex);
    window.requestAnimationFrame(() => {
      headingRef.current?.focus();
    });
  }

  function handleFieldChange<K extends keyof OnboardingFormData>(
    field: K,
    value: OnboardingFormData[K],
  ) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleNext() {
    const stepErrors = validateOnboardingStep(currentStep.id, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    moveToStep(Math.min(stepIndex + 1, ONBOARDING_STEPS.length - 1));
  }

  function handleBack() {
    moveToStep(Math.max(stepIndex - 1, 0));
  }

  function handleSkip() {
    if (currentStep.id === "sources") {
      setData((prev) => ({ ...prev, dataSourceMode: "skip" }));
    } else if (currentStep.id === "demo") {
      setData((prev) => ({ ...prev, workspaceMode: "clean" }));
    }
    moveToStep(Math.min(stepIndex + 1, ONBOARDING_STEPS.length - 1));
  }

  function handleRestart() {
    setData(INITIAL_ONBOARDING_DATA);
    moveToStep(0);
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="container py-8 lg:py-12">
      <div className="mb-8">
        <OnboardingProgress
          steps={ONBOARDING_STEPS}
          currentStepIndex={stepIndex}
          onStepSelect={(index) => moveToStep(index)}
        />
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <section
          aria-labelledby="onboarding-step-heading"
          className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7"
        >
          <header className="mb-6 border-b border-border pb-5">
            <p className="text-[0.6875rem] font-bold tracking-[0.1em] text-emerald uppercase">
              Step {currentStep.stepNumber} of {ONBOARDING_STEPS.length}
            </p>
            <h1
              ref={headingRef}
              tabIndex={-1}
              id="onboarding-step-heading"
              className="mt-1.5 font-heading text-2xl font-semibold tracking-[-0.03em] text-ink outline-none sm:text-[1.875rem]"
            >
              {currentStep.title}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {currentStep.description}
            </p>
          </header>

          {hasErrors ? (
            <div className="mb-5">
              <FormAlert
                variant="error"
                message="Please complete the highlighted fields before continuing."
              />
            </div>
          ) : null}

          {currentStep.id === "welcome" ? (
            <WorkspaceSetupStep
              data={data}
              errors={errors}
              onChange={handleFieldChange}
            />
          ) : null}
          {currentStep.id === "business" ? (
            <BusinessProfileStep
              data={data}
              errors={errors}
              onChange={handleFieldChange}
            />
          ) : null}
          {currentStep.id === "goals" ? (
            <CategoryGoalsStep
              data={data}
              errors={errors}
              onChange={handleFieldChange}
            />
          ) : null}
          {currentStep.id === "budget" ? (
            <CurrencyBudgetStep
              data={data}
              errors={errors}
              onChange={handleFieldChange}
            />
          ) : null}
          {currentStep.id === "sources" ? (
            <DataSourcesStep
              data={data}
              errors={errors}
              onChange={handleFieldChange}
            />
          ) : null}
          {currentStep.id === "demo" ? (
            <WorkspaceModeStep
              data={data}
              errors={errors}
              onChange={handleFieldChange}
            />
          ) : null}
          {currentStep.id === "complete" ? (
            <OnboardingCompleteStep data={data} onRestart={handleRestart} />
          ) : null}

          {!isFirstStep ? (
            <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
              <div>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleBack}
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </Button>
              </div>

              {!isLastStep ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  {isOptionalStep ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="lg"
                      onClick={handleSkip}
                    >
                      Skip for now
                    </Button>
                  ) : null}
                  <Button type="button" size="lg" onClick={handleNext}>
                    {stepIndex === ONBOARDING_STEPS.length - 2
                      ? "Finish setup"
                      : "Continue"}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              ) : null}
            </footer>
          ) : (
            <footer className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-border pt-6">
              <Button type="button" size="lg" onClick={handleNext}>
                Continue
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </footer>
          )}
        </section>

        <div className="min-w-0 lg:col-span-5">
          <OnboardingPreview data={data} currentStep={currentStep} />
        </div>
      </div>
    </div>
  );
}
