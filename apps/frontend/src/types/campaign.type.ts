import type { CampaignComparisonRow } from "@/types/dashboard-overview.type";

export type CampaignTableProps = {
  campaigns: readonly CampaignComparisonRow[];
  onSelect: (campaign: CampaignComparisonRow) => void;
};
export type CampaignDetailProps = {
  campaign: CampaignComparisonRow | null;
  onClose: () => void;
};
export type CampaignDraftProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};
