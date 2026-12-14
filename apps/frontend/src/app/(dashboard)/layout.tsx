import { WorkspaceRouter } from "@/components/dashboard/connected/workspace-router";
import { DashboardShell } from "@/components/dashboard/shell/dashboard-shell";
import { CONNECTION_MODE } from "@/constants/connection.constant";

import type { RootLayoutProps } from "@/types/layout.type";

export default function DashboardLayout({ children }: RootLayoutProps) {
  if (CONNECTION_MODE !== "prototype") {
    return (
      <DashboardShell>
        <WorkspaceRouter>{children}</WorkspaceRouter>
      </DashboardShell>
    );
  }

  return <DashboardShell>{children}</DashboardShell>;
}
