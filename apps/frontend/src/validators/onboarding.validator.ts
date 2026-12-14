import { z } from "zod";

import { mapZodErrors } from "@/validators/auth.validator";

import type {
  OnboardingFieldErrors,
  OnboardingFormData,
  OnboardingStepId,
} from "@/types/onboarding.type";

export const welcomeStepSchema = z.object({
  workspaceName: z
    .string()
    .trim()
    .min(1, "Please enter a name for your workspace.")
    .min(2, "Workspace name must be at least 2 characters."),
  ownerName: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .min(2, "Your name must be at least 2 characters."),
});

export const businessStepSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(1, "Please enter your business or store name.")
    .min(2, "Business name must be at least 2 characters."),
  teamSize: z.string().min(1, "Please select your team size."),
  salesChannel: z.string().min(1, "Please select your primary sales channel."),
});

export const goalsStepSchema = z.object({
  category: z.enum(["ecommerce", "f-commerce", "agency", "service"], {
    error: "Please choose the business category that best fits your store.",
  }),
  goals: z
    .array(z.string())
    .min(1, "Please pick at least one outcome goal to focus on."),
});

export const budgetStepSchema = z.object({
  currency: z.enum(["BDT", "USD", "GBP", "EUR"], {
    error: "Please select a reporting currency.",
  }),
  language: z.enum(["en", "bn"], {
    error: "Please select a workspace language.",
  }),
  budgetTier: z.enum(["starter", "growth", "scale", "enterprise"], {
    error: "Please select an estimated monthly marketing budget.",
  }),
});

export function validateOnboardingStep(
  stepId: OnboardingStepId,
  data: OnboardingFormData,
): OnboardingFieldErrors {
  if (stepId === "welcome") {
    const result = welcomeStepSchema.safeParse(data);
    return result.success ? {} : mapZodErrors(result.error);
  }
  if (stepId === "business") {
    const result = businessStepSchema.safeParse(data);
    return result.success ? {} : mapZodErrors(result.error);
  }
  if (stepId === "goals") {
    const result = goalsStepSchema.safeParse(data);
    return result.success ? {} : mapZodErrors(result.error);
  }
  if (stepId === "budget") {
    const result = budgetStepSchema.safeParse(data);
    return result.success ? {} : mapZodErrors(result.error);
  }
  return {};
}
