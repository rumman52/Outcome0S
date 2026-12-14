import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { ContractDetailProps } from "@/types/rules.type";

export function ContractDetail({ contract, onClose }: ContractDetailProps) {
  return (
    <Sheet
      open={!!contract}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetContent className="overflow-x-hidden overflow-y-auto overscroll-contain data-[side=right]:w-full sm:data-[side=right]:w-[min(100%,36rem)] sm:data-[side=right]:max-w-none">
        <SheetHeader className="shrink-0 border-b pr-14 pb-5 sm:px-6">
          <p className="text-xs font-semibold tracking-wider text-emerald uppercase">
            Contract details · {contract?.version}
          </p>
          <SheetTitle className="text-xl">{contract?.name}</SheetTitle>
          <SheetDescription>
            Illustrative terms for demonstration only. This is not a legally
            executed agreement.
          </SheetDescription>
        </SheetHeader>
        {contract && (
          <div className="min-w-0 space-y-6 px-4 pb-8 text-sm break-words sm:px-6">
            <div className="rounded-xl bg-mint-soft p-4">
              <p className="font-semibold">
                {contract.status} · {contract.outcome} outcomes
              </p>
              <p className="mt-1 text-muted-foreground">
                Owner: {contract.owner} · Effective: {contract.effective}
              </p>
            </div>
            <section>
              <h3 className="font-semibold">Parties & responsibilities</h3>
              <p className="mt-2 text-muted-foreground">
                Dhaka Thread supplies outcome evidence; the agency partner
                reviews performance and proposed terms.
              </p>
            </section>
            <section>
              <h3 className="font-semibold">Verification terms</h3>
              <p className="mt-2 text-muted-foreground">
                The applicable rule requires supporting evidence and excludes
                cancelled or invalid outcomes before finalization.
              </p>
            </section>
            <section>
              <h3 className="font-semibold">Proposed performance fee</h3>
              <p className="mt-2 text-muted-foreground">
                Illustrative proposal: 5% of eligible verified outcome value. No
                billing is performed.
              </p>
            </section>
            <section>
              <h3 className="font-semibold">Rule versions</h3>
              <p className="mt-2 text-muted-foreground">
                {contract.version} · {contract.outcome} verification criteria
              </p>
            </section>
            <section>
              <h3 className="font-semibold">Approval history</h3>
              <p className="mt-2 text-muted-foreground">
                {contract.status === "Active"
                  ? "Example review completed by workspace owner."
                  : "Awaiting review in this illustrative workspace."}
              </p>
            </section>
            <section>
              <h3 className="font-semibold">Audit activity</h3>
              <p className="mt-2 text-muted-foreground">
                Example contract version prepared by {contract.owner}. No actual
                agreement or audit record is created.
              </p>
            </section>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
