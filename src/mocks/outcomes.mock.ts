import type { LedgerOutcome } from "@/types/outcomes.type";

export const LEDGER_OUTCOMES: readonly LedgerOutcome[] = [
  {
    id: "OUT-8492",
    order: "#ORD-8492",
    type: "COD delivery",
    source: "Meta Ads",
    reported: 2450,
    verified: 2450,
    status: "verified",
    updated: "2026-12-04",
    explanation:
      "Order, delivery and COD settlement agree. The collected amount meets the delivery rule.",
    issue: "No missing or conflicting evidence.",
    attribution:
      "Meta Ads reported this order. Verification confirms the outcome, not advertising causation.",
    audit: "Dec 4, 2026 · Rule v2.4 applied to matching evidence.",
    evidence: [
      {
        title: "Order confirmed",
        detail: "Store order accepted for ৳2,450.",
        state: "Matched",
        date: "Dec 2",
      },
      {
        title: "Courier delivery",
        detail: "Steadfast proof of delivery received.",
        state: "Matched",
        date: "Dec 3",
      },
      {
        title: "COD settlement",
        detail: "৳2,450 collected and settled.",
        state: "Matched",
        date: "Dec 4",
      },
      {
        title: "Refunds & returns",
        detail: "No refund or return recorded.",
        state: "Clear",
        date: "Dec 4",
      },
    ],
  },
  {
    id: "OUT-8491",
    order: "#ORD-8491",
    type: "COD delivery",
    source: "Google Ads",
    reported: 1680,
    verified: null,
    status: "pending",
    updated: "2026-12-04",
    explanation:
      "The order is confirmed, but proof of delivery is still missing. No value is verified yet.",
    issue: "Pathao proof of delivery and COD settlement are outstanding.",
    attribution:
      "Google Ads reported this order; attribution has not been independently assessed.",
    audit: "Dec 4, 2026 · Awaiting delivery evidence under rule v2.4.",
    evidence: [
      {
        title: "Order confirmed",
        detail: "Store order accepted for ৳1,680.",
        state: "Matched",
        date: "Dec 2",
      },
      {
        title: "Courier delivery",
        detail: "Pathao proof of delivery has not arrived.",
        state: "Missing",
        date: "Dec 4",
      },
      {
        title: "COD settlement",
        detail: "Settlement is awaiting delivery confirmation.",
        state: "Pending",
        date: "Dec 4",
      },
      {
        title: "Refunds & returns",
        detail: "No refund or return recorded.",
        state: "Clear",
        date: "Dec 4",
      },
    ],
  },
  {
    id: "OUT-8489",
    order: "#ORD-8489",
    type: "COD delivery",
    source: "Meta Ads",
    reported: 2150,
    verified: 0,
    status: "rejected",
    updated: "2026-12-04",
    explanation:
      "The parcel was returned to origin without collection, so it does not qualify as a verified delivery.",
    issue: "RedX return conflicts with the reported conversion.",
    attribution:
      "Meta Ads reported this order. The reported conversion is excluded from verified value.",
    audit: "Dec 4, 2026 · Return evidence excluded outcome under rule v2.4.",
    evidence: [
      {
        title: "Order confirmed",
        detail: "Store order accepted for ৳2,150.",
        state: "Matched",
        date: "Dec 1",
      },
      {
        title: "Courier delivery",
        detail: "RedX marked the parcel returned to origin.",
        state: "Returned",
        date: "Dec 3",
      },
      {
        title: "COD settlement",
        detail: "No payment collected.",
        state: "Not collected",
        date: "Dec 3",
      },
      {
        title: "Refunds & returns",
        detail: "Return to origin recorded; ৳130 courier cost.",
        state: "Returned",
        date: "Dec 4",
      },
    ],
  },
  {
    id: "OUT-8485",
    order: "#ORD-8485",
    type: "COD delivery",
    source: "WhatsApp",
    reported: 3100,
    verified: 3100,
    status: "verified",
    updated: "2026-12-04",
    explanation:
      "Delivery and cash settlement match the confirmed order amount.",
    issue: "No missing or conflicting evidence.",
    attribution:
      "WhatsApp is the recorded source; this does not establish causation.",
    audit: "Dec 4, 2026 · Rule v2.4 applied to matching evidence.",
    evidence: [
      {
        title: "Order confirmed",
        detail: "Order accepted for ৳3,100.",
        state: "Matched",
        date: "Dec 1",
      },
      {
        title: "Courier delivery",
        detail: "Steadfast proof of delivery received.",
        state: "Matched",
        date: "Dec 3",
      },
      {
        title: "COD settlement",
        detail: "৳3,100 collected and settled.",
        state: "Matched",
        date: "Dec 4",
      },
      {
        title: "Refunds & returns",
        detail: "No refund or return recorded.",
        state: "Clear",
        date: "Dec 4",
      },
    ],
  },
  {
    id: "OUT-8482",
    order: "#ORD-8482",
    type: "COD delivery",
    source: "Organic",
    reported: 1950,
    verified: 1950,
    status: "verified",
    updated: "2026-12-04",
    explanation:
      "Order, delivery and settlement evidence agree on the collected amount.",
    issue: "No missing or conflicting evidence.",
    attribution:
      "Organic is the recorded source; causation is not established.",
    audit: "Dec 4, 2026 · Rule v2.4 applied to matching evidence.",
    evidence: [
      {
        title: "Order confirmed",
        detail: "Order accepted for ৳1,950.",
        state: "Matched",
        date: "Dec 1",
      },
      {
        title: "Courier delivery",
        detail: "Steadfast proof of delivery received.",
        state: "Matched",
        date: "Dec 3",
      },
      {
        title: "COD settlement",
        detail: "৳1,950 collected and settled.",
        state: "Matched",
        date: "Dec 4",
      },
      {
        title: "Refunds & returns",
        detail: "No refund or return recorded.",
        state: "Clear",
        date: "Dec 4",
      },
    ],
  },
];
