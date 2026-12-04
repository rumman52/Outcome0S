export type OverviewDateRange = "7d" | "30d" | "90d";

export type OverviewSourceFilter =
  "all" | "meta" | "google" | "whatsapp" | "organic";

export type OverviewKpiMetric = {
  id: "revenue" | "profit" | "ad-spend" | "outcomes";
  label: string;
  value: string;
  delta: string;
  deltaTone: "positive" | "negative" | "neutral";
  contextLine: string;
  subValue: string;
};

export type OverviewTrendPoint = {
  label: string;
  placedRevenue: number;
  verifiedRevenue: number;
  contributionProfit: number;
};

export type VerificationFunnelStage = {
  id: string;
  label: string;
  count: number;
  amountBdt: string;
  sharePercent: number;
  note: string;
  tone: "neutral" | "pending" | "verified" | "profit";
};

export type DeliveryHealthSummary = {
  deliveryRate: number;
  rtoRate: number;
  leakagePreventedBdt: string;
  avgSettlementHours: string;
};

export type CampaignComparisonRow = {
  id: string;
  name: string;
  source: Exclude<OverviewSourceFilter, "all">;
  channelLabel: string;
  spendBdt: string;
  placedOrders: number;
  deliveryRate: number;
  reportedRoas: string;
  verifiedRoas: string;
  contributionProfitBdt: string;
  recommendation: "Scale" | "Hold" | "Watch";
};

export type ProductProfitRow = {
  id: string;
  sku: string;
  name: string;
  category: string;
  deliveredUnits: number;
  rtoRate: number;
  unitMarginBdt: string;
  netProfitBdt: string;
};

export type AiGrowthInsight = {
  id: string;
  title: string;
  summary: string;
  projectedLiftBdt: string;
  confidenceLabel: string;
  evidencePoints: readonly string[];
  actionLabel: string;
  actionHref: string;
};

export type RecentVerifiedOutcome = {
  id: string;
  orderCode: string;
  customerArea: string;
  sourceLabel: string;
  courierLabel: string;
  collectedBdt: string;
  netProfitBdt: string;
  status: "verified" | "pending" | "rejected";
  timestamp: string;
};

export type IntegrationFreshnessItem = {
  id: string;
  name: string;
  category: string;
  status: "healthy" | "warning";
  lastSynced: string;
  recordsCount: string;
};

export type MissingEvidenceWarning = {
  id: string;
  title: string;
  detail: string;
  severity: "pending" | "rejected";
  affectedOrders: number;
  href: string;
};

export type OverviewSnapshot = {
  kpis: readonly OverviewKpiMetric[];
  trends: readonly OverviewTrendPoint[];
  funnel: readonly VerificationFunnelStage[];
  deliveryHealth: DeliveryHealthSummary;
  campaigns: readonly CampaignComparisonRow[];
  products: readonly ProductProfitRow[];
  aiInsight: AiGrowthInsight;
  recentOutcomes: readonly RecentVerifiedOutcome[];
};

export type OverviewKpiGridProps = {
  kpis: readonly OverviewKpiMetric[];
  trends: readonly OverviewTrendPoint[];
};

export type ContributionProfitHeroCardProps = {
  metric: OverviewKpiMetric;
  trends: readonly OverviewTrendPoint[];
};

export type OverviewFilterBarProps = {
  dateRange: OverviewDateRange;
  source: OverviewSourceFilter;
  onDateRangeChange: (value: OverviewDateRange) => void;
  onSourceChange: (value: OverviewSourceFilter) => void;
};

export type RevenueProfitChartProps = {
  trends: readonly OverviewTrendPoint[];
};

export type VerificationFunnelCardProps = {
  stages: readonly VerificationFunnelStage[];
  deliveryHealth: DeliveryHealthSummary;
};

export type AiGrowthInsightCardProps = {
  insight: AiGrowthInsight;
};

export type CampaignComparisonCardProps = {
  campaigns: readonly CampaignComparisonRow[];
};

export type ProductProfitabilityCardProps = {
  products: readonly ProductProfitRow[];
};

export type RecentOutcomesCardProps = {
  outcomes: readonly RecentVerifiedOutcome[];
};

export type IntegrationHealthCardProps = {
  integrations: readonly IntegrationFreshnessItem[];
  warnings: readonly MissingEvidenceWarning[];
};
