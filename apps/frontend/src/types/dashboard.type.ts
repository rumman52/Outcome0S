import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type DashboardNavSubItem = {
  id: string;
  label: string;
  href: string;
};

export type DashboardNavItem = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  matchExact?: boolean;
  items?: readonly DashboardNavSubItem[];
};

export type DashboardNavGroup = {
  id: string;
  label: string;
  items: readonly DashboardNavItem[];
};

export type WorkspaceOption = {
  id: string;
  name: string;
  industry: string;
  currency: "BDT" | "USD";
  planLabel: string;
  initials: string;
};

export type DashboardNotification = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  category: "verified" | "alert" | "copilot";
  read: boolean;
  href: string;
};

export type DashboardUserProfile = {
  name: string;
  email: string;
  role: string;
  initials: string;
};

export type DashboardBreadcrumbItem = {
  label: string;
  href?: string;
};

export type DashboardShellProps = {
  children: ReactNode;
};

export type DashboardSidebarProps = {
  workspaces: readonly WorkspaceOption[];
  activeWorkspace: WorkspaceOption;
  onSelectWorkspace: (workspace: WorkspaceOption) => void;
};

export type WorkspaceSwitcherProps = {
  workspaces: readonly WorkspaceOption[];
  activeWorkspace: WorkspaceOption;
  onSelectWorkspace: (workspace: WorkspaceOption) => void;
};

export type SidebarNavGroupProps = {
  group: DashboardNavGroup;
  pathname: string;
};

export type DashboardHeaderProps = {
  onOpenCommand: () => void;
};

export type DashboardCommandMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workspaces: readonly WorkspaceOption[];
  onSelectWorkspace: (workspace: WorkspaceOption) => void;
};

export type NotificationsMenuProps = {
  notifications: readonly DashboardNotification[];
  onMarkAllRead: () => void;
  onMarkRead: (id: string) => void;
};

export type UserMenuProps = {
  user: DashboardUserProfile;
};

export type DashboardPageHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  badgeLabel?: string;
  actions?: ReactNode;
};

export type DashboardContentProps = {
  children: ReactNode;
  className?: string;
};
