import type { LedgerOutcome } from "@/types/outcomes.type";

export const DISPUTED_OUTCOMES: readonly LedgerOutcome[] = [
  {
    id: "OUT-8478",
    order: "#ORD-8478",
    type: "COD delivery",
    source: "Meta Ads",
    reported: 2800,
    verified: null,
    status: "disputed",
    updated: "2026-12-03",
    explanation:
      "Delivery is recorded, but the settlement amount differs from the order. Review is required.",
    issue: "Courier reports ৳2,500 collected against a ৳2,800 order.",
    attribution:
      "Meta Ads reported this order; the source is not proof of causation.",
    audit: "Dec 3, 2026 · Amount mismatch flagged for review under rule v2.4.",
    evidence: [
      {
        title: "Order confirmed",
        detail: "Order accepted for ৳2,800.",
        state: "Matched",
        date: "Dec 1",
      },
      {
        title: "Courier delivery",
        detail: "Pathao proof of delivery received.",
        state: "Matched",
        date: "Dec 2",
      },
      {
        title: "COD settlement",
        detail: "৳2,500 reported collected; amount differs.",
        state: "Conflict",
        date: "Dec 3",
      },
      {
        title: "Refunds & returns",
        detail: "No refund recorded to explain the difference.",
        state: "Review",
        date: "Dec 3",
      },
    ],
  },
];
