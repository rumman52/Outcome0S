"use server";

import { AUTH_ERROR_OTP } from "@/constants/auth.constant";
import {
  forgotPasswordSchema,
  loginSchema,
  mapZodErrors,
  requestAccessSchema,
  resetPasswordSchema,
  signupSchema,
  verifyOtpSchema,
} from "@/validators/auth.validator";

import type {
  AuthActionState,
  ForgotPasswordInputs,
  LoginInputs,
  RequestAccessInputs,
  ResetPasswordInputs,
  SignupInputs,
  VerifyOtpInputs,
} from "@/types/auth.type";

export async function handleLoginSubmit(
  _prevState: AuthActionState<LoginInputs>,
  formData: FormData,
): Promise<AuthActionState<LoginInputs>> {
  const raw: LoginInputs = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };
  const safeInputs = { email: raw.email };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      errors: mapZodErrors(parsed.error),
      inputs: safeInputs,
      timestamp: Date.now(),
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  if (parsed.data.email.toLowerCase() === "error@outcomeos.app") {
    return {
      success: false,
      message: "Invalid email or password.",
      inputs: safeInputs,
      timestamp: Date.now(),
    };
  }

  return {
    success: true,
    message: `Signed in as ${parsed.data.email}.`,
    inputs: safeInputs,
    timestamp: Date.now(),
  };
}

export async function handleSignupSubmit(
  _prevState: AuthActionState<SignupInputs>,
  formData: FormData,
): Promise<AuthActionState<SignupInputs>> {
  const raw: SignupInputs = {
    fullName: String(formData.get("fullName") ?? ""),
    businessName: String(formData.get("businessName") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    acceptedTerms: String(formData.get("acceptedTerms") ?? ""),
  };
  const safeInputs = {
    fullName: raw.fullName,
    businessName: raw.businessName,
    email: raw.email,
    acceptedTerms: raw.acceptedTerms,
  };

  const parsed = signupSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      errors: mapZodErrors(parsed.error),
      inputs: safeInputs,
      timestamp: Date.now(),
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    success: true,
    redirectTo: `/verify-email?email=${encodeURIComponent(parsed.data.email)}`,
    timestamp: Date.now(),
  };
}

export async function handleRequestAccessSubmit(
  _prevState: AuthActionState<RequestAccessInputs>,
  formData: FormData,
): Promise<AuthActionState<RequestAccessInputs>> {
  const raw: RequestAccessInputs = {
    fullName: String(formData.get("fullName") ?? ""),
    businessName: String(formData.get("businessName") ?? ""),
    email: String(formData.get("email") ?? ""),
    businessType: String(formData.get("businessType") ?? ""),
    monthlyVolume: String(formData.get("monthlyVolume") ?? ""),
    notes: String(formData.get("notes") ?? ""),
  };

  const parsed = requestAccessSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      errors: mapZodErrors(parsed.error),
      inputs: raw,
      timestamp: Date.now(),
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  const params = new URLSearchParams({
    email: parsed.data.email,
    business: parsed.data.businessName,
    model: parsed.data.businessType,
  });

  return {
    success: true,
    redirectTo: `/request-received?${params.toString()}`,
    timestamp: Date.now(),
  };
}

export async function handleForgotPasswordSubmit(
  _prevState: AuthActionState<ForgotPasswordInputs>,
  formData: FormData,
): Promise<AuthActionState<ForgotPasswordInputs>> {
  const raw: ForgotPasswordInputs = {
    email: String(formData.get("email") ?? ""),
  };

  const parsed = forgotPasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      errors: mapZodErrors(parsed.error),
      inputs: raw,
      timestamp: Date.now(),
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    success: true,
    redirectTo: `/forgot-password/verify?email=${encodeURIComponent(parsed.data.email)}`,
    timestamp: Date.now(),
  };
}

export async function handleResetPasswordSubmit(
  _prevState: AuthActionState<ResetPasswordInputs>,
  formData: FormData,
): Promise<AuthActionState<ResetPasswordInputs>> {
  const raw: ResetPasswordInputs = {
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  };

  const parsed = resetPasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      errors: mapZodErrors(parsed.error),
      timestamp: Date.now(),
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    success: true,
    message: "Your password has been updated.",
    timestamp: Date.now(),
  };
}

export async function handleVerifyOtpSubmit(
  _prevState: AuthActionState<VerifyOtpInputs>,
  formData: FormData,
): Promise<AuthActionState<VerifyOtpInputs>> {
  const raw: VerifyOtpInputs = {
    otp: String(formData.get("otp") ?? ""),
  };

  const mode = String(formData.get("mode") ?? "email-verification");
  const email = String(formData.get("email") ?? "founder@brand.com");

  const parsed = verifyOtpSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      errors: mapZodErrors(parsed.error),
      timestamp: Date.now(),
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 400));

  if (parsed.data.otp === AUTH_ERROR_OTP) {
    return {
      success: false,
      message: "That verification code is invalid or has expired.",
      timestamp: Date.now(),
    };
  }

  if (mode === "forgot-password") {
    return {
      success: true,
      redirectTo: `/reset-password?email=${encodeURIComponent(email)}`,
      timestamp: Date.now(),
    };
  }

  return {
    success: true,
    message: `${email} has been verified.`,
    timestamp: Date.now(),
  };
}
