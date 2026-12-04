import type { HowItWorksHeroCopy } from "@/types/how-it-works.type";
import type { RequestAccessCopy } from "@/types/landing.type";

export const HOW_IT_WORKS_HERO_COPY: HowItWorksHeroCopy = {
  eyebrow: "HOW OUTCOMEOS WORKS",
  headlinePrimary: "From campaign activity",
  headlineAccent: "to verified outcomes.",
  description:
    "See how OutcomeOS connects ad spend, order records, courier delivery, and payment settlement into verified BDT contribution profit—and turns evidence into human-approved growth actions.",
  primaryCta: {
    label: "Start with Demo Workspace",
    href: "/request-access",
  },
  secondaryCta: {
    label: "Inspect stage 01",
    href: "#stage-1",
  },
  anchors: [
    { id: "s1", number: "01", label: "01 Connect", href: "#stage-1" },
    { id: "s2", number: "02", label: "02 Rules", href: "#stage-2" },
    { id: "s3", number: "03", label: "03 Collect", href: "#stage-3" },
    { id: "s4", number: "04", label: "04 Verify", href: "#stage-4" },
    { id: "s5", number: "05", label: "05 Profit", href: "#stage-5" },
    { id: "s6", number: "06", label: "06 AI Insights", href: "#stage-6" },
    { id: "s7", number: "07", label: "07 Approve", href: "#stage-7" },
  ],
  summaryTitle: "7-Stage Verification Pipeline",
  summaryBadge: "Illustrative prototype · BDT",
  phases: [
    {
      id: "ingest-rules",
      phase: "Ingest & Define",
      stages: "Stages 01–02",
      metric: "CSV / Demo / API",
      detail:
        "Start with a spreadsheet or sandbox, then lock your outcome rules.",
    },
    {
      id: "collect-verify",
      phase: "Collect & Verify",
      stages: "Stages 03–04",
      metric: "918 / 1,240 verified",
      detail:
        "Match order, courier POD, and settlement rows; flag RTO or missing proof.",
    },
    {
      id: "profit-approve",
      phase: "Profit & Approve",
      stages: "Stages 05–07",
      metric: "৳ 1,84,600 net",
      detail:
        "Calculate BDT contribution profit and review AI-proposed actions.",
    },
  ],
};

export const STAGE_COPY = {
  stage1: {
    eyebrow: "STAGE 01 · CONNECT OR IMPORT",
    title:
      "Start with CSV imports or a demo workspace—no full integration required.",
    description:
      "You do not need to connect every ad platform, store, or courier API on day one. Upload a CSV export from your existing spreadsheet or explore a pre-loaded Bangladeshi BDT demo workspace immediately.",
    highlights: [
      "Upload CSV or Excel order and courier sheets in under two minutes",
      "Launch a pre-populated Demo Workspace with realistic BDT data",
      "Add illustrative platform connectors later as your team scales",
    ],
  },
  stage2: {
    eyebrow: "STAGE 02 · OUTCOME RULES",
    title: "Define what counts as a verified business outcome.",
    description:
      "Instead of trusting ad-pixel purchase events, set explicit, versioned verification rules for your business model—whether COD apparel, prepaid e-commerce, or agency retainers.",
    highlights: [
      "Require delivery confirmation plus payment settlement",
      "Automatically exclude RTO, cancelled, and duplicate orders",
      "Version rule criteria so historical audits stay reproducible",
    ],
  },
  stage3: {
    eyebrow: "STAGE 03 · EVIDENCE COLLECTION",
    title: "Collect order, delivery, and payment proof in one timeline.",
    description:
      "OutcomeOS links each campaign click or order ID to downstream operational signals—courier tracking updates, cash-on-delivery batches, and bKash/Nagad or bank settlements.",
  },
  stage4: {
    eyebrow: "STAGE 04 · VERIFY & RECONCILE",
    title: "Verify outcomes and surface missing or conflicting evidence.",
    description:
      "Every record is classified as Verified, Pending, or Conflicting with exact reasons—so your team spots unpaid deliveries and ad-platform over-reporting before scaling spend.",
  },
  stage5: {
    eyebrow: "STAGE 05 · CONTRIBUTION PROFIT",
    title: "Calculate real BDT contribution profit, not vanity revenue.",
    description:
      "OutcomeOS deducts COGS, courier fees, COD collection charges, RTO return losses, and ad spend from verified collected revenue to reveal true unit economics.",
  },
  stage6: {
    eyebrow: "STAGE 06 · AI RECOMMENDATIONS",
    title: "Generate evidence-backed AI recommendations.",
    description:
      "Illustrative AI analysis inspects verified profit and RTO patterns across campaigns and zones—citing exact order counts and BDT impact behind every suggestion.",
  },
  stage7: {
    eyebrow: "STAGE 07 · HUMAN APPROVAL",
    title: "Review and approve proposed actions with full control.",
    description:
      "Nothing changes without your sign-off. Approve, hold, or inspect each proposed budget shift or rule update inside a clear human-in-the-loop audit log.",
  },
} as const;

export const HOW_IT_WORKS_CTA_COPY: RequestAccessCopy = {
  eyebrow: "READY TO SEE YOUR REAL NUMBERS",
  title: "Test the workflow with your own CSV or our Demo Workspace.",
  description:
    "Request early access to OutcomeOS and walk through verified BDT outcomes, RTO conflict detection, and human-approved growth planning.",
  ctaLabel: "Request early access",
  ctaHref: "/request-access",
};
