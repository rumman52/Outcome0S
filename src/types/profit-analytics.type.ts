export type ProfitPeriod = "30d" | "7d";
export type ProfitEntry = {
  week: string;
  product: string;
  campaign: string;
  channel: string;
  sales: number;
  revenue: number;
  goods: number;
  ads: number;
  delivery: number;
  returns: number;
};
export type ProfitTotals = {
  sales: number;
  revenue: number;
  goods: number;
  ads: number;
  delivery: number;
  returns: number;
  profit: number;
};
export type AnalyticsDataProps = { entries: readonly ProfitEntry[] };
export type AnalyticsTableProps = AnalyticsDataProps & {
  dimension: "product" | "campaign";
};
export type AnalyticsFilterProps = {
  period: ProfitPeriod;
  channel: string;
  product: string;
  campaign: string;
  onPeriodChange: (value: ProfitPeriod) => void;
  onChannelChange: (value: string) => void;
  onProductChange: (value: string) => void;
  onCampaignChange: (value: string) => void;
};
export type AnalyticsSelectProps = {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
};
