export type HeroAction = {
  label: string;
  href: string;
  variant: "accent" | "outline-dark";
};

export type HeroCopy = {
  eyebrow: string;
  headlinePrimary: string;
  headlineAccentPrefix: string;
  headlinePhrases: readonly string[];
  description: string;
  primaryAction: HeroAction;
  secondaryAction: HeroAction;
};

export type HeroHeadlineProps = {
  primary: string;
  accentPrefix: string;
  phrases: readonly string[];
};

export type EvidenceStep = {
  sequence: string;
  label: string;
  timestamp: string;
};

export type EvidenceRecord = {
  mastheadTitle: string;
  workspaceTag: string;
  recordCode: string;
  recordTag: string;
  statusTitle: string;
  orderSubtitle: string;
  currency: "BDT";
  steps: readonly EvidenceStep[];
  verifiedLabel: string;
  ruleVersion: string;
  footnote: string;
};

export type HeroSectionProps = Readonly<{
  copy?: HeroCopy;
  record?: EvidenceRecord;
}>;

export type EvidenceLedgerProps = Readonly<{
  record: EvidenceRecord;
}>;

export type EvidenceStepRowProps = Readonly<{
  step: EvidenceStep;
}>;

export function isEvidenceStep(value: unknown): value is EvidenceStep {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.sequence === "string" &&
    typeof record.label === "string" &&
    typeof record.timestamp === "string"
  );
}
