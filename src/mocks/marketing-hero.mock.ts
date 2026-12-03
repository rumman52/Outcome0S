import type { HeroEvidenceRecord } from "@/types/marketing.type";

/**
 * Illustrative static demonstration record for the landing hero evidence ledger.
 * Uses Bangladeshi e-commerce COD demo context (BDT workspace).
 */
export const HERO_EVIDENCE_RECORD_MOCK: HeroEvidenceRecord = {
  mastheadTitle: "Evidence ledger",
  workspaceTag: "SAMPLE WORKSPACE",
  recordCode: "OUTCOME RECORD / 1042",
  recordTag: "Illustrative",
  statusTitle: "Delivered & paid",
  orderSubtitle: "Order #1042 · Dhaka, Bangladesh",
  currency: "BDT",
  steps: [
    {
      sequence: "01",
      label: "Checkout recorded",
      timestamp: "10:08",
    },
    {
      sequence: "02",
      label: "Courier marked delivered",
      timestamp: "14:31",
    },
    {
      sequence: "03",
      label: "Payment settled",
      timestamp: "16:42",
    },
  ],
  verifiedLabel: "Verified",
  ruleVersion: "Rule v1.2",
  footnote: "One outcome, from first event to verified result.",
};

