"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { money } from "@/lib/profit-analytics.util";

const FIELDS = [
  { key: "price", label: "Selling price", initial: 1500 },
  { key: "goods", label: "Product cost", initial: 700 },
  { key: "ads", label: "Ad cost per placed order", initial: 225 },
  { key: "delivery", label: "Delivery cost", initial: 120 },
  { key: "failed", label: "Failed delivery cost", initial: 130 },
  { key: "success", label: "Delivery & payment success (%)", initial: 82.5 },
] as const;

export function ProfitSimulator() {
  const [values, setValues] = useState({
    price: 1500,
    goods: 700,
    ads: 225,
    delivery: 120,
    failed: 130,
    success: 82.5,
  });
  const rate = values.success / 100;
  const breakEven =
    rate * (values.price - values.goods - values.delivery) -
    (1 - rate) * values.failed;
  const profit = breakEven - values.ads;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profit simulator</CardTitle>
        <CardDescription>
          Explore one placed order using your own assumptions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-5 lg:grid-cols-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {FIELDS.map((field) => (
              <div key={field.key} className="flex flex-col gap-2">
                <Label htmlFor={`sim-${field.key}`}>{field.label}</Label>
                <Input
                  id={`sim-${field.key}`}
                  type="number"
                  min="0"
                  max={field.key === "success" ? 100 : undefined}
                  step={field.key === "success" ? "0.1" : "1"}
                  value={values[field.key]}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    setValues((previous) => ({
                      ...previous,
                      [field.key]: Math.max(
                        0,
                        Math.min(
                          field.key === "success" ? 100 : 100000000,
                          Number.isFinite(value) ? value : 0,
                        ),
                      ),
                    }));
                  }}
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between gap-5 rounded-xl bg-secondary p-5 lg:col-span-2">
            <div>
              <p className="text-xs text-muted-foreground">
                Estimated contribution per placed order
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums">
                {money(profit)}
              </p>
            </div>
            <div className="border-t pt-4">
              <p className="text-xs text-muted-foreground">
                Break-even ad cost per placed order
              </p>
              <p className="mt-1 text-xl font-semibold tabular-nums">
                {money(breakEven)}
              </p>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Assumes product and delivery costs only on successful paid orders,
              failed delivery cost on the rest, and ad cost on every placed
              order. Excludes overhead, taxes and other costs. A negative
              break-even means the scenario loses money before advertising.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
