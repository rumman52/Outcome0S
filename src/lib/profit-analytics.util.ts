import type { ProfitEntry, ProfitTotals } from "@/types/profit-analytics.type";

export function profitOf(entry: ProfitEntry): number {
  return (
    entry.revenue - entry.goods - entry.ads - entry.delivery - entry.returns
  );
}

export function profitTotals(entries: readonly ProfitEntry[]): ProfitTotals {
  return entries.reduce(
    (sum, entry) => ({
      sales: sum.sales + entry.sales,
      revenue: sum.revenue + entry.revenue,
      goods: sum.goods + entry.goods,
      ads: sum.ads + entry.ads,
      delivery: sum.delivery + entry.delivery,
      returns: sum.returns + entry.returns,
      profit: sum.profit + profitOf(entry),
    }),
    {
      sales: 0,
      revenue: 0,
      goods: 0,
      ads: 0,
      delivery: 0,
      returns: 0,
      profit: 0,
    },
  );
}

export function money(value: number): string {
  return `${value < 0 ? "−" : ""}৳${Math.round(Math.abs(value)).toLocaleString("en-IN")}`;
}

export function axisMoney(value: number): string {
  return `${value < 0 ? "−" : ""}৳${(Math.abs(value) / 100000).toFixed(1)}L`;
}
