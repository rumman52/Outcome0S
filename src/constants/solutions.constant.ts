import type { RequestAccessCopy } from "@/types/landing.type";
import type {
  AgenciesSectionCopy,
  CommerceSolutionsCopy,
  ServicesSectionCopy,
  SolutionsHeroCopy,
} from "@/types/solutions.type";

export const SOLUTIONS_HERO_COPY: SolutionsHeroCopy = {
  eyebrow: "SOLUTIONS BY BUSINESS MODEL",
  headlinePrimary: "Different businesses.",
  headlineAccent: "One standard of proof.",
  description:
    "Whether you ship cash-on-delivery parcels across Dhaka, manage multi-client ad budgets, or qualify booked consultations, OutcomeOS ties every campaign to verified financial results.",
  primaryCta: {
    label: "Request access",
    href: "/request-access",
  },
  secondaryCta: {
    label: "Explore the platform",
    href: "/platform",
  },
  anchors: [
    { id: "ecommerce", label: "E-commerce", href: "#ecommerce" },
    { id: "f-commerce", label: "F-commerce & COD", href: "#f-commerce" },
    { id: "agencies", label: "Marketing agencies", href: "#agencies" },
    { id: "services", label: "Service & lead-gen", href: "#services" },
  ],
  matrixTitle: "Outcome standard matrix",
  matrixSubtitle: "CONTRACT TEMPLATES · DEMO WORKSPACE",
  matrixRows: [
    {
      id: "ecommerce",
      businessType: "E-commerce brands",
      qualifyingEvent: "Delivered & paid order",
      requiredEvidence: "Courier POD + gateway settlement",
      settlementWindow: "7-day return window",
    },
    {
      id: "f-commerce",
      businessType: "F-commerce & COD",
      qualifyingEvent: "Collected COD parcel",
      requiredEvidence: "Steadfast / Pathao payout",
      settlementWindow: "48h courier remittance",
    },
    {
      id: "agencies",
      businessType: "Marketing agencies",
      qualifyingEvent: "Verified client contribution",
      requiredEvidence: "Shared contract rule v1.2",
      settlementWindow: "Monthly billing close",
    },
    {
      id: "services",
      businessType: "Service & lead-gen",
      qualifyingEvent: "Attended booking / accepted lead",
      requiredEvidence: "Check-in log + buyer sign-off",
      settlementWindow: "5-day acceptance SLA",
    },
  ],
};

export const COMMERCE_SOLUTIONS_COPY: CommerceSolutionsCopy = {
  eyebrow: "E-COMMERCE & F-COMMERCE COD",
  title: "Stop paying ad platforms for returned parcels.",
  description:
    "Across global e-commerce and social/COD commerce, a checkout click is not revenue. OutcomeOS reconciles Meta Ads and website orders against courier delivery settlements (including Steadfast, Pathao, and RedX) before marking an outcome verified.",
  pairs: [
    {
      id: "cod-rto",
      challenge:
        "Ad managers report 100% of COD checkouts as conversions, hiding 18–25% return-to-origin (RTO) losses.",
      solution:
        "Orders remain Pending until the courier confirms delivery and COD cash is settled, keeping net contribution honest.",
    },
    {
      id: "messenger-orders",
      challenge:
        "F-commerce teams take orders in Messenger and WhatsApp DMs without structured attribution back to campaigns.",
      solution:
        "Every DM-confirmed order is linked to its campaign source, courier tracking ID, and product COGS in one ledger.",
    },
    {
      id: "partial-returns",
      challenge:
        "Exchanges, partial deliveries, and courier fees distort spreadsheet profit calculations at month-end.",
      solution:
        "Automated rule versions deduct delivery charges, COD fees, and reversals directly from verified campaign revenue.",
    },
  ],
  ledgerTitle: "Live COD & e-commerce reconciliation",
  ledgerSubtitle: "Sample Merchant · Dhaka & Chattogram (BDT Demo)",
  ledgerTag: "MOCK LEDGER",
};

export const AGENCIES_SECTION_COPY: AgenciesSectionCopy = {
  eyebrow: "MARKETING AGENCIES",
  title: "Give every client proof they can audit.",
  description:
    "Replace disputed spreadsheet reports and inflated platform ROAS with a shared evidence ledger. Agencies and brand owners agree on what counts up front, then review verified contribution together.",
  pairs: [
    {
      id: "roas-disputes",
      challenge:
        "Clients question reported 5.2x ROAS when bank deposits and warehouse stock tell a smaller story.",
      solution:
        "Show side-by-side Reported vs. Verified ROAS backed by actual courier settlements and payment receipts.",
    },
    {
      id: "performance-billing",
      challenge:
        "Performance retainers stall at month-end over which leads, bookings, or orders were eligible.",
      solution:
        "Lock qualifying criteria in versioned contracts so eligible outcomes feed commercial billing automatically.",
    },
  ],
  portfolioTitle: "Client verification portfolio",
  portfolioSubtitle: "Illustrative agency workspace · Current cycle (BDT)",
};

export const SERVICES_SECTION_COPY: ServicesSectionCopy = {
  eyebrow: "SERVICE & LEAD-GENERATION",
  title: "Count attended appointments, not empty form fills.",
  description:
    "Clinics, education consultancies, B2B agencies, and SaaS teams lose budget optimizing for cheap leads that never show up. OutcomeOS verifies attendance and buyer acceptance before counting a result.",
  pairs: [
    {
      id: "no-shows",
      challenge:
        "Lead forms and calendar bookings flood the pipeline, but 40% never attend or answer follow-up calls.",
      solution:
        "Hold bookings in Pending until front-desk check-in or consultation deposit is confirmed.",
    },
    {
      id: "lead-quality",
      challenge:
        "Sales teams reject marketing leads as unqualified without a shared audit trail for why.",
      solution:
        "Apply a 5-day buyer acceptance window with explicit rejection reasons attached to the outcome record.",
    },
  ],
  recordCode: "OUTCOME RECORD / BK-408",
  recordTag: "Service Demo",
  statusTitle: "Attended consultation",
  subtitle: "Booking #BK-408 · Dhanmondi Clinic · Deposit ৳1,500",
  verifiedLabel: "Verified outcome",
  ruleVersion: "Rule v1.4 · SLA Met",
  steps: [
    {
      sequence: "01",
      label: "Lead & slot booked via Meta Lead Form",
      timestamp: "09:15",
    },
    {
      sequence: "02",
      label: "bKash consultation deposit settled (৳1,500)",
      timestamp: "09:22",
    },
    {
      sequence: "03",
      label: "Front-desk check-in marked attended",
      timestamp: "15:05",
    },
  ],
};

export const SOLUTIONS_CTA_COPY: RequestAccessCopy = {
  eyebrow: "TAILORED ROLLOUT",
  title: "Bring your business model. Verify it end to end.",
  description:
    "Share your primary sales channel and courier or CRM workflow—we will map your first outcome contract in one session.",
  ctaLabel: "Request access",
  ctaHref: "/request-access",
};
