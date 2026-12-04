"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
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
import { axisMoney, money, profitTotals } from "@/lib/profit-analytics.util";
import type { AnalyticsDataProps } from "@/types/profit-analytics.type";

export function ProfitTrend({ entries }: AnalyticsDataProps) {
  const data = [...new Set(entries.map((entry) => entry.week))].map((week) => {
    const t = profitTotals(entries.filter((entry) => entry.week === week));
    return {
      week,
      Revenue: t.revenue,
      Costs: t.revenue - t.profit,
      Contribution: t.profit,
    };
  });
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profit over time</CardTitle>
        <CardDescription>
          Collected revenue, variable costs and contribution.
        </CardDescription>
        <div className="flex flex-wrap gap-4 pt-2 text-xs text-muted-foreground">
          <span>● Revenue</span>
          <span className="text-emerald">● Costs</span>
          <span className="text-foreground">● Contribution</span>
        </div>
      </CardHeader>
      <CardContent>
        <div
          className="h-64"
          role="img"
          aria-label="Weekly revenue, variable costs and contribution profit. Values are available in the tooltip."
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ left: 0, right: 12, top: 10, bottom: 0 }}
            >
              <CartesianGrid
                vertical={false}
                stroke="var(--border)"
                strokeDasharray="3 3"
              />
              <XAxis
                dataKey="week"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              />
              <YAxis
                tickFormatter={axisMoney}
                width={55}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
              />
              <Tooltip formatter={(value) => money(Number(value))} />
              <Line
                type="monotone"
                dataKey="Revenue"
                stroke="var(--chart-3)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="Costs"
                stroke="var(--chart-1)"
                strokeDasharray="4 3"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="Contribution"
                stroke="var(--chart-2)"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
