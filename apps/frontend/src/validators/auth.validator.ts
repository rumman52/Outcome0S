import { z } from "zod";

const emailField = z
  .string()
  .trim()
  .min(1, "Please enter your work email address.")
  .email("Please enter a valid email address (for example, name@company.com).");

const strongPasswordField = z
  .string()
  .min(1, "Please create a password.")
  .min(8, "Password must be at least 8 characters long.")
  .regex(/[A-Za-z]/, "Password must include at least one letter (A–Z).")
  .regex(/\d/, "Password must include at least one number (0–9).");

export const loginSchema = z.object({
  email: emailField,
  password: z
    .string()
    .min(1, "Please enter your password.")
    .min(8, "Password must be at least 8 characters long."),
});

export const signupSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .min(2, "Full name must be at least 2 characters."),
  businessName: z
    .string()
    .trim()
    .min(1, "Please enter your business or agency name.")
    .min(2, "Business name must be at least 2 characters."),
  email: emailField,
  password: strongPasswordField,
  acceptedTerms: z.literal("on", {
    error: "Please accept the Terms of Service and Privacy Policy to continue.",
  }),
});

export const requestAccessSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .min(2, "Full name must be at least 2 characters."),
  businessName: z
    .string()
    .trim()
    .min(1, "Please enter your business or agency name.")
    .min(2, "Business name must be at least 2 characters."),
  email: emailField,
  businessType: z.enum(["ecommerce", "f-commerce", "agency", "service"], {
    error: "Please select your business model.",
  }),
  monthlyVolume: z.enum(["under-500k", "500k-2m", "2m-10m", "over-10m"], {
    error: "Please select your estimated monthly revenue or ad volume.",
  }),
  notes: z.string().trim().optional(),
});

export const forgotPasswordSchema = z.object({
  email: emailField,
});

export const verifyOtpSchema = z.object({
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Please enter the complete 6-digit verification code."),
});

export const resetPasswordSchema = z
  .object({
    password: strongPasswordField,
    confirmPassword: z
      .string()
      .min(1, "Please re-enter your password to confirm."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "The passwords do not match. Please check and try again.",
    path: ["confirmPassword"],
  });

export function mapZodErrors<T extends Record<string, unknown>>(
  error: z.ZodError<T>,
): Partial<Record<keyof T, string>> {
  const fieldErrors: Partial<Record<keyof T, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in fieldErrors)) {
      fieldErrors[key as keyof T] = issue.message;
    }
  }
  return fieldErrors;
}
