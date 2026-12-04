import { SettingsWorkspace } from "@/components/dashboard/settings/settings-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";

export default function SettingsPage() {
  return (
    <DashboardContent className="gap-6 py-5">
      <DashboardPageHeader
        title="Settings"
        description="Manage your account, workspace, and preferences."
      />
      <SettingsWorkspace />
    </DashboardContent>
  );
}
