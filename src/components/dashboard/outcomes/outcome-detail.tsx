import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { OutcomeDetailProps } from "@/types/outcomes.type";

export function OutcomeDetail({ outcome, onClose }: OutcomeDetailProps) {
  return (
    <Sheet
      open={outcome !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetContent className="overflow-y-auto data-[side=right]:w-full data-[side=right]:sm:max-w-xl">
        {outcome && (
          <>
            <SheetHeader className="border-b border-border p-6 pr-14">
              <p className="text-xs font-medium text-muted-foreground">
                Outcome inspection · Demo data
              </p>
              <SheetTitle className="mt-1 text-xl font-semibold">
                {outcome.id}{" "}
                <span className="font-normal text-muted-foreground">
                  / {outcome.order}
                </span>
              </SheetTitle>
              <SheetDescription>
                Evidence and decision history for this outcome.
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-6 px-6 pb-8">
              <section className="rounded-xl bg-forest p-5 text-light">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-mint">
                    Verification decision
                  </span>
                  <Badge
                    variant={
                      outcome.status === "disputed" ? "pending" : outcome.status
                    }
                  >
                    {outcome.status}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-6">{outcome.explanation}</p>
                <div className="mt-4 flex gap-8 border-t border-pine pt-4 text-sm">
                  <div>
                    <p className="text-mint/75">Reported</p>
                    <p className="mt-1 font-semibold">
                      ৳{outcome.reported.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <p className="text-mint/75">Verified</p>
                    <p className="mt-1 font-semibold">
                      {outcome.verified === null
                        ? "—"
                        : `৳${outcome.verified.toLocaleString("en-IN")}`}
                    </p>
                  </div>
                </div>
              </section>
              <section>
                <h3 className="font-semibold">Verification rule</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  COD delivery · Rule v2.4. Requires a confirmed order, proof of
                  delivery and matching settlement, with returns and refunds
                  considered.
                </p>
              </section>
              <section>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-semibold">Evidence timeline</h3>
                  <span className="text-xs text-muted-foreground">
                    {outcome.order}
                  </span>
                </div>
                <ol className="mt-4 space-y-0">
                  {outcome.evidence.map((item) => (
                    <li
                      key={item.title}
                      className="relative border-l border-border pb-5 pl-5 last:pb-0"
                    >
                      <span className="absolute -left-1.25 top-1.5 size-2.5 rounded-full bg-emerald" />
                      <div className="flex flex-wrap justify-between gap-1">
                        <span className="text-sm font-semibold">
                          {item.title}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {item.date} · {item.state}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-5 text-muted-foreground">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
              <section className="border-t border-border pt-5">
                <h3 className="font-semibold">
                  Missing or conflicting evidence
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {outcome.issue}
                </p>
              </section>
              <section>
                <h3 className="font-semibold">Attribution status</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {outcome.attribution}
                </p>
              </section>
              <section>
                <h3 className="font-semibold">Audit history</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {outcome.audit}
                </p>
              </section>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
