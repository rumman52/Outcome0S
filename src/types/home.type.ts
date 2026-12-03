export type HeroAction = {
  label: string;
  href: string;
  variant: "default" | "outline";
};

export type HeroCopy = {
  announcementLabel: string;
  announcementHref: string;
  headlinePrimary: string;
  headlineSecondary: string;
  description: string;
  primaryAction: HeroAction;
  secondaryAction: HeroAction;
  trustHighlights: readonly string[];
};

export type EvidenceStep = {
  sequence: string;
  label: string;
  timestamp: string;
};

export type EvidenceOrderFeedItem = {
  orderId: string;
  location: string;
  amountBdt: string;
  status: "verified" | "pending" | "rejected";
  statusLabel: string;
  note: string;
};

export type EvidenceRecord = {
  mastheadTitle: string;
  workspaceTag: string;
  recordCode: string;
  recordTag: string;
  statusTitle: string;
  orderSubtitle: string;
  amountBdt: string;
  currency: "BDT";
  steps: readonly EvidenceStep[];
  verifiedLabel: string;
  ruleVersion: string;
  footnote: string;
  recentOrders: readonly EvidenceOrderFeedItem[];
};

export type ProfitMetricCard = {
  id: string;
  label: string;
  value: string;
  delta: string;
  tone: "verified" | "neutral" | "rejected";
};

export type CourierSettlementRow = {
  id: string;
  courier: string;
  deliveredRate: string;
  progressPercent: number;
  settledBdt: string;
};

export type ShowcaseProfitData = {
  metrics: readonly ProfitMetricCard[];
  couriers: readonly CourierSettlementRow[];
  featuredOrderCode: string;
  featuredOrderSummary: string;
  featuredOrderAmount: string;
};

export type ChannelTruthRow = {
  id: string;
  channel: string;
  spendBdt: string;
  reportedRoas: string;
  verifiedRoas: string;
  netProfitBdt: string;
  recommendation: string;
  tone: "verified" | "pending" | "rejected";
};

export type HeroShowcaseData = {
  workspaceLabel: string;
  sampleBadge: string;
  profitView: ShowcaseProfitData;
  evidenceRecord: EvidenceRecord;
  channelsView: readonly ChannelTruthRow[];
};

export type HeroSectionProps = Readonly<{
  copy?: HeroCopy;
  showcase?: HeroShowcaseData;
}>;

export type HeroShowcaseProps = Readonly<{
  showcase: HeroShowcaseData;
}>;

export type ShowcaseProfitViewProps = Readonly<{
  data: ShowcaseProfitData;
}>;

export type EvidenceLedgerProps = Readonly<{
  record: EvidenceRecord;
}>;

export type EvidenceStepRowProps = Readonly<{
  step: EvidenceStep;
}>;

export type ShowcaseChannelsViewProps = Readonly<{
  channels: readonly ChannelTruthRow[];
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
