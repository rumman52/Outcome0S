import { IntegrationsWorkspace } from "@/components/dashboard/integrations/integrations-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";

export default function IntegrationsPage() {
  return (
    <DashboardContent className="gap-5 py-5">
      <DashboardPageHeader
        title="Integrations"
        description="Bring your marketing, commerce, and delivery data together to understand outcomes."
      />
      <IntegrationsWorkspace />
    </DashboardContent>
  );
}
