import { ArrowUpRight } from "lucide-react";

import {
  ToolBrandIcon,
  resolveBrandIdFromProvider,
} from "@/components/shared/common/tool-brand-icon";
import { Button } from "@/components/ui/button";
import type { CampaignTableProps } from "@/types/campaign.type";

export function CampaignMobileList({
  campaigns,
  onSelect,
}: CampaignTableProps) {
  return (
    <div className="divide-y divide-border lg:hidden">
      {campaigns.map((campaign) => (
        <article key={campaign.id} className="flex min-w-0 flex-col gap-4 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold break-words">
                {campaign.name}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <ToolBrandIcon
                  brand={resolveBrandIdFromProvider(campaign.channelLabel)}
                  className="size-3.5 shrink-0"
                />
                {campaign.channelLabel}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSelect(campaign)}
              aria-label={`View ${campaign.name} details`}
            >
              Details <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
          <dl className="grid grid-cols-2 gap-x-3 gap-y-3 text-xs min-[400px]:grid-cols-3">
            {[
              ["Spend", campaign.spendBdt],
              ["Reported orders", String(campaign.placedOrders)],
              ["Reported ROAS", campaign.reportedRoas],
              ["Verified ROAS", campaign.verifiedRoas],
              ["Contribution", campaign.contributionProfitBdt],
              ["Attribution", "Unknown"],
            ].map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}
