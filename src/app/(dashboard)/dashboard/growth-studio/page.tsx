import { GrowthWorkspace } from "@/components/dashboard/growth-studio/growth-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";

export default function GrowthStudioPage() {
  return (
    <DashboardContent className="gap-5 py-5">
      <GrowthWorkspace />
    </DashboardContent>
  );
}
