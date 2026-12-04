"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { money, profitTotals } from "@/lib/profit-analytics.util";
import type { AnalyticsDataProps } from "@/types/profit-analytics.type";

export function CostComposition({ entries }: AnalyticsDataProps) {
  const t = profitTotals(entries);
  const data = [
    { name: "Goods", value: t.goods, color: "var(--chart-2)" },
    { name: "Advertising", value: t.ads, color: "var(--chart-1)" },
    { name: "Courier & COD", value: t.delivery, color: "var(--chart-3)" },
    { name: "Returns", value: t.returns, color: "var(--chart-5)" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Where costs go</CardTitle>
        <CardDescription>Composition of variable costs.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-4">
        <div
          className="h-48 min-w-44 flex-1"
          role="img"
          aria-label={data
            .map((item) => `${item.name}: ${money(item.value)}`)
            .join(", ")}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius="60%"
                outerRadius="85%"
                paddingAngle={2}
              >
                {data.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => money(Number(value))} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex min-w-40 flex-1 flex-col gap-3">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 text-xs"
            >
              <span className="flex items-center gap-2 text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </span>
              <span className="font-semibold tabular-nums">
                {money(item.value)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
