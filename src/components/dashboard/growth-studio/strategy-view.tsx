import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { GrowthPlan, StrategyProps } from "@/types/growth-studio.type";

const FIELDS: { key: keyof GrowthPlan; label: string }[] = [
  { key: "goal", label: "Business goal" },
  { key: "product", label: "Product" },
  { key: "audience", label: "Target audience" },
  { key: "platform", label: "Marketing platform" },
  { key: "duration", label: "Campaign duration" },
  { key: "budget", label: "Budget" },
  { key: "metric", label: "Success metrics" },
];

export function StrategyView({ plan, onChange }: StrategyProps) {
  const [review, setReview] = useState(false);
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.75fr]">
      <section className="rounded-xl border bg-card p-5 sm:p-6">
        <h2 className="text-xl font-semibold">Build your strategy</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Shape the brief before deciding what to make. Changes stay in this
          session.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {FIELDS.map((field) => (
            <label
              key={field.key}
              className="flex flex-col gap-2 text-sm font-medium"
            >
              {field.label}
              <Input
                value={plan[field.key]}
                onChange={(event) => {
                  onChange(field.key, event.target.value);
                  setReview(false);
                }}
              />
            </label>
          ))}
          <label className="flex flex-col gap-2 text-sm font-medium sm:col-span-2">
            Offer and messaging
            <Textarea
              value={plan.offer}
              onChange={(event) => {
                onChange("offer", event.target.value);
                setReview(false);
              }}
            />
          </label>
        </div>
        <Button className="mt-5" onClick={() => setReview(true)}>
          Review strategy
        </Button>
        {review && (
          <p role="status" className="mt-3 text-sm text-emerald">
            Ready for review. This plan has not been published or submitted.
          </p>
        )}
      </section>
      <aside className="rounded-xl border bg-secondary/40 p-5 sm:p-6">
        <p className="text-sm font-medium text-emerald">Strategy summary</p>
        <h2 className="mt-2 text-xl font-semibold">
          {plan.goal || "Your growth goal"}
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Reach {plan.audience || "your audience"} with{" "}
          {plan.product || "your product"} on{" "}
          {plan.platform || "your chosen platform"}.
        </p>
        <div className="mt-6 border-t pt-4">
          <h3 className="font-semibold">Proposed campaign structure</h3>
          <ol className="mt-3 flex list-decimal flex-col gap-2 pl-4 text-sm text-muted-foreground">
            <li>Introduce the product and its benefits.</li>
            <li>Compare creative angles with a focused audience.</li>
            <li>Review verified outcomes against your success metric.</li>
          </ol>
        </div>
        <div className="mt-6 border-t pt-4 text-sm">
          <p>
            <strong>Duration:</strong> {plan.duration}
          </p>
          <p className="mt-2">
            <strong>Planned budget:</strong> {plan.budget}
          </p>
          <p className="mt-2">
            <strong>Measure:</strong> {plan.metric}
          </p>
        </div>
      </aside>
    </div>
  );
}
