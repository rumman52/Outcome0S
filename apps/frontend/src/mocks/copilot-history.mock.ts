import type { CopilotThread } from "@/types/copilot.type";

export const EARLIER_COPILOT_THREAD: CopilotThread = {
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
};
