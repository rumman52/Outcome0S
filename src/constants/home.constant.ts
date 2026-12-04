import type { HeroCopy } from "@/types/home.type";

export const HERO_COPY: HeroCopy = {
  eyebrow: "OUTCOME VERIFICATION FOR GROWTH TEAMS",
  headlinePrimary: "Stop chasing orders.",
  headlineAccentPrefix: "Start growing ",
  headlinePhrases: ["real profit.", "true margin.", "verified ROI."],
  description:
    "Ad platforms count cancelled, returned, and unpaid orders as wins. OutcomeOS reconciles ad spend, deliveries, and settled revenue into one verified ledger.",
  primaryAction: {
    label: "Request access",
    href: "/request-access",
    variant: "accent",
  },
  secondaryAction: {
    label: "See how it works",
    href: "/how-it-works",
    variant: "outline-dark",
  },
};
