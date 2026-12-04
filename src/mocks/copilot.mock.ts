import type { CopilotThread } from "@/types/copilot.type";

export const INITIAL_COPILOT_THREADS: readonly CopilotThread[] = [
  {
    id: "thread-eid-linen",
    title: "Eid Linen — Budget Shift & Verified ROAS",
    timeframeGroup: "Today",
    updatedAt: "18m ago",
    status: "action_pending",
    workspaceName: "Dhaka Thread Co.",
    scopeSummary: "Last 30 days · Meta Ads + Steadfast + COGS v2.4",
    messages: [
      {
        id: "msg-1",
        role: "user",
        timestamp: "14:42",
        content:
          "Compare Eid Linen Collection against Festive Panjabi on verified cash collected, and tell me if we should shift daily Meta budget.",
      },
      {
        id: "msg-2",
        role: "assistant",
        timestamp: "14:42",
        confidenceScore: 89,
        confidenceLabel: "89% Confidence · 312 settled parcels",
        content:
          "Eid Linen Collection is generating 4.2x Verified ROAS after courier fees and RTO deductions, outperforming Festive Panjabi (2.4x Verified ROAS) despite Meta reporting similar 5.1x–5.4x platform ROAS for both. Reallocating +৳15,000/day from Festive Panjabi broad retargeting into Eid Linen Dhaka-Metro ad sets is projected to add +৳42,000 net contribution over 14 days.",
        limitationNote:
          "14 parcels from yesterday's Dhaka South dispatch are still in transit with Steadfast; final Eid Linen RTO may shift by ±1.8%.",
        metrics: [
          {
            label: "Eid Linen Verified ROAS",
            value: "4.2x",
            delta: "vs. 5.4x Meta reported",
            tone: "positive",
          },
          {
            label: "Panjabi Verified ROAS",
            value: "2.4x",
            delta: "19.4% COD return rate",
            tone: "warning",
          },
          {
            label: "Projected 14d Lift",
            value: "+৳42,000",
            delta: "After COGS & courier",
            tone: "positive",
          },
        ],
        citations: [
          {
            id: "cit-sf-884",
            title: "Steadfast COD Settlement #SF-884",
            provider: "Steadfast Courier",
            recordRef: "BATCH-SF-884",
            metricValue: "৳1,48,200 net",
            status: "verified",
            verifiedAt: "Today, 14:15",
            summary:
              "42 Eid Linen parcels delivered & settled in Dhaka Metro; 2 RTOs deducted (4.5% return rate).",
          },
          {
            id: "cit-meta-eid",
            title: "Meta Ad Set · Eid Linen Video v3",
            provider: "Meta Ads",
            recordRef: "ADSET-9921",
            metricValue: "৳35,280 spend",
            status: "verified",
            verifiedAt: "Today, 14:00",
            summary:
              "Platform reported 191 purchases (৳1,90,512 gross); 148 verified cash-collected after 14d COD window.",
          },
          {
            id: "cit-rule-v24",
            title: "Outcome Contract Rule v2.4",
            provider: "Verification Engine",
            recordRef: "RULE-COD-14D",
            metricValue: "৳110/parcel fee",
            status: "pending",
            verifiedAt: "Active policy",
            summary:
              "Excludes in-transit parcels and deducts ৳110 average Steadfast COD + return logistics cost.",
          },
        ],
        nextActions: [
          {
            id: "act-draft",
            label: "Review Budget Draft",
            intent: "open_draft",
          },
          {
            id: "act-ledger",
            label: "Open Outcome Ledger",
            intent: "navigate",
            href: "/dashboard/outcomes",
          },
        ],
        actionDraft: {
          id: "draft-eid-shift",
          title: "Shift +৳15,000/day to Eid Linen Dhaka-Metro",
          channel: "Meta Ads · Campaign #204",
          budgetChangeBdt: "+৳15,000 / day",
          projectedLiftBdt: "+৳42,000 / 14d",
          confidenceLabel: "89% confidence · Approval required",
          guardrailNote:
            "Enforces a +20% daily cap and pauses automatically if Dhaka RTO exceeds 9%.",
          status: "pending",
        },
      },
    ],
  },
  {
    id: "thread-ctg-rto",
    title: "Chattogram COD RTO Spike Investigation",
    timeframeGroup: "Today",
    updatedAt: "2h ago",
    status: "reviewed",
    workspaceName: "Dhaka Thread Co.",
    scopeSummary: "Last 7 days · Pathao + Steadfast Regional Logs",
    messages: [
      {
        id: "msg-ctg-1",
        role: "user",
        timestamp: "12:10",
        content:
          "Why did Chattogram COD return-to-origin rise from 11% to 18.6% this week?",
      },
      {
        id: "msg-ctg-2",
        role: "assistant",
        timestamp: "12:10",
        confidenceScore: 84,
        confidenceLabel: "84% Confidence · 96 regional parcels",
        content:
          "Two factors drove the Chattogram RTO jump: 11 unconfirmed Messenger orders placed after 11:00 PM failed phone verification at the Halishahar hub, and a broad-interest Meta ad set shifted 34% of spend outside Chattogram city limits where Pathao delivery attempts take 4+ days.",
        limitationNote:
          "RedX regional sync is 6 hours behind Pathao; 8 suburban parcels remain marked 'Attempted'.",
        metrics: [
          {
            label: "Chattogram RTO",
            value: "18.6%",
            delta: "+7.6 pts vs. 30d avg",
            tone: "warning",
          },
          {
            label: "Lost Courier Fees",
            value: "৳8,470",
            delta: "77 failed/returned parcels",
            tone: "warning",
          },
          {
            label: "Verified Net Saved",
            value: "৳24,500",
            delta: "If pre-dispatch OTP enabled",
            tone: "positive",
          },
        ],
        citations: [
          {
            id: "cit-pathao-ctg",
            title: "Pathao Hub Log · Halishahar",
            provider: "Pathao Courier",
            recordRef: "HUB-CTG-04",
            metricValue: "18.6% RTO",
            status: "conflict",
            verifiedAt: "Today, 11:50",
            summary:
              "18 parcels returned due to unreachable customer phone numbers on first attempt.",
          },
          {
            id: "cit-inbox-late",
            title: "Unified Inbox · Late-Night COD Orders",
            provider: "Messenger / WhatsApp",
            recordRef: "INBOX-11PM",
            metricValue: "11 orders",
            status: "verified",
            verifiedAt: "Today, 11:30",
            summary:
              "Orders confirmed via automated reply without human phone call verification.",
          },
        ],
        nextActions: [
          {
            id: "act-inbox",
            label: "Inspect Unified Inbox",
            intent: "navigate",
            href: "/dashboard/inbox",
          },
        ],
      },
    ],
  },
  {
    id: "thread-panjabi-margin",
    title: "Cotton Panjabi SKU Margin & Fee Erosion",
    timeframeGroup: "Earlier this week",
    updatedAt: "2d ago",
    status: "monitoring",
    workspaceName: "Dhaka Thread Co.",
    scopeSummary: "Last 30 days · Product Catalog + COGS Rules",
    messages: [
      {
        id: "msg-pan-1",
        role: "user",
        timestamp: "Dec 2",
        content:
          "Which Cotton Panjabi SKUs look profitable on Shopify but lose money after COD fees?",
      },
      {
        id: "msg-pan-2",
        role: "assistant",
        timestamp: "Dec 2",
        confidenceScore: 92,
        confidenceLabel: "92% Confidence · 410 SKU units",
        content:
          "Olive Jacquard Panjabi (SKU-PJ-08) shows ৳1,450 gross margin on Shopify, but after 19.4% RTO logistics, 1.5% COD settlement fee, and ৳390 blended Meta CPA, net contribution drops to +৳68/unit.",
        limitationNote:
          "Restock batch #4 COGS rose ৳45/unit; verify December unit cost in Product Catalog.",
        metrics: [
          { label: "Shopify Gross Margin", value: "৳1,450", tone: "neutral" },
          {
            label: "True Net Contribution",
            value: "+৳68 / unit",
            delta: "-95% after RTO & CPA",
            tone: "warning",
          },
        ],
        citations: [
          {
            id: "cit-sku-pj08",
            title: "SKU-PJ-08 Unit Economics",
            provider: "Product Catalog",
            recordRef: "SKU-PJ-08",
            metricValue: "+৳68 net/unit",
            status: "verified",
            verifiedAt: "Dec 2, 16:20",
            summary:
              "Price ৳2,450 minus COGS ৳1,000, blended CPA ৳390, COD & RTO drag ৳992.",
          },
        ],
        nextActions: [
          {
            id: "act-products",
            label: "Open Products Catalog",
            intent: "navigate",
            href: "/dashboard/products",
          },
        ],
      },
    ],
  },
];
