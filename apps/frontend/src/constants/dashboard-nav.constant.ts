import {
  BarChart3,
  Bot,
  CheckCircle2,
  Inbox,
  LayoutDashboard,
  Megaphone,
  Package,
  Plug,
  Settings,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import { CONNECTION_MODE } from "@/constants/connection.constant";
import type { DashboardNavGroup } from "@/types/dashboard.type";

export const DASHBOARD_NAV_GROUPS: readonly DashboardNavGroup[] = [
  {
    id: "core",
    label: "Workspace",
    items: [
      {
        id: "overview",
        label: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
        matchExact: true,
      },
      {
        id: "copilot",
        label: "AI Copilot",
        href: "/dashboard/copilot",
        icon: Bot,
      },
    ],
  },
  {
    id: "operations",
    label: "Operations & Proof",
    items: [
      {
        id: "outcomes",
        label: "Outcomes",
        href: "/dashboard/outcomes",
        icon: CheckCircle2,
        items: [
          {
            id: "outcomes-ledger",
            label: "Verification Ledger",
            href: "/dashboard/outcomes",
          },
          {
            id: "outcomes-rules",
            label: "Contracts & Rules",
            href: "/dashboard/rules",
          },
        ],
      },
      {
        id: "orders",
        label: "Orders",
        href: "/dashboard/orders",
        icon: ShoppingBag,
      },
      {
        id: "products",
        label: "Products",
        href: "/dashboard/products",
        icon: Package,
      },
      {
        id: "inbox",
        label: "Unified Inbox",
        href: "/dashboard/inbox",
        icon: Inbox,
        badge: "4",
        ...(CONNECTION_MODE !== "prototype" && { badge: undefined }),
      },
    ],
  },
  {
    id: "growth",
    label: "Growth & Profit",
    items: [
      {
        id: "campaigns",
        label: "Campaigns",
        href: "/dashboard/campaigns",
        icon: Megaphone,
      },
      {
        id: "analytics",
        label: "Profit Analytics",
        href: "/dashboard/analytics",
        icon: BarChart3,
      },
      {
        id: "growth-studio",
        label: "Growth Studio",
        href: "/dashboard/growth-studio",
        icon: Sparkles,
      },
    ],
  },
  {
    id: "system",
    label: "Configuration",
    items: [
      {
        id: "integrations",
        label: "Integrations",
        href: "/dashboard/integrations",
        icon: Plug,
      },
      {
        id: "settings",
        label: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
      },
    ],
  },
];

export const DASHBOARD_ROUTE_LABELS: Readonly<Record<string, string>> = {
  "/dashboard": "Overview",
  "/dashboard/copilot": "AI Copilot",
  "/dashboard/outcomes": "Verification Ledger",
  "/dashboard/rules": "Contracts & Rules",
  "/dashboard/orders": "Orders",
  "/dashboard/products": "Products",
  "/dashboard/inbox": "Unified Inbox",
  "/dashboard/campaigns": "Campaigns",
  "/dashboard/analytics": "Profit Analytics",
  "/dashboard/growth-studio": "Growth Studio",
  "/dashboard/integrations": "Integrations",
  "/dashboard/settings": "Settings",
};
