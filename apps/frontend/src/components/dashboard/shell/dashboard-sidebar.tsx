"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { SidebarNavGroup } from "@/components/dashboard/shell/sidebar-nav-group";
import { WorkspaceSwitcher } from "@/components/dashboard/shell/workspace-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { DASHBOARD_NAV_GROUPS } from "@/constants/dashboard-nav.constant";

import type { DashboardSidebarProps } from "@/types/dashboard.type";

export function DashboardSidebar({
  workspaces,
  activeWorkspace,
  onSelectWorkspace,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const { state, isMobile, toggleSidebar, setOpenMobile } = useSidebar();
  const isCollapsed = state === "collapsed" && !isMobile;

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader className="gap-3 p-3">
        <div className="relative flex h-12 items-center justify-center">
          {isCollapsed ? (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="flex size-12 items-center justify-center overflow-hidden rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
            >
              <Image
                src="/logo/sub-logo.png"
                alt="OutcomeOS"
                width={48}
                height={48}
                priority
                className="size-11 shrink-0 scale-125 object-contain"
              />
            </button>
          ) : (
            <>
              <Link
                href="/dashboard"
                onNavigate={() => {
                  if (isMobile) setOpenMobile(false);
                }}
                className="flex h-11 items-center justify-center rounded-lg px-2 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"
                aria-label="OutcomeOS Dashboard Home"
              >
                <Image
                  src="/logo/logo.png"
                  alt="OutcomeOS"
                  width={168}
                  height={52}
                  priority
                  className="h-10 w-36 shrink-0 object-contain"
                />
              </Link>

              <SidebarTrigger
                aria-label="Collapse sidebar"
                className="absolute right-0 hidden text-sage-border hover:bg-forest-surface hover:text-light md:inline-flex"
              />
            </>
          )}
        </div>

        <WorkspaceSwitcher
          workspaces={workspaces}
          activeWorkspace={activeWorkspace}
          onSelectWorkspace={onSelectWorkspace}
        />
      </SidebarHeader>

      <SidebarSeparator className="mx-0 bg-pine" />

      <SidebarContent className="gap-1.5 py-2">
        {DASHBOARD_NAV_GROUPS.map((group) => (
          <SidebarNavGroup key={group.id} group={group} pathname={pathname} />
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
