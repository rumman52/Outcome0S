export type MarketingNavItem = {
  id: string;
  label: string;
  href: string;
};

export type MarketingAuthLinks = {
  signIn: {
    label: string;
    href: string;
  };
  requestAccess: {
    label: string;
    href: string;
  };
};

export type HeroAction = {
  label: string;
  href: string;
  variant: "accent" | "outline-dark";
};

export type HeroValueProposition = {
  eyebrow: string;
  headlinePrimary: string;
  headlineAccent: string;
  description: string;
  primaryAction: HeroAction;
  secondaryAction: HeroAction;
};

export type HeroEvidenceStep = {
  sequence: string;
  label: string;
  timestamp: string;
};

export type HeroEvidenceRecord = {
  mastheadTitle: string;
  workspaceTag: string;
  recordCode: string;
  recordTag: string;
  statusTitle: string;
  orderSubtitle: string;
  currency: "BDT";
  steps: readonly HeroEvidenceStep[];
  verifiedLabel: string;
  ruleVersion: string;
  footnote: string;
};

export type MarketingHeaderProps = Readonly<{
  navItems?: readonly MarketingNavItem[];
  signInHref?: string;
  requestAccessHref?: string;
}>;

export type MarketingMobileNavProps = Readonly<{
  navItems: readonly MarketingNavItem[];
  signInLabel: string;
  signInHref: string;
  requestAccessLabel: string;
  requestAccessHref: string;
}>;

export type MarketingHeroProps = Readonly<{
  valueProposition?: HeroValueProposition;
  evidenceRecord?: HeroEvidenceRecord;
}>;

export type HeroEvidenceLedgerProps = Readonly<{
  record: HeroEvidenceRecord;
}>;

export type HeroEvidenceStepRowProps = Readonly<{
  step: HeroEvidenceStep;
}>;

export function isMarketingNavItem(value: unknown): value is MarketingNavItem {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.label === "string" &&
    typeof record.href === "string"
  );
}

export function isHeroEvidenceStep(value: unknown): value is HeroEvidenceStep {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.sequence === "string" &&
    typeof record.label === "string" &&
    typeof record.timestamp === "string"
  );
}

