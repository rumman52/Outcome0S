export type BillingCadence = "monthly" | "annual";

export type PricingPlanId = "starter" | "growth" | "agency";

export type PricingAnchorLink = {
  id: string;
  label: string;
  href: string;
};

export type PricingHeroCopy = {
  eyebrow: string;
  headlinePrimary: string;
  headlineAccent: string;
  description: string;
  prototypeNotice: string;
  anchors: readonly PricingAnchorLink[];
};

export type PricingPlan = {
  id: PricingPlanId;
  name: string;
  tagline: string;
  badgeLabel?: string;
  highlighted?: boolean;
  monthlyBdt: string;
  annualBdtPerMonth: string;
  annualTotalBdt: string;
  cadenceNoteMonthly: string;
  cadenceNoteAnnual: string;
  workspacesLimit: string;
  outcomesLimit: string;
  aiAllowance: string;
  seatsLimit: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
};

export type PricingComparisonCell = string | boolean;

export type PricingComparisonRow = {
  id: string;
  feature: string;
  note?: string;
  starter: PricingComparisonCell;
  growth: PricingComparisonCell;
  agency: PricingComparisonCell;
};

export type PricingComparisonCategory = {
  id: string;
  title: string;
  rows: readonly PricingComparisonRow[];
};

export type UsageConcept = {
  id: string;
  eyebrow: string;
  title: string;
  metricExample: string;
  description: string;
  policyNote: string;
};

export type PricingFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type PricingSectionHeader = {
  eyebrow: string;
  title: string;
  description: string;
};

export type BillingPlansProps = {
  plans?: readonly PricingPlan[];
};

export type PlanCardProps = {
  plan: PricingPlan;
  cadence: BillingCadence;
};

export type PlanComparisonProps = {
  categories?: readonly PricingComparisonCategory[];
};

export type PricingFaqProps = {
  items?: readonly PricingFaqItem[];
};
