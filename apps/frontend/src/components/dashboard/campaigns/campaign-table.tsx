import { ArrowUpRight } from "lucide-react";
import { CampaignMobileList } from "@/components/dashboard/campaigns/campaign-mobile-list";
import {
  ToolBrandIcon,
  resolveBrandIdFromProvider,
} from "@/components/shared/common/tool-brand-icon";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CampaignTableProps } from "@/types/campaign.type";

export function CampaignTable({ campaigns, onSelect }: CampaignTableProps) {
  return (
    <div className="min-w-0">
      <div className="border-b p-4">
        <h2 className="font-semibold">Campaign performance</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Select a campaign to inspect its available evidence.
        </p>
      </div>
      <CampaignMobileList campaigns={campaigns} onSelect={onSelect} />
      <div className="hidden px-4 pt-1 lg:block">
        <Table className="min-w-[70rem]">
          <TableHeader className="border-y border-border bg-secondary/50">
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead className="text-right">Spend</TableHead>
              <TableHead className="text-right">Reported orders</TableHead>
              <TableHead className="text-right">Reported ROAS</TableHead>
              <TableHead className="text-right">Verified ROAS</TableHead>
              <TableHead className="text-right">Contribution</TableHead>
              <TableHead>Attribution</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((campaign) => (
              <TableRow key={campaign.id} className="[&_td]:py-4">
                <TableCell className="min-w-52 font-medium">
                  {campaign.name}
                </TableCell>
                <TableCell>
                  <span className="flex items-center gap-2">
                    <ToolBrandIcon
                      brand={resolveBrandIdFromProvider(campaign.channelLabel)}
                      className="size-4"
                    />
                    {campaign.channelLabel}
                  </span>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {campaign.spendBdt}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {campaign.placedOrders}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {campaign.reportedRoas}
                </TableCell>
                <TableCell className="text-right font-semibold tabular-nums">
                  {campaign.verifiedRoas}
                </TableCell>
                <TableCell className="text-right font-semibold tabular-nums">
                  {campaign.contributionProfitBdt}
                </TableCell>
                <TableCell>Unknown</TableCell>
                <TableCell>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onSelect(campaign)}
                    aria-label={`View ${campaign.name} details`}
                  >
                    Details <ArrowUpRight />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {campaigns.length === 0 && (
        <p className="p-8 text-center text-sm text-muted-foreground">
          No campaigns match this search.
        </p>
      )}
    </div>
  );
}
