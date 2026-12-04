import { ArrowUpRight } from "lucide-react";
import { money, profitTotals } from "@/lib/profit-analytics.util";
import type { AnalyticsDataProps } from "@/types/profit-analytics.type";

export function ProfitSummary({ entries }: AnalyticsDataProps) {
  const totals = profitTotals(entries);
  const rows = [
    ["Verified revenue", totals.revenue],
    ["Cost of goods sold", -totals.goods],
    ["Advertising expenditure", -totals.ads],
    ["Courier & COD fees", -totals.delivery],
    ["Return-related costs", -totals.returns],
  ] as const;
  return (
    <section
      className="grid overflow-hidden rounded-2xl bg-forest text-light lg:grid-cols-5"
      aria-label="Contribution profit summary"
    >
      <div className="flex flex-col justify-between gap-9 p-6 sm:p-8 lg:col-span-2">
        <div>
          <div className="flex items-center gap-2 text-sm text-mint">
            <ArrowUpRight aria-hidden="true" className="size-4" /> Contribution
            profit
          </div>
          <p className="mt-4 text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
            {money(totals.profit)}
          </p>
          <p className="mt-3 text-sm text-mint">
            {totals.revenue
              ? ((totals.profit / totals.revenue) * 100).toFixed(1)
              : "0.0"}
            % contribution margin
          </p>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-sage-border">
          Revenue collected after variable costs. Fixed overhead, tax and
          financing are excluded.
        </p>
      </div>
      <div className="border-t border-pine p-6 sm:p-8 lg:col-span-3 lg:border-t-0 lg:border-l">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="flex justify-between gap-4 border-b border-pine/70 py-3 text-sm last:border-0"
          >
            <span className="text-sage-border">{label}</span>
            <span className="font-medium tabular-nums">{money(value)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
