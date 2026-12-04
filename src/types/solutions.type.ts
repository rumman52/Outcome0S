import type { EvidenceStep } from "@/types/home.type";

export type SolutionProfileId =
  | "ecommerce"
  | "f-commerce"
  | "agencies"
  | "services";

export type SolutionAnchorLink = {
  id: SolutionProfileId;
  label: string;
  href: string;
};

export type SolutionMatrixRow = {
  id: SolutionProfileId;
  businessType: string;
  qualifyingEvent: string;
  requiredEvidence: string;
  settlementWindow: string;
};

export type SolutionsHeroCopy = {
  eyebrow: string;
  headlinePrimary: string;
  headlineAccent: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  anchors: readonly SolutionAnchorLink[];
  matrixTitle: string;
  matrixSubtitle: string;
  matrixRows: readonly SolutionMatrixRow[];
};

export type SolutionKpiMetric = {
  label: string;
  value: string;
  note: string;
};

export type OutcomeBreakdownSegment = {
  label: string;
  sharePercent: number;
  amountBdt: string;
  tone: "verified" | "pending" | "rejected";
};

export type SolutionProfile = {
  id: SolutionProfileId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  challenge: string;
  solution: string;
  ruleVersion: string;
  recordCode: string;
  recordTitle: string;
  recordSubtitle: string;
  statusLabel: string;
  statusVariant: "verified" | "pending" | "rejected";
  kpis: readonly SolutionKpiMetric[];
  breakdownTitle: string;
  breakdownSegments: readonly OutcomeBreakdownSegment[];
  steps: readonly EvidenceStep[];
};

export type ChallengeSolutionPair = {
  id: string;
  challenge: string;
  solution: string;
};

export type CourierOrderStatus = "verified" | "pending" | "rejected";

export type CourierOrderRecord = {
  orderId: string;
  merchant: string;
  courier: string;
  amountBdt: string;
  marginBdt: string;
  statusLabel: string;
  statusVariant: CourierOrderStatus;
};

export type CommerceSolutionsCopy = {
  eyebrow: string;
  title: string;
  description: string;
  pairs: readonly ChallengeSolutionPair[];
  ledgerTitle: string;
  ledgerSubtitle: string;
  ledgerTag: string;
};

export type AgencyClientRow = {
  clientName: string;
  channel: string;
  spendBdt: string;
  reportedRoas: string;
  verifiedRoas: string;
  feeStatus: string;
  statusVariant: "verified" | "pending";
};

export type AgenciesSectionCopy = {
  eyebrow: string;
  title: string;
  description: string;
  pairs: readonly ChallengeSolutionPair[];
  portfolioTitle: string;
  portfolioSubtitle: string;
};

export type ServicesSectionCopy = {
  eyebrow: string;
  title: string;
  description: string;
  pairs: readonly ChallengeSolutionPair[];
  recordCode: string;
  recordTag: string;
  statusTitle: string;
  subtitle: string;
  verifiedLabel: string;
  ruleVersion: string;
  steps: readonly EvidenceStep[];
};

export type SolutionsHeroSectionProps = Readonly<{
  copy?: SolutionsHeroCopy;
}>;

export type SolutionsShowcaseSectionProps = Readonly<{
  profiles?: readonly SolutionProfile[];
}>;

export type SolutionsPreviewPanelProps = Readonly<{
  profile: SolutionProfile;
}>;

export type CommerceSolutionsSectionProps = Readonly<{
  copy?: CommerceSolutionsCopy;
  orders?: readonly CourierOrderRecord[];
}>;

export type AgenciesSectionProps = Readonly<{
  copy?: AgenciesSectionCopy;
  clients?: readonly AgencyClientRow[];
}>;

export type ServicesSectionProps = Readonly<{
  copy?: ServicesSectionCopy;
}>;

export function isSolutionProfile(value: unknown): value is SolutionProfile {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.tabLabel === "string" &&
    typeof record.title === "string" &&
    Array.isArray(record.kpis) &&
    Array.isArray(record.steps)
  );
}

