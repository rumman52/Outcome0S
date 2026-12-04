export type OutcomeStatus = "verified" | "pending" | "rejected" | "disputed";
export type EvidenceItem = {
  title: string;
  detail: string;
  state: string;
  date: string;
};
export type LedgerOutcome = {
  id: string;
  order: string;
  type: string;
  source: string;
  reported: number;
  verified: number | null;
  status: OutcomeStatus;
  updated: string;
  evidence: EvidenceItem[];
  explanation: string;
  issue: string;
  attribution: string;
  audit: string;
};
export type OutcomeDetailProps = {
  outcome: LedgerOutcome | null;
  onClose: () => void;
};
export type OutcomeTableProps = {
  outcomes: readonly LedgerOutcome[];
  onInspect: (outcome: LedgerOutcome) => void;
};
