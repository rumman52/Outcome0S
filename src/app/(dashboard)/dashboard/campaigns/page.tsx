import { CampaignsWorkspace } from "@/components/dashboard/campaigns/campaigns-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";

export default function CampaignsPage() {
  return (
    <DashboardContent className="gap-5 py-5">
      <CampaignsWorkspace />
    </DashboardContent>
  );
}
