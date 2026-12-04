import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { CampaignDetailProps } from "@/types/campaign.type";

export function CampaignDetail({ campaign, onClose }: CampaignDetailProps) {
  return (
    <Sheet
      open={campaign !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>{campaign?.name}</SheetTitle>
          <SheetDescription>
            Campaign intelligence · {campaign?.channelLabel}
          </SheetDescription>
        </SheetHeader>
        {campaign && (
          <div className="flex flex-col gap-5 px-4 pb-6">
            <div className="rounded-xl bg-forest p-5 text-primary-foreground">
              <p className="text-sm opacity-80">Observed contribution profit</p>
              <p className="mt-2 text-3xl font-semibold tabular-nums">
                {campaign.contributionProfitBdt}
              </p>
              <p className="mt-2 text-xs opacity-80">Before fixed overhead</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Advertising spend", campaign.spendBdt],
                ["Reported orders", String(campaign.placedOrders)],
                ["Reported ROAS", campaign.reportedRoas],
                ["Verified ROAS", campaign.verifiedRoas],
                ["Delivery rate", `${campaign.deliveryRate}%`],
                ["Attribution confidence", "Unknown"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border p-4">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="mt-2 text-lg font-semibold tabular-nums">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border p-4">
              <h3 className="font-semibold">Evidence and limitations</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                The overview provides aggregate campaign figures. Matched
                outcomes, individual attribution evidence, returns and creative
                assets are not available for this record.
              </p>
            </div>
            <div className="rounded-xl bg-muted p-4">
              <h3 className="font-semibold">Suggested next action</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {campaign.recommendation === "Watch"
                  ? "Review delivery and return evidence before adjusting spend."
                  : "Review the underlying attribution evidence before making a budget decision."}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                A budget change requires human review.
              </p>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
