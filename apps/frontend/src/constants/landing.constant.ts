import type {
  GrowthStudioCopy,
  HowItWorksCopy,
  OutcomeTemplatesCopy,
  ProblemSectionCopy,
  RequestAccessCopy,
  TrustSectionCopy,
} from "@/types/landing.type";

export const PROBLEM_SECTION_COPY: ProblemSectionCopy = {
  eyebrow: "FROM ACTIVITY TO OUTCOMES",
  title: "A conversion is only the start.",
  description:
    "A checkout, a delivery, and a settled payment tell different stories. OutcomeOS ties those events together so your team can see which results held up.",
  linkLabel: "Explore outcome verification",
  linkHref: "/how-it-works",
};

export const HOW_IT_WORKS_COPY: HowItWorksCopy = {
  eyebrow: "HOW IT WORKS",
  title: "Follow the result from start to finish.",
  description:
    "Use the same verification workflow for different business models.",
  steps: [
    {
      sequence: "01",
      title: "Capture business events",
      description:
        "Bring order, booking, lead, and payment events into one history.",
    },
    {
      sequence: "02",
      title: "Collect the evidence",
      description:
        "Keep settlement receipts, delivery confirmations, and approvals attached to the record.",
    },
    {
      sequence: "03",
      title: "Apply agreed rules",
      description:
        "Use the right contract version to decide what qualifies and what needs review.",
    },
    {
      sequence: "04",
      title: "Record the decision",
      description:
        "Give growth, operations, and finance the same traceable result.",
    },
  ],
  linkLabel: "See the lifecycle",
  linkHref: "/solutions",
};

export const OUTCOME_TEMPLATES_COPY: OutcomeTemplatesCopy = {
  eyebrow: "WHAT COUNTS",
  title: "Start with the outcome you sell.",
  description:
    "Choose a template, define the evidence it requires, and agree on the decision window.",
  templates: [
    {
      sequence: "01",
      title: "Delivered & paid order",
      description:
        "Require both delivery confirmation and settled payment. Keep returns and reversals visible.",
      linkLabel: "View use case",
      linkHref: "/request-access",
    },
    {
      sequence: "02",
      title: "Attended booking",
      description:
        "Count confirmed attendance and hold no-shows outside the verified total.",
      linkLabel: "View use case",
      linkHref: "/request-access",
    },
    {
      sequence: "03",
      title: "Accepted qualified lead",
      description:
        "Require the buyer’s explicit acceptance within the agreed window.",
      linkLabel: "View use case",
      linkHref: "/request-access",
    },
    {
      sequence: "04",
      title: "Paid, activated subscription",
      description:
        "Check payment and activation before confirming a subscription outcome.",
      linkLabel: "View use case",
      linkHref: "/request-access",
    },
  ],
};

export const GROWTH_STUDIO_COPY: GrowthStudioCopy = {
  eyebrow: "GROWTH STUDIO · ROADMAP",
  title: "Automate the follow-through.",
  description:
    "The roadmap starts with campaign planning, owner-approved spending limits, and sales follow-up. Each workflow is designed to connect back to verified business outcomes.",
  steps: [
    {
      id: "plan",
      title: "Plan",
      description:
        "Review product costs, audience signals, and the proposed campaign.",
    },
    {
      id: "approve",
      title: "Approve",
      description:
        "Confirm the budget and spending limit before any provider action.",
    },
    {
      id: "measure",
      title: "Measure",
      description:
        "Review follow-up, orders, and verified performance together.",
    },
  ],
  ctaLabel: "View Growth Studio preview",
  ctaHref: "/request-access",
};

export const TRUST_SECTION_COPY: TrustSectionCopy = {
  eyebrow: "TRUST & GOVERNANCE",
  title: "Keep a record you can review.",
  description:
    "Trace a decision back to the evidence, rules, and approvals behind it.",
  cards: [
    {
      id: "evidence-backed",
      title: "Evidence-backed decisions",
      description: "See the source records and reason for each result.",
    },
    {
      id: "workspace-access",
      title: "Workspace access",
      description: "Give people access based on their role and workspace.",
    },
    {
      id: "review-history",
      title: "Review history",
      description: "Track rule changes and decisions over time.",
    },
  ],
  linkLabel: "Explore security",
  linkHref: "/security",
};

export const REQUEST_ACCESS_COPY: RequestAccessCopy = {
  eyebrow: "EARLY ACCESS",
  title: "Bring one workflow. Verify it end to end.",
  description:
    "Tell us what your team needs to count and what evidence you already have.",
  ctaLabel: "Request access",
  ctaHref: "/request-access",
};
