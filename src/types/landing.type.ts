export type SectionIntro = {
  eyebrow: string;
  title: string;
  description: string;
};

export type ComparisonRow = {
  label: string;
  value: string;
};

export type ProblemComparisonData = {
  eyebrow: string;
  kpiLabel: string;
  kpiValueBdt: string;
  statusLabel: string;
  rows: readonly ComparisonRow[];
  footnote: string;
};

export type ProblemSectionCopy = SectionIntro & {
  linkLabel: string;
  linkHref: string;
};

export type WorkflowStep = {
  sequence: string;
  title: string;
  description: string;
};

export type HowItWorksCopy = SectionIntro & {
  steps: readonly WorkflowStep[];
  linkLabel: string;
  linkHref: string;
};

export type OutcomeTemplateCard = {
  sequence: string;
  title: string;
  description: string;
  linkLabel: string;
  linkHref: string;
};

export type OutcomeTemplatesCopy = SectionIntro & {
  templates: readonly OutcomeTemplateCard[];
};

export type RoadmapStep = {
  id: string;
  title: string;
  description: string;
};

export type GrowthStudioCopy = SectionIntro & {
  steps: readonly RoadmapStep[];
  ctaLabel: string;
  ctaHref: string;
};

export type TrustCard = {
  id: string;
  title: string;
  description: string;
};

export type TrustSectionCopy = SectionIntro & {
  cards: readonly TrustCard[];
  linkLabel: string;
  linkHref: string;
};

export type RequestAccessCopy = SectionIntro & {
  ctaLabel: string;
  ctaHref: string;
};

export type ProblemSectionProps = Readonly<{
  copy?: ProblemSectionCopy;
  comparison?: ProblemComparisonData;
}>;

export type HowItWorksSectionProps = Readonly<{
  copy?: HowItWorksCopy;
}>;

export type OutcomeTemplatesSectionProps = Readonly<{
  copy?: OutcomeTemplatesCopy;
}>;

export type GrowthStudioSectionProps = Readonly<{
  copy?: GrowthStudioCopy;
}>;

export type TrustSectionProps = Readonly<{
  copy?: TrustSectionCopy;
}>;

export type RequestAccessSectionProps = Readonly<{
  copy?: RequestAccessCopy;
}>;

export function isWorkflowStep(value: unknown): value is WorkflowStep {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.sequence === "string" &&
    typeof record.title === "string" &&
    typeof record.description === "string"
  );
}

