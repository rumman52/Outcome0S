import type { EvidenceRecord } from "@/types/home.type";
import type { ProblemComparisonData } from "@/types/landing.type";

/**
 * Sample outcome record used in the hero evidence ledger preview (BDT demo).
 */
export const SAMPLE_EVIDENCE_RECORD: EvidenceRecord = {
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

/**
 * Illustrative Bangladesh commerce net contribution comparison (BDT demo).
 */
export const PROBLEM_COMPARISON_MOCK: ProblemComparisonData = {
  eyebrow: "EXAMPLE · BANGLADESH COMMERCE",
  kpiLabel: "Net contribution",
  kpiValueBdt: "৳18,450",
  statusLabel: "Verified view",
  rows: [
    { label: "Reported orders", value: "128" },
    { label: "Returned / unsettled", value: "26" },
    { label: "Delivered & paid", value: "102" },
  ],
  footnote:
    "Illustrative figures. Fees and exclusions are shown in the workspace.",
};
