import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CampaignComparisonRow } from "@/types/dashboard-overview.type";

type CampaignComparisonCardProps = {
  campaigns: readonly CampaignComparisonRow[];
};

const RECOMMENDATION_BADGE = {
  Scale: "verified",
  Hold: "neutral",
  Watch: "pending",
} as const;

export function CampaignComparisonCard({
  campaigns,
}: CampaignComparisonCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base">Campaign Comparison</CardTitle>
            <CardDescription>
              Reported platform ROAS vs. verified cash-collected ROAS and net
              profit.
            </CardDescription>
          </div>
          <LinkButton href="/dashboard/campaigns" variant="outline" size="xs">
            All campaigns
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </LinkButton>
        </div>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-[11px] font-semibold text-muted-foreground">
                <th className="py-2 pr-3 font-semibold">Campaign</th>
                <th className="px-2 py-2 text-right font-semibold">Spend</th>
                <th className="px-2 py-2 text-right font-semibold">Deliv.</th>
                <th className="px-2 py-2 text-right font-semibold">
                  Rep. ROAS
                </th>
                <th className="px-2 py-2 text-right font-semibold">
                  Ver. ROAS
                </th>
                <th className="px-2 py-2 text-right font-semibold">
                  Net Profit
                </th>
                <th className="py-2 pl-2 text-right font-semibold">Signal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-secondary/40">
                  <td className="py-2.5 pr-3">
                    <p className="font-medium text-ink">{campaign.name}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {campaign.channelLabel} ·{" "}
                      <span className="tabular-nums">
                        {campaign.placedOrders} orders
                      </span>
                    </p>
                  </td>
                  <td className="px-2 py-2.5 text-right font-medium text-ink tabular-nums">
                    {campaign.spendBdt}
                  </td>
                  <td className="px-2 py-2.5 text-right text-ink tabular-nums">
                    {campaign.deliveryRate}%
                  </td>
                  <td className="px-2 py-2.5 text-right text-muted-foreground line-through tabular-nums">
                    {campaign.reportedRoas}
                  </td>
                  <td className="px-2 py-2.5 text-right font-semibold text-emerald tabular-nums">
                    {campaign.verifiedRoas}
                  </td>
                  <td className="px-2 py-2.5 text-right font-semibold text-ink tabular-nums">
                    {campaign.contributionProfitBdt}
                  </td>
                  <td className="py-2.5 pl-2 text-right">
                    <Badge
                      variant={RECOMMENDATION_BADGE[campaign.recommendation]}
                    >
                      {campaign.recommendation}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
