import type {
  CopilotDraftStatus,
  CopilotEvidenceStatus,
  CopilotPromptPreset,
  CopilotThreadStatus,
} from "@/types/copilot.type";

export const COPILOT_CONTEXT_SOURCES: readonly string[] = [
  "Meta Ads (BDT)",
  "Steadfast COD",
  "Pathao Courier",
  "Shopify Store",
  "COGS Rules v2.4",
];

export const COPILOT_PROMPT_PRESETS: readonly CopilotPromptPreset[] = [
  {
    id: "preset-roas-gap",
    label: "Audit ROAS vs. cash collected",
    prompt:
      "Which active Meta campaigns show high reported ROAS but weak net contribution after RTO?",
  },
  {
    id: "preset-ctg-rto",
    label: "Chattogram RTO spike",
    prompt:
      "Why did Chattogram COD return-to-origin rise over the last 7 days?",
  },
  {
    id: "preset-unsettled-cod",
    label: "Unsettled COD > 5 days",
    prompt:
      "List unsettled COD parcels older than 5 days that are holding up verified revenue.",
  },
];

export const COPILOT_THREAD_STATUS_META: Record<
  CopilotThreadStatus,
  { label: string; variant: "verified" | "pending" | "neutral" }
> = {
  action_pending: { label: "Approval Pending", variant: "pending" },
  reviewed: { label: "Reviewed", variant: "verified" },
  monitoring: { label: "Monitoring", variant: "neutral" },
};

export const COPILOT_EVIDENCE_STATUS_META: Record<
  CopilotEvidenceStatus,
  { label: string; variant: "verified" | "pending" | "rejected" }
> = {
  verified: { label: "Verified", variant: "verified" },
  pending: { label: "In Transit", variant: "pending" },
  conflict: { label: "Conflict", variant: "rejected" },
};

export const COPILOT_DRAFT_STATUS_META: Record<
  CopilotDraftStatus,
  { label: string; variant: "verified" | "pending" | "rejected" | "neutral" }
> = {
  pending: { label: "Pending Approval", variant: "pending" },
  approved: { label: "Approved", variant: "verified" },
  held: { label: "On Hold", variant: "neutral" },
  dismissed: { label: "Dismissed", variant: "rejected" },
};
