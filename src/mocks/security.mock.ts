import type {
  ApprovalRuleItem,
  EvidenceFlowStage,
  ProviderScopeCard,
  RetentionControlItem,
  RolePermissionRow,
  SecurityPillarCard,
  WorkspaceBoundaryNode,
} from "@/types/security.type";

export const OWNERSHIP_PRIVACY_CARDS: readonly SecurityPillarCard[] = [
  {
    id: "data-ownership",
    category: "ownership",
    eyebrow: "BUSINESS DATA OWNERSHIP",
    title: "Full merchant ownership & portable exports",
    description:
      "You retain complete ownership of imported orders, ad spend logs, courier settlement sheets, and calculated profit ledgers.",
    points: [
      "No selling, brokering, or sharing merchant performance data with third parties.",
      "Export verified outcome ledgers and rule histories in standard CSV/JSON formats.",
      "Disconnecting a workspace revokes planned ingestion without locking historical exports.",
    ],
    statusLabel: "Core Principle · Planned Export API",
    tone: "planned",
  },
  {
    id: "privacy-processing",
    category: "privacy",
    eyebrow: "PRIVACY-AWARE DATA PROCESSING",
    title: "Data minimization for verification, not profiling",
    description:
      "Outcome verification only needs order IDs, delivery statuses, and financial totals—not unnecessary customer personal details.",
    points: [
      "Customer phone numbers and street addresses are excluded from analytics views where order IDs suffice.",
      "Merchant records are never pooled to train public or cross-competitor AI models.",
      "Prototype phase uses 100% synthetic BDT demo data with zero real PII.",
    ],
    statusLabel: "Prototype: Synthetic Data · Planned Minimization",
    tone: "prototype",
  },
];

export const WORKSPACE_BOUNDARY_NODES: readonly WorkspaceBoundaryNode[] = [
  {
    id: "ws-dhaka-apparel",
    workspaceName: "Dhaka Thread Co.",
    tenantId: "ws_dhaka_01",
    currency: "BDT",
    members: "Owner · Finance · Media Buyer",
    connectors: ["Meta Ads (Read)", "Steadfast COD", "bKash Settlement"],
    ledgerScope: "Isolated Ledger & Rule v2.4",
  },
  {
    id: "ws-agency-client",
    workspaceName: "Chattogram Electronics",
    tenantId: "ws_ctg_02",
    currency: "BDT",
    members: "Owner · Agency Partner (Scoped)",
    connectors: ["Meta Ads (Read)", "Pathao Courier", "WooCommerce"],
    ledgerScope: "Isolated Ledger & Rule v1.8",
  },
];

export const ROLE_PERMISSION_MATRIX: readonly RolePermissionRow[] = [
  {
    id: "owner",
    role: "Workspace Owner",
    viewLedger: "Full access",
    editRules: "Allowed",
    approveSpend: "Allowed",
    exportData: "Allowed",
  },
  {
    id: "finance",
    role: "Finance / Ops",
    viewLedger: "Full access",
    editRules: "Review only",
    approveSpend: "Co-approve",
    exportData: "Allowed",
  },
  {
    id: "agency",
    role: "Agency Partner",
    viewLedger: "Assigned workspace",
    editRules: "Propose only",
    approveSpend: "Requires Owner",
    exportData: "Restricted",
  },
  {
    id: "auditor",
    role: "Read-Only Auditor",
    viewLedger: "Evidence & logs",
    editRules: "No",
    approveSpend: "No",
    exportData: "Audit trail",
  },
];

export const EVIDENCE_FLOW_STAGES: readonly EvidenceFlowStage[] = [
  {
    id: "ingest",
    step: "01",
    title: "Scoped Connector Ingestion",
    subtitle: "Ad Platform / Courier / Store",
    artifact: "Read-only webhook or CSV batch",
    controlNote: "Least-privilege token scoped to single workspace",
  },
  {
    id: "normalize",
    step: "02",
    title: "Deterministic Normalization",
    subtitle: "Order ID + BDT Amount + Timestamp",
    artifact: "Canonical event payload",
    controlNote: "PII fields stripped before analytics indexing",
  },
  {
    id: "verify",
    step: "03",
    title: "Immutable Evidence Record",
    subtitle: "Rule Version + Source Proof",
    artifact: "Append-only verification entry",
    controlNote: "Links outcome status to courier/payment proof",
  },
  {
    id: "approve",
    step: "04",
    title: "Human-Approved Action",
    subtitle: "Audit Log + Operator Sign-off",
    artifact: "Timestamped decision record",
    controlNote: "Records who approved, rejected, or overrode",
  },
];

export const PROVIDER_SCOPE_CARDS: readonly ProviderScopeCard[] = [
  {
    id: "meta-ads",
    provider: "Meta Ads & Business",
    category: "Ad Attribution",
    requestedScope:
      "Read campaign spend, ad set metrics, and conversion events",
    excludedScope:
      "No page posting, personal messages, or unapproved budget edits",
    statusLabel: "Planned: OAuth Read-First",
  },
  {
    id: "bd-couriers",
    provider: "Steadfast, Pathao & RedX",
    category: "COD Delivery Proof",
    requestedScope:
      "Read parcel delivery status, COD collected amount, and return reason",
    excludedScope: "No parcel creation, cancellation, or rider dispatch access",
    statusLabel: "Planned: API Key Scoped",
  },
  {
    id: "storefronts",
    provider: "Shopify & WooCommerce",
    category: "Order & Refund Ledger",
    requestedScope:
      "Read order totals, payment status, and refund/cancellation events",
    excludedScope:
      "No storefront theme editing, customer password, or checkout control",
    statusLabel: "Planned: Minimal Webhook Scope",
  },
];

export const APPROVAL_RULE_ITEMS: readonly ApprovalRuleItem[] = [
  {
    id: "budget-shift",
    action: "Pause or reallocate ad campaign budget",
    aiCapability:
      "Drafts recommendation with cited BDT profit & return-rate evidence",
    humanGate: "Requires explicit Owner or authorized Marketer approval",
    exampleImpact: "Prevent scaling campaigns with >28% COD return rate",
  },
  {
    id: "rule-change",
    action: "Modify Outcome Contract verification window",
    aiCapability: "Simulates impact on historical verified outcome counts",
    humanGate: "Requires Workspace Owner sign-off and creates new rule version",
    exampleImpact: "Preserves historical auditability across billing periods",
  },
  {
    id: "conflict-override",
    action: "Resolve conflicting courier vs. payment status",
    aiCapability:
      "Flags discrepancy and highlights mismatched source timestamps",
    humanGate:
      "Operator selects authoritative proof with mandatory reason note",
    exampleImpact: "Keeps BDT reconciliation accurate for finance review",
  },
];

export const RETENTION_CONTROL_ITEMS: readonly RetentionControlItem[] = [
  {
    id: "configurable-windows",
    title: "Configurable Retention Windows",
    windowLabel: "Planned: 90d / 1yr / Custom",
    description:
      "Workspaces will be able to set retention windows for raw ingestion payloads separately from summarized financial outcome ledgers.",
    statusLabel: "Planned Control",
  },
  {
    id: "token-revocation",
    title: "Instant Connector Disconnection",
    windowLabel: "Planned: Immediate",
    description:
      "Revoking a provider token immediately halts scheduled syncs while keeping existing exported audit records intact until deleted.",
    statusLabel: "Planned Control",
  },
  {
    id: "workspace-deletion",
    title: "Cascading Workspace Deletion",
    windowLabel: "Planned: Self-serve + Verification",
    description:
      "Workspace owners will be able to trigger full deletion of workspace records, connector tokens, and evidence logs after final export.",
    statusLabel: "Planned Control",
  },
];
