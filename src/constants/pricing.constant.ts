import type { RequestAccessCopy } from "@/types/landing.type";
import type {
  PricingHeroCopy,
  PricingSectionHeader,
} from "@/types/pricing.type";

export const PRICING_HERO_COPY: PricingHeroCopy = {
  eyebrow: "PRICING · ILLUSTRATIVE PROTOTYPE",
  headlinePrimary: "Transparent plans built around",
  headlineAccent: "verified outcomes.",
  description:
    "Compare Starter, Growth, and Agency workspace concepts in BDT. Designed for merchants and agencies who measure profit after cancellations, COD returns, and courier settlement.",
  prototypeNotice:
    "Illustrative prototype pricing — commercial billing, checkout, and live provider connectors are not active in this static preview.",
  anchors: [
    { id: "plans", label: "Plans", href: "#plans" },
    { id: "comparison", label: "Feature comparison", href: "#comparison" },
    { id: "usage", label: "Workspaces & AI usage", href: "#usage" },
    { id: "faq", label: "FAQ", href: "#faq" },
  ],
};

export const PRICING_SECTION_HEADERS: Record<
  "comparison" | "usage" | "faq",
  PricingSectionHeader
> = {
  comparison: {
    eyebrow: "PLAN COMPARISON",
    title: "Every capability across Starter, Growth, and Agency.",
    description:
      "Inspect workspace boundaries, verification depth, and human-approved AI allowances side by side. Planned integrations are labeled clearly.",
  },
  usage: {
    eyebrow: "WORKSPACES & AI METERING",
    title: "Predictable concepts tied to real proof, not raw ad clicks.",
    description:
      "OutcomeOS separates workspace isolation, verified outcome records, and AI Copilot analysis runs so teams never pay extra for unverified or cancelled traffic.",
  },
  faq: {
    eyebrow: "PRICING FAQ",
    title: "Common questions about plans, BDT billing, and prototype scope.",
    description:
      "Clear answers on what is illustrative today and how workspace metering works in the OutcomeOS model.",
  },
};

export const PRICING_CTA_COPY: RequestAccessCopy = {
  eyebrow: "EARLY ACCESS & PILOT WORKSPACES",
  title: "Need a tailored agency or multi-brand setup?",
  description:
    "Request early access to walk through the BDT demo workspace, review outcome verification rules, or discuss multi-client agency pilots.",
  ctaLabel: "Request early access",
  ctaHref: "/request-access",
};
