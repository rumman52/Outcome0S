import { ArrowRight, Lightbulb, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GROWTH_WORKSPACES } from "@/mocks/growth-studio.mock";
import type { GrowthViewProps } from "@/types/growth-studio.type";

export function GrowthOverview({ onNavigate }: GrowthViewProps) {
  return (
    <div className="flex flex-col gap-6">
      <section className="overflow-hidden rounded-2xl bg-forest text-light">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.8fr] lg:p-10">
          <div className="flex max-w-xl flex-col items-start gap-4">
            <span className="flex items-center gap-2 text-sm font-medium text-mint">
              <Sparkles className="size-4" /> Your growth workspace
            </span>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Make the next move a thoughtful one.
            </h2>
            <p className="max-w-md text-sm leading-6 text-light/75">
              Bring research, strategy and creative ideas together in one place,
              then design a test worth learning from.
            </p>
            <Button variant="accent" onClick={() => onNavigate("strategy")}>
              Create growth plan <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
          <div className="rounded-xl border border-light/15 bg-light/5 p-5">
            <p className="text-sm text-mint">From idea to action</p>
            <p className="mt-3 text-xl font-medium">
              A clearer path for your next campaign
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2 text-xs text-light/75">
              <div className="border-t border-mint/50 pt-3">
                Understand
                <br />
                <strong className="text-light">the market</strong>
              </div>
              <div className="border-t border-mint/50 pt-3">
                Shape
                <br />
                <strong className="text-light">the message</strong>
              </div>
              <div className="border-t border-mint/50 pt-3">
                Test
                <br />
                <strong className="text-light">the idea</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Explore your workspace</h2>
          <p className="text-sm text-muted-foreground">
            Four connected spaces for moving an idea forward.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {GROWTH_WORKSPACES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="group flex min-h-40 flex-col items-start rounded-xl border bg-card p-5 text-left transition-colors hover:border-emerald focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className="text-xs font-medium text-muted-foreground">
                {item.number}
              </span>
              <span className="mt-5 font-semibold">{item.title}</span>
              <span className="mt-1 text-sm leading-5 text-muted-foreground">
                {item.description}
              </span>
              <ArrowRight className="mt-4 size-4 text-emerald" />
            </button>
          ))}
        </div>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Recent growth project</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Your current working idea
              </p>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs">
              Active draft
            </span>
          </div>
          <div className="mt-5 border-t pt-4">
            <p className="font-medium">Everyday Linen launch</p>
            <p className="mt-1 text-sm text-muted-foreground">
              First-purchase strategy · Facebook and Instagram
            </p>
            <Button
              variant="link"
              className="mt-2 h-auto p-0"
              onClick={() => onNavigate("strategy")}
            >
              Continue planning <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </section>
        <section className="rounded-xl border bg-mint/25 p-5">
          <div className="flex items-center gap-2">
            <Lightbulb className="size-4 text-emerald" />
            <h2 className="font-semibold">Opportunity to explore</h2>
          </div>
          <p className="mt-4 font-medium">Test comfort-led messaging</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Explore whether everyday comfort is a stronger angle than a
            discount-led message for new shoppers.
          </p>
          <Button
            variant="link"
            className="mt-3 h-auto p-0"
            onClick={() => onNavigate("experiments")}
          >
            View experiment <ArrowRight data-icon="inline-end" />
          </Button>
        </section>
      </div>
    </div>
  );
}
