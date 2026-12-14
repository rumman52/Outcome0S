import { DashboardShell } from "@/components/dashboard/shell/dashboard-shell";

import type { RootLayoutProps } from "@/types/layout.type";

export default function DashboardLayout({ children }: RootLayoutProps) {
  return <DashboardShell>{children}</DashboardShell>;
}
