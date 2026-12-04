import type { RequestAccessCopy } from "@/types/landing.type";
import type { SecurityHeroCopy } from "@/types/security.type";

export const SECURITY_HERO_COPY: SecurityHeroCopy = {
  eyebrow: "SECURITY & TRUST ARCHITECTURE",
  headlinePrimary: "Trust is built into",
  headlineAccent: "every outcome.",
  description:
    "OutcomeOS is designed around verifiable business records, strict workspace boundaries, and human approval for high-impact actions. Below is how we separate today’s static frontend prototype from our planned production security architecture.",
  primaryCta: {
    label: "Review architecture",
    href: "#isolation",
  },
  secondaryCta: {
    label: "Ask a security question",
    href: "#access",
  },
  anchors: [
    { id: "ownership", label: "Data ownership", href: "#ownership" },
    { id: "isolation", label: "Workspace isolation", href: "#isolation" },
    { id: "evidence", label: "Evidence flow", href: "#evidence" },
    { id: "providers", label: "Provider scopes", href: "#providers" },
    { id: "ai-approval", label: "AI approval gates", href: "#ai-approval" },
    { id: "retention", label: "Retention & deletion", href: "#retention" },
  ],
  panelTitle: "Implementation & Architecture Transparency",
  panelBadge: "Prototype vs. Planned",
  boundaries: [
    {
      id: "ui-prototype",
      layer: "Static Frontend Prototype",
      statusLabel: "Implemented now",
      tone: "prototype",
      detail:
        "Client-side UI, navigation, and clearly labeled BDT mock datasets. No live customer data, backend storage, or external API calls are active.",
    },
    {
      id: "tenant-isolation",
      layer: "Tenant & Workspace Isolation",
      statusLabel: "Planned architecture",
      tone: "planned",
      detail:
        "Workspace-scoped queries, role-based access control, and isolated evidence ledgers per merchant or agency client.",
    },
    {
      id: "provider-tokens",
      layer: "Provider OAuth & Least-Privilege",
      statusLabel: "Planned architecture",
      tone: "planned",
      detail:
        "Read-only ad/courier ingestion scopes by default, with explicit opt-in before any campaign budget or status mutation.",
    },
    {
      id: "human-gates",
      layer: "Human-in-the-Loop AI Controls",
      statusLabel: "Planned architecture",
      tone: "planned",
      detail:
        "AI recommendations cite underlying evidence and require manual operator approval before executing sensitive changes.",
    },
  ],
};

export const SECURITY_SECTION_HEADERS = {
  ownershipPrivacy: {
    eyebrow: "OWNERSHIP & PRIVACY",
    title: "Your business data belongs to your workspace.",
    description:
      "OutcomeOS treats orders, courier confirmations, and profit margins as private merchant records—never as shared training data or cross-client benchmarks.",
  },
  isolation: {
    eyebrow: "PLANNED WORKSPACE ISOLATION",
    title: "Strict boundaries between every business and agency client.",
    description:
      "Each workspace is designed to hold its own connectors, verification rules, and team permissions so agencies and merchants never cross-contaminate data.",
  },
  evidenceFlow: {
    eyebrow: "EVIDENCE INTEGRITY & PROVIDER AUTHORIZATION",
    title: "Verifiable proof from scoped connectors to audit trail.",
    description:
      "Every verified outcome links back to its source payload, timestamp, and active contract rule—while external integrations request only the minimum permissions required.",
  },
  approvalRetention: {
    eyebrow: "GOVERNANCE & LIFECYCLE",
    title: "Human approval for AI actions and clear data retention.",
    description:
      "Automation assists analysis, not unreviewed spending. Workspace owners retain control over what AI can propose and how long operational records are kept.",
  },
} as const;

export const SECURITY_CTA_COPY: RequestAccessCopy = {
  eyebrow: "SECURITY QUESTIONS & EARLY ACCESS",
  title: "Have a security or governance question?",
  description:
    "Talk with our team about planned workspace isolation, Bangladesh courier/ad connector scopes, or how OutcomeOS handles merchant data.",
  ctaLabel: "Contact & request access",
  ctaHref: "/request-access",
};
