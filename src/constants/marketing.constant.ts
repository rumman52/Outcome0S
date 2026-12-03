import type {
  HeroValueProposition,
  MarketingAuthLinks,
  MarketingNavItem,
} from "@/types/marketing.type";

export const MARKETING_NAV_ITEMS: readonly MarketingNavItem[] = [
  { id: "platform", label: "Platform", href: "#platform" },
  { id: "solutions", label: "Solutions", href: "#solutions" },
  { id: "how", label: "How it works", href: "#how" },
  { id: "security", label: "Security", href: "#security" },
  { id: "pricing", label: "Pricing", href: "#pricing" },
];

export const MARKETING_AUTH_LINKS: MarketingAuthLinks = {
  signIn: {
    label: "Sign in",
    href: "/login",
  },
  requestAccess: {
    label: "Request access",
    href: "#access",
  },
};

export const MARKETING_HERO_COPY: HeroValueProposition = {
  eyebrow: "OUTCOME VERIFICATION FOR GROWTH TEAMS",
  headlinePrimary: "Growth",
  headlineAccent: "deserves proof.",
  description:
    "Connect campaign activity to delivered orders, attended bookings, and accepted leads. See what happened and find the evidence behind each result.",
  primaryAction: {
    label: "Request access",
    href: "#access",
    variant: "accent",
  },
  secondaryAction: {
    label: "See how it works",
    href: "#how",
    variant: "outline-dark",
  },
};

