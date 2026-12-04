"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatAxisBdt, formatTooltipBdt } from "@/lib/dashboard-overview.util";
import type { RevenueProfitChartProps } from "@/types/dashboard-overview.type";

export function RevenueProfitChart({ trends }: RevenueProfitChartProps) {
  const chartData = trends.map((point) => ({ ...point }));
  const latest = trends[trends.length - 1];

  return (
    <Card className="h-full justify-between">
      <CardHeader className="pb-2">
        <div>
          <CardTitle className="text-base">
            Revenue &amp; Contribution Profit Trend
          </CardTitle>
          <CardDescription>
            Gross placed orders vs. courier-collected revenue and contribution
            profit (before fixed overhead).
          </CardDescription>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-xs bg-border"
              aria-hidden="true"
            />
            Placed Orders
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-xs bg-emerald"
              aria-hidden="true"
            />
            Verified Revenue
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-xs bg-forest"
              aria-hidden="true"
            />
            Contribution Profit
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        <div
          className="h-60 w-full rounded-xl border border-border bg-background/60 p-3"
          aria-label="Revenue and contribution profit bar chart"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              barGap={5}
              barCategoryGap="22%"
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="var(--border)"
              />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={formatAxisBdt}
                tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
              />
              <Tooltip
                cursor={{ fill: "var(--secondary)", opacity: 0.5 }}
                formatter={(value, name) => {
                  const numeric =
                    typeof value === "number" ? value : Number(value);
                  const labelMap: Record<string, string> = {
                    placedRevenue: "Placed Orders",
                    verifiedRevenue: "Verified Revenue",
                    contributionProfit: "Contribution Profit",
                  };
                  return [
                    formatTooltipBdt(Number.isFinite(numeric) ? numeric : 0),
                    labelMap[String(name)] ?? String(name),
                  ];
                }}
                contentStyle={{
                  backgroundColor: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: "0.75rem",
                  fontSize: "0.75rem",
                  color: "var(--ink)",
                }}
              />
              <Bar
                dataKey="placedRevenue"
                fill="var(--border)"
                radius={[5, 5, 0, 0]}
                maxBarSize={22}
              />
              <Bar
                dataKey="verifiedRevenue"
                fill="var(--chart-1)"
                radius={[5, 5, 0, 0]}
                maxBarSize={22}
              />
              <Bar
                dataKey="contributionProfit"
                fill="var(--chart-2)"
                radius={[5, 5, 0, 0]}
                maxBarSize={22}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {latest ? (
          <div className="grid grid-cols-1 gap-2 rounded-xl border border-border/80 bg-secondary/55 px-3 py-2.5 text-xs sm:grid-cols-3">
            <div>
              <p className="text-[11px] text-muted-foreground">
                Latest Placed ({latest.label})
              </p>
              <p className="font-semibold text-ink tabular-nums">
                {formatTooltipBdt(latest.placedRevenue)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground">
                Verified Collected
              </p>
              <p className="font-semibold text-emerald tabular-nums">
                {formatTooltipBdt(latest.verifiedRevenue)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground">
                Contribution Profit
              </p>
              <p className="font-semibold text-ink tabular-nums">
                {formatTooltipBdt(latest.contributionProfit)}
              </p>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
