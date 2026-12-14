"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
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
import type { AnalyticsTableProps } from "@/types/profit-analytics.type";

export function ProfitComparison({ entries, dimension }: AnalyticsTableProps) {
  const data = [...new Set(entries.map((entry) => entry[dimension]))].map(
    (name) => ({
      name,
      profit: profitTotals(entries.filter((entry) => entry[dimension] === name))
        .profit,
    }),
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {dimension === "product"
            ? "Product contribution"
            : "Campaign contribution"}
        </CardTitle>
        <CardDescription>
          Illustrative allocated profit by {dimension}.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="h-64"
          role="img"
          aria-label={data
            .map((item) => `${item.name}: ${money(item.profit)}`)
            .join(", ")}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 0, right: 15, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                horizontal={false}
                stroke="var(--border)"
                strokeDasharray="3 3"
              />
              <XAxis
                type="number"
                tickFormatter={axisMoney}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={105}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
              />
              <Tooltip
                formatter={(value) => [money(Number(value)), "Contribution"]}
              />
              <Bar dataKey="profit" radius={[0, 4, 4, 0]} maxBarSize={20}>
                {data.map((item) => (
                  <Cell
                    key={item.name}
                    fill={
                      item.profit < 0 ? "var(--destructive)" : "var(--chart-1)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
