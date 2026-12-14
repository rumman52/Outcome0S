import type {
  BusinessCategoryOption,
  OnboardingFormData,
  OnboardingStepMeta,
  OutcomeGoalOption,
} from "@/types/onboarding.type";

export const ONBOARDING_STEPS: readonly OnboardingStepMeta[] = [
  {
    id: "welcome",
    stepNumber: 1,
    title: "Create your workspace",
    shortLabel: "Workspace",
    description:
      "Give your profit workspace a name. No technical setup or billing required.",
  },
  {
    id: "business",
    stepNumber: 2,
    title: "Tell us about your business",
    shortLabel: "Business",
    description:
      "Help OutcomeOS tailor your default labels, channels, and verification view.",
  },
  {
    id: "goals",
    stepNumber: 3,
    title: "Business category & outcome goals",
    shortLabel: "Goals",
    description:
      "Pick the model closest to how you sell and what you want to verify first.",
  },
  {
    id: "budget",
    stepNumber: 4,
    title: "Currency, language & marketing budget",
    shortLabel: "Budget",
    description:
      "Set your reporting currency and monthly ad budget for safe ROAS guardrails.",
  },
  {
    id: "sources",
    stepNumber: 5,
    title: "Connect data sources or import CSV",
    shortLabel: "Data sources",
    description:
      "Start with a simple spreadsheet or mark platforms to connect later. Nothing is forced.",
  },
  {
    id: "demo",
    stepNumber: 6,
    title: "Choose how to start",
    shortLabel: "Start mode",
    description:
      "Explore with sample merchant data or start with a clean workspace.",
  },
  {
    id: "complete",
    stepNumber: 7,
    title: "Your workspace is ready",
    shortLabel: "Complete",
    description:
      "Review your setup summary. You can adjust any setting later inside OutcomeOS.",
  },
];

export const INITIAL_ONBOARDING_DATA: OnboardingFormData = {
  workspaceName: "",
  ownerName: "",
  businessName: "",
  teamSize: "",
  salesChannel: "",
  location: "Dhaka, Bangladesh",
  businessNotes: "",
  category: "",
  goals: ["cod-profit"],
  currency: "BDT",
  language: "en",
  budgetTier: "",
  dataSourceMode: "csv",
  selectedConnectors: [],
  csvFileName: "",
  workspaceMode: "demo",
};

export const BUSINESS_CATEGORIES: readonly BusinessCategoryOption[] = [
  {
    id: "ecommerce",
    title: "E-commerce Brand",
    subtitle: "Online store selling physical products with courier delivery.",
    exampleOutcome: "Net profit after returns & ad spend",
  },
  {
    id: "f-commerce",
    title: "F-commerce & COD Seller",
    subtitle:
      "Facebook, Instagram, or WhatsApp orders settled via cash on delivery.",
    exampleOutcome: "Collected BDT cash vs. courier return rate",
  },
  {
    id: "agency",
    title: "Marketing Agency",
    subtitle:
      "Managing ad campaigns and profit reporting across client brands.",
    exampleOutcome: "Verified client ROAS & fee eligibility",
  },
  {
    id: "service",
    title: "Service & Lead-Gen",
    subtitle:
      "Clinics, salons, coaching, or B2B teams tracking booked consultations.",
    exampleOutcome: "Attended & paid appointments per campaign",
  },
];

export const OUTCOME_GOALS: readonly OutcomeGoalOption[] = [
  {
    id: "cod-profit",
    label: "Track real profit after COD returns",
    description:
      "Separate delivered & paid orders from cancelled or returned parcels.",
  },
  {
    id: "ad-roas",
    label: "See which Meta or Google ads actually pay off",
    description:
      "Compare platform-reported conversions against verified cash collected.",
  },
  {
    id: "courier-verify",
    label: "Verify courier settlements automatically",
    description:
      "Match Steadfast, Pathao, and RedX payouts against order records.",
  },
  {
    id: "client-reports",
    label: "Share clean outcome reports with partners",
    description:
      "Export audit-ready summaries without manual spreadsheet formulas.",
  },
  {
    id: "ai-guardrails",
    label: "Approve AI growth suggestions safely",
    description:
      "Review evidence-backed budget changes before anything is applied.",
  },
];
