import type {
  AuthErrorDetail,
  AuthErrorReason,
  AuthLedgerHighlight,
} from "@/types/auth.type";

export const AUTH_DEMO_OTP = "123456";
export const AUTH_ERROR_OTP = "000000";

export const AUTH_BRAND_PANEL_COPY = {
  eyebrow: "Outcome Verification",
  headline: "Stop chasing orders. Start growing real profit.",
  subtext:
    "Connect Meta Ads, COD couriers, and settlement records into one verified ledger before scaling spend.",
  footerNote: "Prototype preview · Illustrative BDT data · No live auth",
} as const;

export const AUTH_LEDGER_HIGHLIGHT: AuthLedgerHighlight = {
  workspaceTag: "Dhaka · BDT",
  recordCode: "OUTCOME #ORD-8492",
  title: "Verified Paid Order",
  subtitle: "Meta Ads → Steadfast COD → bKash Settlement",
  verifiedLabel: "Verified Outcome",
  ruleVersion: "Contract Rule v2.4",
  netProfitLabel: "Net Contribution",
  netProfitAmount: "৳1,420",
  steps: [
    {
      sequence: "01",
      source: "Meta Ads",
      event: "Campaign click attributed (Eid Collection)",
      timestamp: "10:14 AM",
      amount: "৳180 spend",
    },
    {
      sequence: "02",
      source: "Steadfast",
      event: "COD parcel delivered & signed in Mirpur",
      timestamp: "Day 2 · 04:32 PM",
      amount: "৳2,450 COD",
    },
    {
      sequence: "03",
      source: "Settlement",
      event: "COGS, courier fee & gateway net settled",
      timestamp: "Day 3 · 11:05 AM",
      amount: "৳1,420 net",
    },
  ],
};

export const AUTH_TRUST_METRICS: readonly { label: string; value: string }[] = [
  { label: "Currency", value: "BDT native" },
  { label: "Couriers", value: "Steadfast · Pathao · RedX" },
  { label: "AI Guardrail", value: "Human approval required" },
];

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
      "The email or password didn't match an active early-access workspace. Check your details or reset your password.",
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
      "OutcomeOS is onboarding Bangladeshi merchants and agencies in batches. You can submit or update your access request below.",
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
