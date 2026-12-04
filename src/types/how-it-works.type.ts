export type HowItWorksStageNumber =
  "01" | "02" | "03" | "04" | "05" | "06" | "07";

export type StageAnchor = {
  id: string;
  number: HowItWorksStageNumber;
  label: string;
  href: string;
};

export type PipelinePhaseSummary = {
  id: string;
  phase: string;
  stages: string;
  metric: string;
  detail: string;
};

export type HowItWorksHeroCopy = {
  eyebrow: string;
  headlinePrimary: string;
  headlineAccent: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  anchors: readonly StageAnchor[];
  summaryTitle: string;
  summaryBadge: string;
  phases: readonly PipelinePhaseSummary[];
};

export type IngestModeId = "csv" | "demo" | "connectors";

export type CsvPreviewRow = {
  orderId: string;
  customerZone: string;
  codAmount: string;
  courier: string;
  status: string;
};

export type ConnectorPreviewItem = {
  id: string;
  name: string;
  category: string;
  status: string;
};

export type IngestModePreview = {
  id: IngestModeId;
  tabLabel: string;
  headline: string;
  helperText: string;
  badgeText: string;
  csvRows?: readonly CsvPreviewRow[];
  demoMetrics?: readonly { label: string; value: string }[];
  connectors?: readonly ConnectorPreviewItem[];
};

export type RuleCriterion = {
  id: string;
  label: string;
  value: string;
  tone: "verified" | "rejected" | "neutral";
};

export type EvidenceSourceCard = {
  id: string;
  step: string;
  source: string;
  timestamp: string;
  summary: string;
  reference: string;
};

export type VerificationRecordRow = {
  id: string;
  orderCode: string;
  channel: string;
  amount: string;
  status: "verified" | "pending" | "rejected";
  statusLabel: string;
  evidenceNote: string;
};

export type ProfitWaterfallRow = {
  id: string;
  label: string;
  amount: string;
  sharePercent: number;
  kind: "reported" | "positive" | "deduction" | "net";
  note: string;
};

export type AiRecommendationData = {
  badgeLabel: string;
  title: string;
  observation: string;
  evidenceCitations: readonly string[];
  proposedAction: string;
  projectedImpact: string;
};

export type ProposalDecision = "pending" | "approved" | "held";

export type ApprovalProposalItem = {
  id: string;
  title: string;
  scope: string;
  expectedImpact: string;
  riskNote: string;
  defaultState: ProposalDecision;
};
