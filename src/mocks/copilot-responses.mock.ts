import type { CopilotMessage } from "@/types/copilot.type";

export const SIMULATED_ROAS_GAP_REPLY: Omit<
  CopilotMessage,
  "id" | "timestamp"
> = {
  role: "assistant",
  confidenceScore: 91,
  confidenceLabel: "91% Confidence · 520 verified orders",
  content:
    "Two Meta campaigns show a wide gap between platform-reported ROAS and verified cash collected: 'Winter Shawl Broad' (reported 4.8x vs. 2.1x verified due to 22% outside-Dhaka RTO) and 'Festive Panjabi Retarget' (reported 5.1x vs. 2.4x verified). Meanwhile, 'Eid Linen Search + Reels' holds 4.2x verified ROAS with only 4.5% RTO.",
  limitationNote:
    "Excludes 19 RedX parcels dispatched within the last 48 hours whose COD settlement is still pending.",
  metrics: [
    {
      label: "Winter Shawl Gap",
      value: "-2.7x ROAS",
      delta: "22% outside-Dhaka RTO",
      tone: "warning",
    },
    {
      label: "Reclaimable Ad Waste",
      value: "৳38,400 / wk",
      delta: "Pause outside-Dhaka broad",
      tone: "positive",
    },
  ],
  citations: [
    {
      id: "cit-meta-shawl",
      title: "Meta Campaign · Winter Shawl Broad",
      provider: "Meta Ads",
      recordRef: "CMP-409",
      metricValue: "2.1x Verified",
      status: "conflict",
      verifiedAt: "Just now",
      summary:
        "Reported ৳2,16,000 conversion value; Steadfast + RedX settled ৳94,500 net cash.",
    },
    {
      id: "cit-sf-reconcile",
      title: "Courier Settlement Summary",
      provider: "Steadfast + RedX",
      recordRef: "BATCH-DEC-04",
      metricValue: "95.5% Dhaka rate",
      status: "verified",
      verifiedAt: "Just now",
      summary:
        "Dhaka Metro COD delivery rate remains 95.5% vs. 78.0% for unverified district orders.",
    },
  ],
  nextActions: [
    {
      id: "act-cmp",
      label: "Inspect Campaigns",
      intent: "navigate",
      href: "/dashboard/campaigns",
    },
  ],
};

export const SIMULATED_UNSETTLED_COD_REPLY: Omit<
  CopilotMessage,
  "id" | "timestamp"
> = {
  role: "assistant",
  confidenceScore: 94,
  confidenceLabel: "94% Confidence · Direct courier feed",
  content:
    "27 COD parcels older than 5 days represent ৳64,850 in pending cash collection. 18 are with Steadfast in Sylhet & Cumilla awaiting hub transfer, and 9 are marked 'Delivered — Payout Pending' in RedX's weekly settlement cycle.",
  limitationNote:
    "RedX payout batches settle every Tuesday and Friday; 9 parcels are scheduled for tomorrow's payout.",
  metrics: [
    {
      label: "Pending COD > 5d",
      value: "৳64,850",
      delta: "27 parcels",
      tone: "warning",
    },
    {
      label: "Scheduled Tomorrow",
      value: "৳21,400",
      delta: "9 RedX delivered parcels",
      tone: "positive",
    },
  ],
  citations: [
    {
      id: "cit-cod-aging",
      title: "COD Aging Bucket (> 5 Days)",
      provider: "Steadfast + RedX",
      recordRef: "COD-AGE-5D",
      metricValue: "৳64,850 held",
      status: "pending",
      verifiedAt: "Just now",
      summary:
        "18 in-transit regional parcels + 9 delivered parcels awaiting Tuesday/Friday remittance.",
    },
  ],
  nextActions: [
    {
      id: "act-orders",
      label: "Review Orders & COD",
      intent: "navigate",
      href: "/dashboard/orders",
    },
  ],
};

export const SIMULATED_DEFAULT_REPLY: Omit<CopilotMessage, "id" | "timestamp"> =
  {
    role: "assistant",
    confidenceScore: 86,
    confidenceLabel: "86% Confidence · Dhaka Thread Co. (30d)",
    content:
      "Based on reconciled Dhaka Thread Co. data over the last 30 days, verified net cash collected is ৳14,82,400 against ৳18,90,000 gross placed orders. Contribution profit stands at ৳4,12,800 after COGS, courier fees, and ৳3,52,950 in Meta + Google ad spend.",
    limitationNote:
      "Excludes unsettled courier payouts from the last 48 hours and in-transit COD dispatches.",
    metrics: [
      {
        label: "Verified Cash Collected",
        value: "৳14,82,400",
        delta: "78.4% of gross placed",
        tone: "positive",
      },
      {
        label: "Contribution Profit",
        value: "৳4,12,800",
        delta: "27.8% net margin",
        tone: "positive",
      },
    ],
    citations: [
      {
        id: "cit-overview-30d",
        title: "30-Day Profit & Outcome Snapshot",
        provider: "OutcomeOS Ledger",
        recordRef: "LEDGER-30D",
        metricValue: "৳4,12,800 net",
        status: "verified",
        verifiedAt: "Just now",
        summary:
          "Aggregates verified Steadfast, Pathao, RedX settlements minus COGS Rules v2.4.",
      },
    ],
    nextActions: [
      {
        id: "act-outcomes-view",
        label: "Open Outcome Ledger",
        intent: "navigate",
        href: "/dashboard/outcomes",
      },
    ],
  };
