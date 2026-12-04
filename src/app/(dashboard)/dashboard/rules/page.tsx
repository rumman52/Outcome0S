import { RulesWorkspace } from "@/components/dashboard/rules/rules-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";

export default function RulesPage() {
  return (
    <DashboardContent className="py-5">
      <RulesWorkspace />
    </DashboardContent>
  );
}
