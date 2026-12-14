import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { StrategyProps } from "@/types/growth-studio.type";

export function CreativeView({ plan }: StrategyProps) {
  const [copy, setCopy] = useState(
    "Made for the moments you wear on repeat. Meet your new everyday linen set.",
  );
  const [variant, setVariant] = useState("Comfort");
  const [approved, setApproved] = useState(false);
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
      <section className="rounded-xl border bg-card p-5 sm:p-6">
        <p className="text-sm text-emerald">Creative brief</p>
        <h2 className="mt-2 text-xl font-semibold">
          Find the message that fits
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {plan.product} · {plan.platform} · {plan.audience}
        </p>
        <div className="mt-6">
          <p className="text-sm font-medium">Creative angle</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["Comfort", "Versatility", "First order"].map((item) => (
              <Button
                key={item}
                size="sm"
                variant={variant === item ? "default" : "outline"}
                aria-pressed={variant === item}
                onClick={() => {
                  setVariant(item);
                  setApproved(false);
                }}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
        <label className="mt-6 flex flex-col gap-2 text-sm font-medium">
          Ad copy concept
          <Textarea
            value={copy}
            onChange={(event) => {
              setCopy(event.target.value);
              setApproved(false);
            }}
          />
        </label>
        <div className="mt-5 rounded-lg bg-muted p-4 text-sm">
          <p className="font-medium">Headline ideas</p>
          <p className="mt-2 text-muted-foreground">
            Comfort, made for every day
            <br />
            One set, more ways to wear it
            <br />
            Meet your new daily favorite
          </p>
        </div>
        <Button className="mt-5" onClick={() => setApproved(true)}>
          Approve draft for review
        </Button>
        {approved && (
          <p role="status" className="mt-3 text-sm text-emerald">
            Draft marked for review in this session. Nothing has been published.
          </p>
        )}
      </section>
      <aside className="rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Creative preview</h3>
          <span className="text-xs text-muted-foreground">
            Facebook feed · Draft
          </span>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border">
          <div className="flex items-center gap-3 p-4">
            <div className="grid size-9 place-items-center rounded-full bg-forest text-xs font-bold text-light">
              DT
            </div>
            <div>
              <p className="text-sm font-semibold">Dhaka Thread</p>
              <p className="text-xs text-muted-foreground">Sponsored preview</p>
            </div>
          </div>
          <p className="px-4 pb-4 text-sm">{copy}</p>
          <div className="flex min-h-56 flex-col justify-end bg-mint p-6 text-forest">
            <p className="text-sm">Everyday Linen Set</p>
            <p className="mt-2 max-w-60 text-3xl font-semibold tracking-tight">
              Comfort looks good on you.
            </p>
            <p className="mt-3 text-sm">{variant} collection</p>
          </div>
          <div className="bg-muted p-4">
            <p className="text-sm font-semibold">Made for your everyday</p>
            <p className="text-xs text-muted-foreground">
              Discover the collection
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Concept preview only. No advertisement will be created or sent.
        </p>
      </aside>
    </div>
  );
}
