import { STAGE_COPY } from "@/constants/how-it-works.constant";
import { cn } from "@/lib/utils";
import { PROFIT_WATERFALL_MOCK } from "@/mocks/how-it-works.mock";

export function ProfitBreakdown() {
  const { stage5 } = STAGE_COPY;

  return (
    <section
      id="stage-5"
      aria-labelledby="stage-5-heading"
      className="w-full bg-forest py-16 text-light lg:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-mint">
              {stage5.eyebrow}
            </p>
            <h2
              id="stage-5-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-light sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
            >
              {stage5.title}
            </h2>
            <p className="text-base leading-relaxed text-sage-border">
              {stage5.description}
            </p>

            <div className="mt-2 grid grid-cols-1 gap-3 rounded-[0.875rem] border border-pine bg-forest-surface p-4 sm:grid-cols-2">
              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-sage-border">
                  Platform Reported ROAS
                </p>
                <p className="mt-1 font-heading text-2xl font-semibold tabular-nums text-sage-border line-through">
                  4.20x
                </p>
              </div>
              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-mint">
                  Verified True ROAS
                </p>
                <p className="mt-1 font-heading text-2xl font-semibold tabular-nums text-lime">
                  1.85x
                </p>
              </div>
            </div>
          </div>

          <aside
            aria-label="BDT contribution profit waterfall"
            className="flex flex-col gap-4 rounded-[1.1875rem] border border-pine bg-forest-surface p-5 sm:p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pine pb-3">
              <h3 className="text-sm font-semibold text-mint">
                BDT Contribution Profit Waterfall
              </h3>
              <span className="text-[0.625rem] font-bold tracking-[0.08em] uppercase text-sage-border">
                30-Day Sample Ledger
              </span>
            </div>

            <div className="flex flex-col gap-3.5">
              {PROFIT_WATERFALL_MOCK.map((row) => (
                <div
                  key={row.id}
                  className={cn(
                    "flex flex-col gap-1.5 rounded-lg p-3",
                    row.kind === "net"
                      ? "border border-mint/40 bg-forest-elevated"
                      : "bg-forest/50",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "min-w-0 text-sm font-semibold",
                        row.kind === "net" ? "text-mint" : "text-light",
                      )}
                    >
                      {row.label}
                    </span>
                    <span
                      className={cn(
                        "shrink-0 font-mono text-sm font-semibold tabular-nums",
                        row.kind === "net" && "text-lime",
                        row.kind === "positive" && "text-mint",
                        row.kind === "deduction" && "text-sage-border",
                        row.kind === "reported" && "text-sage-border",
                      )}
                    >
                      {row.amount}
                    </span>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-forest">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        row.kind === "reported" && "bg-pine",
                        row.kind === "positive" && "bg-mint",
                        row.kind === "deduction" && "bg-destructive/80",
                        row.kind === "net" && "bg-lime",
                      )}
                      style={{ width: `${row.sharePercent}%` }}
                    />
                  </div>

                  <p className="text-[0.6875rem] text-sage-border">
                    {row.note}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
