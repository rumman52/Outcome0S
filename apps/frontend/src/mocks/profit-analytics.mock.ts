import { BASE_30D_SNAPSHOT } from "@/mocks/dashboard-overview-data.mock";
import type { ProfitEntry } from "@/types/profit-analytics.type";

// These allocations illustrate a consistent cross-section; they do not represent
// observed product attribution or the Overview's individual campaign figures.
const SEGMENTS = [
  {
    product: "Handloom Panjabi",
    campaign: "Linen collection",
    channel: "Meta Ads",
    revenueShare: 0.4,
    profitShare: 0.47,
    sales: [120, 130, 140, 150],
  },
  {
    product: "Muslin Saree",
    campaign: "COD retargeting",
    channel: "Meta Ads",
    revenueShare: 0.3,
    profitShare: 0.3,
    sales: [85, 95, 100, 108],
  },
  {
    product: "Cotton Kurta",
    campaign: "Brand search",
    channel: "Google Ads",
    revenueShare: 0.2,
    profitShare: 0.25,
    sales: [90, 100, 108, 114],
  },
  {
    product: "Leather Loafer",
    campaign: "Customer broadcast",
    channel: "WhatsApp",
    revenueShare: 0.1,
    profitShare: -0.02,
    sales: [38, 42, 47, 51],
  },
] as const;

export const PROFIT_ENTRIES: readonly ProfitEntry[] =
  BASE_30D_SNAPSHOT.trends.flatMap((week, index) => {
    return SEGMENTS.map((segment) => {
      const revenue = week.verifiedRevenue * segment.revenueShare;
      const profit = week.contributionProfit * segment.profitShare;
      const cost = revenue - profit;
      return {
        week: week.label,
        product: segment.product,
        campaign: segment.campaign,
        channel: segment.channel,
        sales: segment.sales[index],
        revenue,
        goods: (cost * 1050000) / 1752000,
        ads: (cost * 414000) / 1752000,
        delivery: (cost * 180000) / 1752000,
        returns: (cost * 108000) / 1752000,
      };
    });
  });
