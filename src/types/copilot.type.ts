export type CopilotThreadStatus = "action_pending" | "reviewed" | "monitoring";

export type CopilotEvidenceStatus = "verified" | "pending" | "conflict";

export type CopilotEvidenceSource = {
  id: string;
  title: string;
  provider: string;
  recordRef: string;
  metricValue: string;
  status: CopilotEvidenceStatus;
  verifiedAt: string;
  summary: string;
};

export type CopilotMetricHighlight = {
  label: string;
  value: string;
  delta?: string;
  tone?: "positive" | "neutral" | "warning";
};

export type CopilotNextAction = {
  id: string;
  label: string;
  intent: "inspect_evidence" | "open_draft" | "navigate" | "ask_followup";
  href?: string;
  followUpPrompt?: string;
};

export type CopilotDraftStatus = "pending" | "approved" | "held" | "dismissed";

export type CopilotActionDraft = {
  id: string;
  title: string;
  channel: string;
  budgetChangeBdt: string;
  projectedLiftBdt: string;
  confidenceLabel: string;
  guardrailNote: string;
  status: CopilotDraftStatus;
};

export type CopilotMessage = {
  id: string;
  role: "user" | "assistant";
  timestamp: string;
  content: string;
  confidenceScore?: number;
  confidenceLabel?: string;
  limitationNote?: string;
  metrics?: readonly CopilotMetricHighlight[];
  citations?: readonly CopilotEvidenceSource[];
  nextActions?: readonly CopilotNextAction[];
  actionDraft?: CopilotActionDraft;
};

export type CopilotThread = {
  id: string;
  title: string;
  timeframeGroup: "Today" | "Earlier this week";
  updatedAt: string;
  status: CopilotThreadStatus;
  workspaceName: string;
  scopeSummary: string;
  messages: readonly CopilotMessage[];
};

export type CopilotPromptPreset = {
  id: string;
  label: string;
  prompt: string;
};

export type CopilotHistorySidebarProps = {
  threads: readonly CopilotThread[];
  activeThreadId: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectThread: (threadId: string) => void;
  onNewBriefing: () => void;
};

export type CopilotMessageCardProps = {
  message: CopilotMessage;
  selectedCitationId: string | null;
  onSelectCitation: (citationId: string) => void;
  onTriggerAction: (action: CopilotNextAction) => void;
};

export type CopilotThreadPanelProps = {
  thread: CopilotThread;
  isAnalyzing: boolean;
  selectedCitationId: string | null;
  onSelectCitation: (citationId: string) => void;
  onTriggerAction: (action: CopilotNextAction) => void;
  onOpenMobileHistory: () => void;
  onOpenMobileEvidence: () => void;
};

export type CopilotComposerProps = {
  value: string;
  isAnalyzing: boolean;
  presets: readonly CopilotPromptPreset[];
  onChange: (value: string) => void;
  onSubmit: (promptText?: string) => void;
};

export type CopilotEvidencePanelProps = {
  citations: readonly CopilotEvidenceSource[];
  selectedCitationId: string | null;
  onSelectCitation: (citationId: string) => void;
  actionDraft: CopilotActionDraft | null;
  onUpdateDraftStatus: (draftId: string, status: CopilotDraftStatus) => void;
};

export type CopilotActionDraftCardProps = {
  draft: CopilotActionDraft;
  onUpdateStatus: (draftId: string, status: CopilotDraftStatus) => void;
};
