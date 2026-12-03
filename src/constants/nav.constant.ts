import type { NavAuthLinks, NavItem } from "@/types/nav.type";

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "platform", label: "Platform", href: "/#platform" },
  { id: "solutions", label: "Solutions", href: "/#solutions" },
  { id: "how", label: "How it works", href: "/#how" },
  { id: "security", label: "Security", href: "/#security" },
  { id: "pricing", label: "Pricing", href: "/#pricing" },
];

export const NAV_AUTH_LINKS: NavAuthLinks = {
  signIn: {
    label: "Sign in",
    href: "/login",
  },
  requestAccess: {
    label: "Request access",
    href: "/#access",
  },
};

