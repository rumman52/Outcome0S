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
import { axisMoney, money, profitTotals } from "@/lib/profit-analytics.util";
import type { AnalyticsDataProps } from "@/types/profit-analytics.type";

export function WaterfallChart({ entries }: AnalyticsDataProps) {
  const t = profitTotals(entries);
  const afterGoods = t.revenue - t.goods;
  const afterAds = afterGoods - t.ads;
  const afterDelivery = afterAds - t.delivery;
  const data = [
    { label: "Revenue", range: [0, t.revenue], amount: t.revenue },
    { label: "Goods", range: [afterGoods, t.revenue], amount: -t.goods },
    { label: "Ads", range: [afterAds, afterGoods], amount: -t.ads },
    { label: "Courier", range: [afterDelivery, afterAds], amount: -t.delivery },
    { label: "Returns", range: [t.profit, afterDelivery], amount: -t.returns },
    {
      label: "Profit",
      range: [Math.min(0, t.profit), Math.max(0, t.profit)],
      amount: t.profit,
    },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>From revenue to contribution</CardTitle>
        <CardDescription>
          How variable costs reduce collected revenue.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="h-72"
          role="img"
          aria-label={`Revenue ${money(t.revenue)} less goods ${money(t.goods)}, advertising ${money(t.ads)}, courier ${money(t.delivery)}, and returns ${money(t.returns)} equals contribution ${money(t.profit)}.`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ left: 0, right: 10, top: 10, bottom: 0 }}
            >
              <CartesianGrid
                vertical={false}
                stroke="var(--border)"
                strokeDasharray="3 3"
              />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              />
              <YAxis
                tickFormatter={axisMoney}
                tickLine={false}
                axisLine={false}
                width={55}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
              />
              <Tooltip
                formatter={(_value, _name, item) => [
                  money(Number(item.payload.amount)),
                  "Amount",
                ]}
              />
              <Bar
                dataKey="range"
                fill="var(--chart-1)"
                radius={[4, 4, 0, 0]}
                maxBarSize={44}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
