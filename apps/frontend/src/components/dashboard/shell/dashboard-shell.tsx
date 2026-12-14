"use client";

import { useState } from "react";

import { SettingsProvider } from "@/components/dashboard/settings/settings-provider";
import { DashboardCommandMenu } from "@/components/dashboard/shell/dashboard-command-menu";
import { DashboardHeader } from "@/components/dashboard/shell/dashboard-header";
import { DashboardSidebar } from "@/components/dashboard/shell/dashboard-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { DEMO_WORKSPACES } from "@/mocks/dashboard-shell.mock";

import type {
  DashboardShellProps,
  WorkspaceOption,
} from "@/types/dashboard.type";

export function DashboardShell({ children }: DashboardShellProps) {
  const [activeWorkspace, setActiveWorkspace] = useState<WorkspaceOption>(
    DEMO_WORKSPACES[0],
  );
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <SettingsProvider>
      <SidebarProvider defaultOpen>
        <DashboardSidebar
          workspaces={DEMO_WORKSPACES.slice(0, 1)}
          activeWorkspace={activeWorkspace}
          onSelectWorkspace={setActiveWorkspace}
        />

        <SidebarInset className="min-w-0 bg-background">
          <DashboardHeader onOpenCommand={() => setCommandOpen(true)} />
          <main className="flex flex-1 flex-col">{children}</main>
        </SidebarInset>

        <DashboardCommandMenu
          open={commandOpen}
          onOpenChange={setCommandOpen}
          workspaces={DEMO_WORKSPACES.slice(0, 1)}
          onSelectWorkspace={setActiveWorkspace}
        />
      </SidebarProvider>
    </SettingsProvider>
  );
}
