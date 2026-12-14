import {
  SIMULATED_DEFAULT_REPLY,
  SIMULATED_ROAS_GAP_REPLY,
  SIMULATED_UNSETTLED_COD_REPLY,
} from "@/mocks/copilot-responses.mock";
import type {
  CopilotActionDraft,
  CopilotEvidenceSource,
  CopilotMessage,
  CopilotThread,
} from "@/types/copilot.type";

export function buildSimulatedCopilotReply(promptText: string): CopilotMessage {
  const normalized = promptText.toLowerCase();
  const timestamp = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const id = `msg-${Date.now()}`;

  if (
    normalized.includes("roas") ||
    normalized.includes("rto") ||
    normalized.includes("chattogram") ||
    normalized.includes("campaign")
  ) {
    return { id, timestamp, ...SIMULATED_ROAS_GAP_REPLY };
  }

  if (
    normalized.includes("cod") ||
    normalized.includes("unsettled") ||
    normalized.includes("parcel") ||
    normalized.includes("5 days")
  ) {
    return { id, timestamp, ...SIMULATED_UNSETTLED_COD_REPLY };
  }

  return { id, timestamp, ...SIMULATED_DEFAULT_REPLY };
}

export function collectThreadCitations(
  thread: CopilotThread,
): readonly CopilotEvidenceSource[] {
  const seen = new Map<string, CopilotEvidenceSource>();
  for (const message of thread.messages) {
    if (!message.citations) continue;
    for (const citation of message.citations) {
      if (!seen.has(citation.id)) {
        seen.set(citation.id, citation);
      }
    }
  }
  return Array.from(seen.values());
}

export function getLatestActionDraft(
  thread: CopilotThread,
): CopilotActionDraft | null {
  for (let i = thread.messages.length - 1; i >= 0; i -= 1) {
    const draft = thread.messages[i]?.actionDraft;
    if (draft) return draft;
  }
  return null;
}

export function createBlankCopilotThread(): CopilotThread {
  return {
    id: `thread-${Date.now()}`,
    title: "New Profit & Outcome Briefing",
    timeframeGroup: "Today",
    updatedAt: "Just now",
    status: "monitoring",
    workspaceName: "Dhaka Thread Co.",
    scopeSummary: "Last 30 days · Meta Ads + Steadfast + Pathao + COGS v2.4",
    messages: [
      {
        id: `msg-welcome-${Date.now()}`,
        role: "assistant",
        timestamp: "Now",
        confidenceScore: 95,
        confidenceLabel: "Ready · Grounded in Dhaka Thread Co. (BDT)",
        content:
          "Ask about verified ROAS vs. platform claims, courier RTO spikes, SKU contribution margins, or unsettled COD parcels. Every answer cites ledger records and flags confidence limits.",
        citations: [],
        nextActions: [],
      },
    ],
  };
}
