import { ArrowUpRight } from "lucide-react";

import {
  ToolBrandIcon,
  resolveBrandIdFromProvider,
} from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CampaignComparisonCardProps } from "@/types/dashboard-overview.type";

const RECOMMENDATION_BADGE = {
  Scale: "verified",
  Hold: "neutral",
  Watch: "pending",
} as const;

export function CampaignComparisonCard({
  campaigns,
}: CampaignComparisonCardProps) {
  return (
    <Card className="h-full min-w-0">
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
        {campaigns.length === 0 && (
          <p className="py-4 text-sm text-muted-foreground">
            No campaigns for this source.
          </p>
        )}
        <div className="flex flex-col gap-2.5 md:hidden">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="flex flex-col gap-2.5 rounded-xl border border-border bg-background/60 p-3 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{campaign.name}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <ToolBrandIcon
                      brand={resolveBrandIdFromProvider(campaign.channelLabel)}
                      className="size-3"
                    />
                    {campaign.channelLabel} ·{" "}
                    <span className="tabular-nums">
                      {campaign.placedOrders} orders
                    </span>
                  </p>
                </div>
                <Badge variant={RECOMMENDATION_BADGE[campaign.recommendation]}>
                  {campaign.recommendation}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-2 border-t border-border/60 pt-2">
                <div>
                  <p className="text-[11px] text-muted-foreground">Spend</p>
                  <p className="font-medium text-ink tabular-nums">
                    {campaign.spendBdt}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Delivered</p>
                  <p className="font-medium text-ink tabular-nums">
                    {campaign.deliveryRate}%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">
                    Ver. ROAS{" "}
                    <span className="line-through">
                      {campaign.reportedRoas}
                    </span>
                  </p>
                  <p className="font-semibold text-emerald tabular-nums">
                    {campaign.verifiedRoas}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">
                    Contribution
                  </p>
                  <p className="font-semibold text-ink tabular-nums">
                    {campaign.contributionProfitBdt}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Campaign</TableHead>
                <TableHead className="text-right">Spend</TableHead>
                <TableHead className="text-right">Deliv.</TableHead>
                <TableHead className="text-right">Rep. ROAS</TableHead>
                <TableHead className="text-right">Ver. ROAS</TableHead>
                <TableHead className="text-right">Contribution</TableHead>
                <TableHead className="text-right">Signal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell>
                    <p className="font-medium text-ink">{campaign.name}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <ToolBrandIcon
                        brand={resolveBrandIdFromProvider(
                          campaign.channelLabel,
                        )}
                        className="size-3"
                      />
                      {campaign.channelLabel} ·{" "}
                      <span className="tabular-nums">
                        {campaign.placedOrders} orders
                      </span>
                    </p>
                  </TableCell>
                  <TableCell className="text-right font-medium text-ink tabular-nums">
                    {campaign.spendBdt}
                  </TableCell>
                  <TableCell className="text-right text-ink tabular-nums">
                    {campaign.deliveryRate}%
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground line-through tabular-nums">
                    {campaign.reportedRoas}
                  </TableCell>
                  <TableCell className="text-right font-semibold text-emerald tabular-nums">
                    {campaign.verifiedRoas}
                  </TableCell>
                  <TableCell className="text-right font-semibold text-ink tabular-nums">
                    {campaign.contributionProfitBdt}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={RECOMMENDATION_BADGE[campaign.recommendation]}
                    >
                      {campaign.recommendation}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
