import type {
  PricingComparisonCategory,
  PricingPlan,
  UsageConcept,
} from "@/types/pricing.type";

export const PRICING_PLANS_MOCK: readonly PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline:
      "For solo F-commerce sellers and early-stage merchants moving beyond ad-manager vanity metrics.",
    monthlyBdt: "BDT 2,900",
    annualBdtPerMonth: "BDT 2,400",
    annualTotalBdt: "BDT 28,800 billed annually",
    cadenceNoteMonthly: "per month · illustrative",
    cadenceNoteAnnual: "per month · illustrative annual",
    workspacesLimit: "1 brand workspace",
    outcomesLimit: "Up to 1,500 verified outcomes / mo",
    aiAllowance: "50 AI Copilot evidence runs / mo",
    seatsLimit: "2 team seats",
    features: [
      "Core outcome verification ledger (BDT)",
      "CSV & manual COD reconciliation import",
      "Reported vs. delivered order split",
      "Standard 7-day settlement rule template",
      "Read-only audit trail for every outcome",
    ],
    ctaLabel: "Request Starter access",
    ctaHref: "/request-access",
  },
  {
    id: "growth",
    name: "Growth",
    tagline:
      "For scaling e-commerce and COD brands reconciling ad spend, courier returns, and contribution profit.",
    badgeLabel: "Most teams",
    highlighted: true,
    monthlyBdt: "BDT 7,500",
    annualBdtPerMonth: "BDT 6,250",
    annualTotalBdt: "BDT 75,000 billed annually",
    cadenceNoteMonthly: "per month · illustrative",
    cadenceNoteAnnual: "per month · illustrative annual",
    workspacesLimit: "3 brand workspaces",
    outcomesLimit: "Up to 10,000 verified outcomes / mo",
    aiAllowance: "250 AI Copilot evidence runs / mo",
    seatsLimit: "8 team seats",
    features: [
      "Everything in Starter, plus multi-channel attribution",
      "Planned Steadfast, Pathao & RedX COD sync",
      "Contribution profit waterfall & true ROAS",
      "Custom outcome rules & conflict resolution queue",
      "Human-approved AI budget & SKU recommendations",
    ],
    ctaLabel: "Request Growth access",
    ctaHref: "/request-access",
  },
  {
    id: "agency",
    name: "Agency",
    tagline:
      "For performance agencies and multi-brand operators reporting verified ROAS across isolated client workspaces.",
    badgeLabel: "Multi-client",
    monthlyBdt: "BDT 18,000",
    annualBdtPerMonth: "BDT 15,000",
    annualTotalBdt: "BDT 180,000 billed annually",
    cadenceNoteMonthly: "per month · illustrative",
    cadenceNoteAnnual: "per month · illustrative annual",
    workspacesLimit: "15 isolated client workspaces",
    outcomesLimit: "Up to 40,000 verified outcomes / mo",
    aiAllowance: "1,000 AI Copilot evidence runs / mo",
    seatsLimit: "25 team & client seats",
    features: [
      "Everything in Growth across client boundaries",
      "Strict workspace-level data & role isolation",
      "Client-ready verified ROAS & fee eligibility views",
      "Cross-workspace executive summary & exports",
      "Dedicated onboarding & custom rule architecture",
    ],
    ctaLabel: "Talk to us about Agency",
    ctaHref: "/request-access",
  },
];

export const PRICING_COMPARISON_MOCK: readonly PricingComparisonCategory[] = [
  {
    id: "verification",
    title: "Outcome Verification & Ledger",
    rows: [
      {
        id: "verified-outcomes",
        feature: "Monthly verified outcomes",
        note: "Delivered, paid, or attended records",
        starter: "1,500",
        growth: "10,000",
        agency: "40,000",
      },
      {
        id: "rto-reconciliation",
        feature: "COD & RTO cancellation tracking",
        starter: true,
        growth: true,
        agency: true,
      },
      {
        id: "conflict-queue",
        feature: "Conflict & missing-proof review queue",
        starter: "Basic",
        growth: "Full queue",
        agency: "Multi-client queue",
      },
      {
        id: "custom-rules",
        feature: "Versioned outcome contract rules",
        starter: "Templates only",
        growth: true,
        agency: true,
      },
    ],
  },
  {
    id: "financials",
    title: "Financials & Connectors",
    rows: [
      {
        id: "profit-waterfall",
        feature: "BDT contribution profit waterfall",
        starter: "Summary",
        growth: "Full SKU & campaign",
        agency: "Full + client rollup",
      },
      {
        id: "csv-import",
        feature: "CSV / spreadsheet evidence import",
        starter: true,
        growth: true,
        agency: true,
      },
      {
        id: "planned-connectors",
        feature: "Planned courier & ad connectors",
        note: "Meta, Steadfast, Pathao, RedX (roadmap)",
        starter: "1 planned source",
        growth: "All planned sources",
        agency: "All planned sources",
      },
      {
        id: "agency-fee-view",
        feature: "Performance fee eligibility reporting",
        starter: false,
        growth: false,
        agency: true,
      },
    ],
  },
  {
    id: "workspaces-ai",
    title: "Workspaces, Governance & AI Copilot",
    rows: [
      {
        id: "workspaces",
        feature: "Isolated workspaces",
        starter: "1",
        growth: "3",
        agency: "15",
      },
      {
        id: "seats",
        feature: "Team & auditor seats",
        starter: "2",
        growth: "8",
        agency: "25",
      },
      {
        id: "ai-runs",
        feature: "AI Copilot evidence runs / mo",
        note: "Cited recommendations, never auto-executed",
        starter: "50",
        growth: "250",
        agency: "1,000",
      },
      {
        id: "approval-gates",
        feature: "Human approval gates for sensitive actions",
        starter: true,
        growth: true,
        agency: true,
      },
    ],
  },
];

export const PRICING_USAGE_CONCEPTS_MOCK: readonly UsageConcept[] = [
  {
    id: "workspace-boundary",
    eyebrow: "01 · WORKSPACE BOUNDARY",
    title: "One workspace per brand or client",
    metricExample: "1 brand = 1 isolated ledger",
    description:
      "Each workspace keeps its own BDT financial rules, courier settlement records, and role permissions. Agencies isolate every client brand cleanly.",
    policyNote: "No cross-brand data mixing or shared ad-account leakage.",
  },
  {
    id: "verified-outcome-unit",
    eyebrow: "02 · VERIFIED OUTCOMES",
    title: "Metered on settled outcomes, not clicks",
    metricExample: "Delivered + paid = 1 outcome",
    description:
      "Cancelled orders, duplicate pixel fires, and uncollected COD parcels do not consume your verified outcome allowance.",
    policyNote: "You only count outcomes backed by linked proof.",
  },
  {
    id: "ai-copilot-runs",
    eyebrow: "03 · AI COPILOT RUNS",
    title: "Evidence-cited analysis with human sign-off",
    metricExample: "1 deep audit = 1 Copilot run",
    description:
      "Copilot runs inspect campaign spend, RTO rates, and margin leakage to draft recommendations. Sensitive budget changes always wait for human approval.",
    policyNote: "Zero silent ad-spend modifications.",
  },
];
