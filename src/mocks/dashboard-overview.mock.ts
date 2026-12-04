import { BASE_30D_SNAPSHOT } from "@/mocks/dashboard-overview-data.mock";
import type {
  IntegrationFreshnessItem,
  MissingEvidenceWarning,
  OverviewDateRange,
  OverviewSnapshot,
  OverviewSourceFilter,
} from "@/types/dashboard-overview.type";

export const OVERVIEW_DATE_OPTIONS: readonly {
  value: OverviewDateRange;
  label: string;
}[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
];

export const OVERVIEW_SOURCE_OPTIONS: readonly {
  value: OverviewSourceFilter;
  label: string;
}[] = [
  { value: "all", label: "All sources" },
  { value: "meta", label: "Meta Ads" },
  { value: "google", label: "Google Ads" },
  { value: "whatsapp", label: "WhatsApp & Messenger" },
  { value: "organic", label: "Organic / Direct" },
];

export const INTEGRATION_HEALTH_ITEMS: readonly IntegrationFreshnessItem[] = [
  {
    id: "meta-ads",
    name: "Meta Ads",
    category: "Ad spend",
    status: "healthy",
    lastSynced: "4m ago",
    recordsCount: "14 active ad sets",
  },
  {
    id: "shopify",
    name: "Shopify Store",
    category: "Order ledger",
    status: "healthy",
    lastSynced: "2m ago",
    recordsCount: "1,840 orders",
  },
  {
    id: "steadfast",
    name: "Steadfast Courier",
    category: "COD settlement",
    status: "healthy",
    lastSynced: "11m ago",
    recordsCount: "1,120 parcels",
  },
  {
    id: "pathao",
    name: "Pathao Courier",
    category: "POD & RTO",
    status: "warning",
    lastSynced: "42m ago",
    recordsCount: "14 PODs pending",
  },
  {
    id: "redx",
    name: "RedX Logistics",
    category: "COD settlement",
    status: "healthy",
    lastSynced: "18m ago",
    recordsCount: "240 parcels",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    category: "Social commerce",
    status: "healthy",
    lastSynced: "6m ago",
    recordsCount: "312 threads",
  },
];

export const MISSING_EVIDENCE_WARNINGS: readonly MissingEvidenceWarning[] = [
  {
    id: "warn-1",
    title: "14 Pathao parcels awaiting POD signature",
    detail:
      "৳23,400 in delivered claims cannot move to Verified Revenue until courier settlement CSV arrives.",
    severity: "pending",
    affectedOrders: 14,
    href: "/dashboard/outcomes",
  },
  {
    id: "warn-2",
    title: "3 Meta conversions conflict with RedX RTO",
    detail:
      "Pixel fired purchase on checkout, but parcels were returned to Chattogram hub.",
    severity: "rejected",
    affectedOrders: 3,
    href: "/dashboard/outcomes",
  },
];

function scaleCurrencyBdt(amount: number): string {
  return `৳${amount.toLocaleString("en-IN")}`;
}

export function getOverviewSnapshot(
  dateRange: OverviewDateRange,
  source: OverviewSourceFilter,
): OverviewSnapshot {
  if (dateRange === "30d" && source === "all") {
    return BASE_30D_SNAPSHOT;
  }

  const dateFactor = dateRange === "7d" ? 0.25 : dateRange === "90d" ? 2.85 : 1;
  const sourceFactor =
    source === "all"
      ? 1
      : source === "meta"
        ? 0.67
        : source === "google"
          ? 0.18
          : source === "whatsapp"
            ? 0.1
            : 0.05;

  const factor = dateFactor * sourceFactor;
  const placedOrders = Math.max(12, Math.round(1840 * factor));
  const dispatchedOrders = Math.max(11, Math.round(1790 * factor));
  const verifiedOrders = Math.max(9, Math.round(1518 * factor));
  const placedAmount = Math.round(2760000 * factor);
  const verifiedAmount = Math.round(2277000 * factor);
  const adSpend = source === "organic" ? 0 : Math.round(414000 * factor);
  const cogsAndLogistics = Math.round(1338000 * factor);
  const profit = Math.max(0, verifiedAmount - adSpend - cogsAndLogistics);
  const marginPct =
    verifiedAmount > 0 ? ((profit / verifiedAmount) * 100).toFixed(1) : "0.0";
  const deliveryRate = Number(
    ((verifiedOrders / placedOrders) * 100).toFixed(1),
  );
  const verifiedRoas =
    adSpend > 0 ? `${(verifiedAmount / adSpend).toFixed(2)}x` : "Organic";
  const reportedRoas =
    adSpend > 0 ? `${(placedAmount / adSpend).toFixed(2)}x` : "Organic";

  const filteredCampaigns =
    source === "all" || source === "organic"
      ? BASE_30D_SNAPSHOT.campaigns
      : BASE_30D_SNAPSHOT.campaigns.filter((c) => c.source === source);

  const filteredOutcomes =
    source === "all"
      ? BASE_30D_SNAPSHOT.recentOutcomes
      : BASE_30D_SNAPSHOT.recentOutcomes.filter((o) =>
          o.sourceLabel.toLowerCase().includes(source),
        );

  return {
    ...BASE_30D_SNAPSHOT,
    kpis: [
      {
        ...BASE_30D_SNAPSHOT.kpis[0],
        value: scaleCurrencyBdt(verifiedAmount),
        contextLine: `Gross placed: ${scaleCurrencyBdt(placedAmount)}`,
        subValue: `${scaleCurrencyBdt(placedAmount - verifiedAmount)} excluded (RTO & unpaid)`,
      },
      {
        ...BASE_30D_SNAPSHOT.kpis[1],
        value: scaleCurrencyBdt(profit),
        delta: `${marginPct}% net margin`,
        subValue: `COGS & logistics: ${scaleCurrencyBdt(cogsAndLogistics)}`,
      },
      {
        ...BASE_30D_SNAPSHOT.kpis[2],
        value: scaleCurrencyBdt(adSpend),
        delta:
          adSpend > 0 ? `${verifiedRoas} Verified ROAS` : "Zero paid spend",
        contextLine:
          adSpend > 0
            ? `Reported ROAS was ${reportedRoas}`
            : "Direct & SEO orders",
      },
      {
        ...BASE_30D_SNAPSHOT.kpis[3],
        value: verifiedOrders.toLocaleString("en-IN"),
        delta: `${deliveryRate}% verified`,
        contextLine: `Out of ${placedOrders.toLocaleString("en-IN")} placed orders`,
        subValue: `${placedOrders - verifiedOrders} cancelled or returned to hub`,
      },
    ],
    trends: BASE_30D_SNAPSHOT.trends.map((point, index) => ({
      label:
        dateRange === "7d"
          ? `D${index * 2 + 1}`
          : dateRange === "90d"
            ? `M${index + 1}`
            : point.label,
      placedRevenue: Math.round(point.placedRevenue * factor),
      verifiedRevenue: Math.round(point.verifiedRevenue * factor),
      contributionProfit: Math.round(point.contributionProfit * factor),
    })),
    funnel: [
      {
        ...BASE_30D_SNAPSHOT.funnel[0],
        count: placedOrders,
        amountBdt: scaleCurrencyBdt(placedAmount),
      },
      {
        ...BASE_30D_SNAPSHOT.funnel[1],
        count: dispatchedOrders,
        amountBdt: scaleCurrencyBdt(Math.round(2685000 * factor)),
      },
      {
        ...BASE_30D_SNAPSHOT.funnel[2],
        count: verifiedOrders,
        amountBdt: scaleCurrencyBdt(verifiedAmount),
        sharePercent: deliveryRate,
      },
      {
        ...BASE_30D_SNAPSHOT.funnel[3],
        count: verifiedOrders,
        amountBdt: scaleCurrencyBdt(profit),
        sharePercent: Number(marginPct),
      },
    ],
    deliveryHealth: {
      ...BASE_30D_SNAPSHOT.deliveryHealth,
      deliveryRate,
      leakagePreventedBdt: scaleCurrencyBdt(placedAmount - verifiedAmount),
    },
    campaigns: filteredCampaigns,
    recentOutcomes:
      filteredOutcomes.length > 0
        ? filteredOutcomes
        : BASE_30D_SNAPSHOT.recentOutcomes,
  };
}
