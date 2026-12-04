import { DASHBOARD_ROUTE_LABELS } from "@/constants/dashboard-nav.constant";

import type { DashboardBreadcrumbItem } from "@/types/dashboard.type";

export function isDashboardRouteActive(
  pathname: string,
  href: string,
  matchExact = false,
): boolean {
  if (matchExact) {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getDashboardBreadcrumbs(
  pathname: string,
): readonly DashboardBreadcrumbItem[] {
  const items: DashboardBreadcrumbItem[] = [
    { label: "Dashboard", href: "/dashboard" },
  ];

  if (pathname === "/dashboard" || !pathname.startsWith("/dashboard")) {
    return [{ label: "Overview" }];
  }

  const knownLabel = DASHBOARD_ROUTE_LABELS[pathname];

  if (knownLabel) {
    if (pathname === "/dashboard/rules") {
      items.push({ label: "Outcomes", href: "/dashboard/outcomes" });
    }
    items.push({ label: knownLabel });
    return items;
  }

  const segments = pathname.replace(/^\/dashboard\/?/, "").split("/");
  const lastSegment = segments[segments.length - 1] ?? "Overview";
  const formatted = lastSegment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  items.push({ label: formatted });
  return items;
}
