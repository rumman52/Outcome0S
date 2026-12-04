import { AnalyticsWorkspace } from "@/components/dashboard/analytics/analytics-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";

export default function ProfitAnalyticsPage() {
  return (
    <DashboardContent className="gap-5 py-5">
      <AnalyticsWorkspace />
    </DashboardContent>
  );
}
