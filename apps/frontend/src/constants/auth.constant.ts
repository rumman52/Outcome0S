import type { AuthErrorDetail, AuthErrorReason } from "@/types/auth.type";

export const AUTH_DEMO_OTP = "123456";
export const AUTH_ERROR_OTP = "000000";

export const BUSINESS_MODEL_OPTIONS: readonly {
  value: string;
  label: string;
}[] = [
  { value: "ecommerce", label: "E-commerce Brand (Shopify / WooCommerce)" },
  { value: "f-commerce", label: "F-commerce & COD Merchant" },
  { value: "agency", label: "Performance Marketing Agency" },
  { value: "service", label: "Service & Lead-Gen Business" },
];

export const MONTHLY_VOLUME_OPTIONS: readonly {
  value: string;
  label: string;
}[] = [
  { value: "under-500k", label: "Under ৳5,00,000 / month" },
  { value: "500k-2m", label: "৳5,00,000 – ৳20,00,000 / month" },
  { value: "2m-10m", label: "৳20,00,000 – ৳1,00,00,000 / month" },
  { value: "over-10m", label: "Over ৳1,00,00,000 / month" },
];

export const AUTH_ERROR_DETAILS: Record<AuthErrorReason, AuthErrorDetail> = {
  "invalid-credentials": {
    reason: "invalid-credentials",
    code: "AUTH_401",
    title: "We couldn't verify those credentials",
    description:
      "The email or password didn't match an active workspace. Check your details or reset your password.",
    primaryActionLabel: "Try signing in again",
    primaryActionHref: "/login",
    secondaryActionLabel: "Reset password",
    secondaryActionHref: "/forgot-password",
  },
  "expired-otp": {
    reason: "expired-otp",
    code: "OTP_EXPIRED",
    title: "Your verification code has expired",
    description:
      "For workspace security, 6-digit verification codes expire after 10 minutes. Request a fresh code to continue.",
    primaryActionLabel: "Request a new code",
    primaryActionHref: "/forgot-password",
    secondaryActionLabel: "Back to sign in",
    secondaryActionHref: "/login",
  },
  "oauth-cancelled": {
    reason: "oauth-cancelled",
    code: "OAUTH_CANCELLED",
    title: "Google sign-in was cancelled",
    description:
      "No workspace session was created because the Google authorization step did not complete.",
    primaryActionLabel: "Return to sign in",
    primaryActionHref: "/login",
    secondaryActionLabel: "Request early access",
    secondaryActionHref: "/request-access",
  },
  "access-pending": {
    reason: "access-pending",
    code: "ACCESS_PENDING",
    title: "Your early-access invite is still pending",
    description:
      "OutcomeOS is onboarding e-commerce brands, agencies, and COD merchants in batches. You can submit or update your access request below.",
    primaryActionLabel: "Request early access",
    primaryActionHref: "/request-access",
    secondaryActionLabel: "Back to sign in",
    secondaryActionHref: "/login",
  },
  "account-locked": {
    reason: "account-locked",
    code: "WORKSPACE_LOCKED",
    title: "Sign-in temporarily paused",
    description:
      "Multiple failed verification attempts triggered a temporary hold to protect your ledger data. Reset your password to unlock.",
    primaryActionLabel: "Reset password",
    primaryActionHref: "/forgot-password",
    secondaryActionLabel: "Return to home",
    secondaryActionHref: "/",
  },
};
