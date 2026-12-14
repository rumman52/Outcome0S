import type { LucideIcon } from "lucide-react";

export type OnboardingStepId =
  "welcome" | "business" | "goals" | "budget" | "sources" | "demo" | "complete";

export type OnboardingStepMeta = {
  id: OnboardingStepId;
  stepNumber: number;
  title: string;
  shortLabel: string;
  description: string;
};

export type BusinessCategoryId =
  "ecommerce" | "f-commerce" | "agency" | "service";

export type BusinessCategoryOption = {
  id: BusinessCategoryId;
  title: string;
  subtitle: string;
  exampleOutcome: string;
};

export type OutcomeGoalId =
  | "cod-profit"
  | "ad-roas"
  | "courier-verify"
  | "client-reports"
  | "ai-guardrails";

export type OutcomeGoalOption = {
  id: OutcomeGoalId;
  label: string;
  description: string;
};

export type CurrencyCode = "BDT" | "USD" | "GBP" | "EUR";

export type LanguageCode = "en" | "bn";

export type BudgetTierId = "starter" | "growth" | "scale" | "enterprise";

export type BudgetTierDetail = {
  title: string;
  range: string;
};

export type SelectOption<TValue extends string = string> = {
  value: TValue;
  label: string;
};

export type DataSourceMode = "csv" | "connectors" | "skip";

export type DataSourceModeOption = {
  id: DataSourceMode;
  title: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
};

export type OptionalConnectorId =
  | "meta-ads"
  | "whatsapp"
  | "google-ads"
  | "shopify"
  | "woocommerce"
  | "steadfast"
  | "pathao"
  | "redx";

export type OptionalConnectorItem = {
  id: OptionalConnectorId;
  name: string;
  category: "Ads & Messaging" | "Storefront" | "Courier & COD";
  note: string;
};

export type WorkspaceMode = "demo" | "clean";

export type WorkspaceModeOption = {
  id: WorkspaceMode;
  title: string;
  subtitle: string;
  badge: string;
  icon: LucideIcon;
};

export type DemoWorkspacePreviewItem = {
  collectedRevenue: string;
  reportedRevenue: string;
  codReturnRate: string;
  verifiedProfit: string;
  sampleOrderId: string;
  sampleCourier: string;
};

export type OnboardingFormData = {
  workspaceName: string;
  ownerName: string;
  businessName: string;
  teamSize: string;
  salesChannel: string;
  location: string;
  businessNotes: string;
  category: BusinessCategoryId | "";
  goals: OutcomeGoalId[];
  currency: CurrencyCode;
  language: LanguageCode;
  budgetTier: BudgetTierId | "";
  dataSourceMode: DataSourceMode;
  selectedConnectors: OptionalConnectorId[];
  csvFileName: string;
  workspaceMode: WorkspaceMode;
};

export type OnboardingFieldErrors = Partial<
  Record<keyof OnboardingFormData, string>
>;

export type OnboardingStepProps = {
  data: OnboardingFormData;
  errors: OnboardingFieldErrors;
  onChange: <K extends keyof OnboardingFormData>(
    field: K,
    value: OnboardingFormData[K],
  ) => void;
};

export type OnboardingProgressProps = {
  steps: readonly OnboardingStepMeta[];
  currentStepIndex: number;
  onStepSelect: (index: number) => void;
};

export type OnboardingPreviewProps = {
  data: OnboardingFormData;
  currentStep: OnboardingStepMeta;
};

export type OnboardingCompleteStepProps = {
  data: OnboardingFormData;
  onRestart: () => void;
};

export function isCurrencyCode(value: string): value is CurrencyCode {
  return (
    value === "BDT" || value === "USD" || value === "GBP" || value === "EUR"
  );
}

export function isLanguageCode(value: string): value is LanguageCode {
  return value === "en" || value === "bn";
}
