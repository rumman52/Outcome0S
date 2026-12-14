import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type AuthShellProps = {
  children: ReactNode;
};

export type AuthModeTabsProps = {
  active: "login" | "signup";
};

export type AuthHeaderProps = {
  title: string;
  description: string;
  badge?: string;
};

export type AuthPillarItem = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export type AuthActionState<TInputs extends Record<string, string>> = {
  success: boolean;
  message?: string;
  errors?: Partial<Record<keyof TInputs, string>>;
  inputs?: Partial<TInputs>;
  redirectTo?: string;
  timestamp?: number;
};

export type LoginInputs = {
  email: string;
  password: string;
};

export type SignupInputs = {
  fullName: string;
  businessName: string;
  email: string;
  password: string;
  acceptedTerms: string;
};

export type RequestAccessInputs = {
  fullName: string;
  businessName: string;
  email: string;
  businessType: string;
  monthlyVolume: string;
  notes: string;
};

export type ForgotPasswordInputs = {
  email: string;
};

export type VerifyOtpInputs = {
  otp: string;
};

export type ResetPasswordInputs = {
  password: string;
  confirmPassword: string;
};

export type AuthErrorReason =
  | "invalid-credentials"
  | "expired-otp"
  | "oauth-cancelled"
  | "access-pending"
  | "account-locked";

export type AuthErrorDetail = {
  reason: AuthErrorReason;
  code: string;
  title: string;
  description: string;
  primaryActionLabel: string;
  primaryActionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
};

export type GoogleAuthButtonProps = {
  label: string;
  onSuccess?: (email: string) => void;
  disabled?: boolean;
};

export type OtpInputProps = {
  id: string;
  name?: string;
  labelledBy?: string;
  error?: string;
  hasError?: boolean;
  disabled?: boolean;
};

export type VerifyOtpMode = "forgot-password" | "email-verification";

export type VerifyOtpFormProps = {
  mode: VerifyOtpMode;
  defaultEmail?: string;
};

export type AuthErrorCardProps = {
  reason: AuthErrorReason;
};

export type RequestReceivedCardProps = {
  email?: string;
  businessName?: string;
  businessType?: string;
};

export type AuthEmailSearchParamsPageProps = {
  searchParams: Promise<{ email?: string }>;
};

export type RequestReceivedPageProps = {
  searchParams: Promise<{
    email?: string;
    business?: string;
    model?: string;
  }>;
};

export type AuthErrorPageProps = {
  searchParams: Promise<{ reason?: string }>;
};

export function isAuthErrorReason(value: unknown): value is AuthErrorReason {
  return (
    value === "invalid-credentials" ||
    value === "expired-otp" ||
    value === "oauth-cancelled" ||
    value === "access-pending" ||
    value === "account-locked"
  );
}
