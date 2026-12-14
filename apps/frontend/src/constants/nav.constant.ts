import type { FooterColumn, NavAuthLinks, NavItem } from "@/types/nav.type";

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "platform", label: "Platform", href: "/platform" },
  { id: "solutions", label: "Solutions", href: "/solutions" },
  { id: "how", label: "How it works", href: "/how-it-works" },
  { id: "security", label: "Security", href: "/security" },
  { id: "pricing", label: "Pricing", href: "/pricing" },
];

export const NAV_AUTH_LINKS: NavAuthLinks = {
  signIn: {
    label: "Sign in",
    href: "/login",
  },
  requestAccess: {
    label: "Request access",
    href: "/request-access",
  },
};

export const FOOTER_TAGLINE =
  "Outcome verification for teams that need to show what happened and why it counts.";

export const FOOTER_COPYRIGHT = "© 2026 OutcomeOS";

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    id: "platform",
    heading: "Platform",
    links: [
      { label: "Overview", href: "/platform" },
      { label: "Outcome verification", href: "/how-it-works" },
      { label: "Contracts & rules", href: "/solutions" },
      { label: "Performance billing", href: "/pricing" },
      { label: "How it works", href: "/how-it-works" },
    ],
  },
  {
    id: "solutions",
    heading: "Solutions",
    links: [
      { label: "Brands & E-commerce", href: "/solutions#ecommerce" },
      { label: "F-commerce & COD", href: "/solutions#f-commerce" },
      { label: "Agencies", href: "/solutions#agencies" },
      { label: "Service providers", href: "/solutions#services" },
    ],
  },
  {
    id: "company",
    heading: "Company",
    links: [
      { label: "Security", href: "/security" },
      { label: "Pricing", href: "/pricing" },
      { label: "Request access", href: "/request-access" },
      { label: "Sign in", href: "/login" },
    ],
  },
];
