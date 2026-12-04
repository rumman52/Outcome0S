import type {
  EvidenceSourceCard,
  IngestModePreview,
  ProfitWaterfallRow,
  RuleCriterion,
  VerificationRecordRow,
} from "@/types/how-it-works.type";

export const INGEST_MODES_MOCK: readonly IngestModePreview[] = [
  {
    id: "csv",
    tabLabel: "CSV Import",
    headline: "orders_nov_dhaka.csv",
    helperText: "3 sample rows mapped · No API keys required",
    badgeText: "Zero-setup start",
    csvRows: [
      {
        orderId: "ORD-4821",
        customerZone: "Dhanmondi, Dhaka",
        codAmount: "৳ 2,450",
        courier: "Steadfast",
        status: "Delivered",
      },
      {
        orderId: "ORD-4822",
        customerZone: "Agrabad, Chattogram",
        codAmount: "৳ 1,890",
        courier: "Pathao",
        status: "In Transit",
      },
      {
        orderId: "ORD-4823",
        customerZone: "Uttara, Dhaka",
        codAmount: "৳ 3,100",
        courier: "RedX",
        status: "RTO Returned",
      },
    ],
  },
  {
    id: "demo",
    tabLabel: "Demo Workspace",
    headline: "Dhaka Loom Studio (Sandbox)",
    helperText: "Pre-loaded 30-day BDT dataset · Illustrative prototype",
    badgeText: "Instant sandbox",
    demoMetrics: [
      { label: "Sample Orders", value: "1,240" },
      { label: "Verified Outcomes", value: "918" },
      { label: "Net Contribution", value: "৳ 1,84,600" },
      { label: "Courier & Payment", value: "Steadfast + bKash" },
    ],
  },
  {
    id: "connectors",
    tabLabel: "Platform Connectors",
    headline: "Optional Live Connectors",
    helperText: "Illustrative prototype integrations · Connect when ready",
    badgeText: "Optional phase",
    connectors: [
      {
        id: "meta",
        name: "Meta Ads & Pixel",
        category: "Campaign spend & clicks",
        status: "Prototype preview",
      },
      {
        id: "shopify",
        name: "Shopify / WooCommerce",
        category: "Order & SKU ledger",
        status: "Prototype preview",
      },
      {
        id: "steadfast",
        name: "Steadfast / Pathao / RedX",
        category: "COD delivery & RTO",
        status: "Prototype preview",
      },
      {
        id: "bkash",
        name: "bKash / SSLCommerz",
        category: "Payment settlement",
        status: "Prototype preview",
      },
    ],
  },
];

export const RULE_CRITERIA_MOCK: readonly RuleCriterion[] = [
  {
    id: "qualifying",
    label: "Qualifying event",
    value: "Courier Delivered + Cash Settled",
    tone: "verified",
  },
  {
    id: "evidence",
    label: "Required proof",
    value: "POD Timestamp + Settlement Batch ID",
    tone: "neutral",
  },
  {
    id: "exclusions",
    label: "Auto-exclusions",
    value: "RTO, Cancelled, Unpaid > 14 days",
    tone: "rejected",
  },
  {
    id: "window",
    label: "Attribution window",
    value: "7-day post-delivery lock (Rule v2.4)",
    tone: "neutral",
  },
];

export const EVIDENCE_TIMELINE_MOCK: readonly EvidenceSourceCard[] = [
  {
    id: "order",
    step: "01 · Campaign & Order",
    source: "Meta Ads · Eid Linen Drop",
    timestamp: "14 Nov, 10:14 AM",
    summary: "Order ORD-8842 created for ৳ 2,450 (COD, Dhaka Metro).",
    reference: "Campaign #AD-209 · SKU-LN-04",
  },
  {
    id: "delivery",
    step: "02 · Courier Delivery",
    source: "Steadfast Courier",
    timestamp: "16 Nov, 03:42 PM",
    summary: "Parcel delivered to recipient; OTP & POD confirmed.",
    reference: "Consignment #SF-90214",
  },
  {
    id: "payment",
    step: "03 · Payment Settlement",
    source: "COD Batch / bKash Merchant",
    timestamp: "17 Nov, 11:05 AM",
    summary: "৳ 2,450 collected and settled (net of ৳ 110 delivery + COD fee).",
    reference: "Settlement #BK-118",
  },
];

export const VERIFICATION_RECORDS_MOCK: readonly VerificationRecordRow[] = [
  {
    id: "rec-1",
    orderCode: "ORD-8842",
    channel: "Meta Ads · Dhaka",
    amount: "৳ 2,450",
    status: "verified",
    statusLabel: "Verified",
    evidenceNote: "Order + Steadfast POD + Settlement #BK-118 matched.",
  },
  {
    id: "rec-2",
    orderCode: "ORD-8845",
    channel: "Meta Ads · Sylhet",
    amount: "৳ 1,980",
    status: "pending",
    statusLabel: "Missing proof",
    evidenceNote: "Delivered by Pathao; awaiting COD settlement batch.",
  },
  {
    id: "rec-3",
    orderCode: "ORD-8849",
    channel: "Meta Ads · Chattogram",
    amount: "৳ 3,200",
    status: "rejected",
    statusLabel: "Conflicting",
    evidenceNote:
      "Ad pixel logged Purchase, but Steadfast marked RTO Returned.",
  },
];

export const PROFIT_WATERFALL_MOCK: readonly ProfitWaterfallRow[] = [
  {
    id: "reported",
    label: "Reported Ad Revenue",
    amount: "৳ 12,40,000",
    sharePercent: 100,
    kind: "reported",
    note: "Includes cancelled & RTO orders",
  },
  {
    id: "verified",
    label: "Verified Collected Revenue",
    amount: "৳ 9,18,000",
    sharePercent: 74,
    kind: "positive",
    note: "918 delivered & settled orders",
  },
  {
    id: "cogs",
    label: "COGS & Packaging",
    amount: "- ৳ 4,13,100",
    sharePercent: 33,
    kind: "deduction",
    note: "45% landed product cost",
  },
  {
    id: "logistics",
    label: "Courier, COD & RTO Loss",
    amount: "- ৳ 1,02,400",
    sharePercent: 8,
    kind: "deduction",
    note: "Delivery fees + 142 RTO returns",
  },
  {
    id: "adspend",
    label: "Ad Spend (Meta + Google)",
    amount: "- ৳ 2,17,900",
    sharePercent: 18,
    kind: "deduction",
    note: "Verified across active ad sets",
  },
  {
    id: "net",
    label: "Net Contribution Profit",
    amount: "৳ 1,84,600",
    sharePercent: 15,
    kind: "net",
    note: "20.1% net margin · 1.85x True ROAS",
  },
];
