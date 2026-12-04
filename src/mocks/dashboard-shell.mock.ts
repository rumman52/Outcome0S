import type {
  DashboardNotification,
  DashboardUserProfile,
  WorkspaceOption,
} from "@/types/dashboard.type";

export const DEMO_WORKSPACES: readonly WorkspaceOption[] = [
  {
    id: "dhaka-thread",
    name: "Dhaka Thread Co.",
    industry: "E-commerce & COD",
    currency: "BDT",
    planLabel: "Growth · Demo",
    initials: "DT",
  },
  {
    id: "chattogram-craft",
    name: "Chattogram Craft",
    industry: "F-commerce & Social",
    currency: "BDT",
    planLabel: "Starter · Demo",
    initials: "CC",
  },
  {
    id: "apex-agency",
    name: "Apex Growth Agency",
    industry: "Multi-client Portfolio",
    currency: "BDT",
    planLabel: "Agency · Demo",
    initials: "AG",
  },
];

export const DEMO_DASHBOARD_USER: DashboardUserProfile = {
  name: "Tariq Mahmud",
  email: "tariq@dhakathread.com",
  role: "Workspace Owner",
  initials: "TM",
};

export const DEMO_NOTIFICATIONS: readonly DashboardNotification[] = [
  {
    id: "notif-1",
    title: "Steadfast COD batch reconciled",
    description:
      "42 delivered parcels settled for ৳1,48,200 net cash collected.",
    timestamp: "12m ago",
    category: "verified",
    read: false,
    href: "/dashboard/outcomes",
  },
  {
    id: "notif-2",
    title: "3 RTO conflicts flagged for review",
    description:
      "Meta reported conversions where courier status shows returned to hub.",
    timestamp: "48m ago",
    category: "alert",
    read: false,
    href: "/dashboard/outcomes",
  },
  {
    id: "notif-3",
    title: "AI Copilot budget shift draft ready",
    description:
      "Suggested +৳15,000/day reallocation to Eid Linen — Verified ROAS 4.2x.",
    timestamp: "2h ago",
    category: "copilot",
    read: true,
    href: "/dashboard/copilot",
  },
];
