import type { PricingFaqItem } from "@/types/pricing.type";

export const PRICING_FAQ_MOCK: readonly PricingFaqItem[] = [
  {
    id: "illustrative-pricing",
    question:
      "Are these confirmed commercial prices or illustrative prototype plans?",
    answer:
      "All BDT figures and allowances on this page are illustrative prototype concepts for the OutcomeOS preview. Self-serve checkout, payment processing, and live billing are intentionally not active in this static frontend prototype.",
  },
  {
    id: "verified-outcome-meaning",
    question:
      "What counts as a verified outcome compared to an ad-platform conversion?",
    answer:
      "Ad platforms count pixel events as soon as a checkout button is clicked. OutcomeOS verifies an outcome only after matching order, courier delivery, or payment settlement evidence passes your workspace rule—excluding cancelled and returned COD orders.",
  },
  {
    id: "integrations-status",
    question:
      "Are Meta Ads, Steadfast, Pathao, and RedX connectors live today?",
    answer:
      "No. In this preliminary static prototype, connectors and reconciliation tables use clearly labeled BDT demo data and static rule previews. Automated OAuth and webhook connectors are part of the planned post-prototype architecture.",
  },
  {
    id: "agency-workspaces",
    question: "How does the Agency plan handle multiple client brands?",
    answer:
      "The Agency concept provides 15 isolated client workspaces under one operator umbrella. Each client workspace maintains separate outcome rules, BDT ledgers, and read-only auditor or client access.",
  },
  {
    id: "ai-copilot-safety",
    question:
      "Can AI Copilot change ad budgets or pause campaigns automatically?",
    answer:
      "No. Every AI Copilot recommendation cites the underlying verified outcome and margin evidence, and sensitive actions pass through an explicit human approval gate before anything is applied.",
  },
];
