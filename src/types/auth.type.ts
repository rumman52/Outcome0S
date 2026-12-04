import type { ReactNode } from "react";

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

export type AuthFormStatus = "idle" | "submitting" | "success" | "error";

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

export type AuthLedgerStep = {
  sequence: string;
  source: string;
  event: string;
  timestamp: string;
  amount: string;
};

export type AuthLedgerHighlight = {
  workspaceTag: string;
  recordCode: string;
  title: string;
  subtitle: string;
  verifiedLabel: string;
  ruleVersion: string;
  netProfitLabel: string;
  netProfitAmount: string;
  steps: readonly AuthLedgerStep[];
};

export type GoogleAuthButtonProps = {
  label: string;
  onSuccess?: (email: string) => void;
  onError?: (message: string) => void;
  disabled?: boolean;
};

export type PasswordInputProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  error?: string;
  hint?: string;
  disabled?: boolean;
  rightSlot?: ReactNode;
};

export type OtpInputProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  length?: number;
  error?: string;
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

export type LoginFieldErrors = {
  email?: string;
  password?: string;
};

export type SignupFieldErrors = {
  fullName?: string;
  businessName?: string;
  email?: string;
  password?: string;
  acceptedTerms?: string;
};

export type RequestAccessFieldErrors = {
  fullName?: string;
  businessName?: string;
  email?: string;
  businessType?: string;
  monthlyVolume?: string;
};

export type ResetPasswordFieldErrors = {
  password?: string;
  confirmPassword?: string;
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
