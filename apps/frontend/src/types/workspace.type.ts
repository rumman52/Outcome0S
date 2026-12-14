import type { loadWorkspace } from "@/lib/workspace-api";
import type { z } from "zod";
import type { dashboardSchema } from "@/validators/workspace.validator";

export type WorkspaceData = Awaited<ReturnType<typeof loadWorkspace>>;
export type DashboardSummary = z.infer<typeof dashboardSchema>;
export type WorkspaceState =
  | { status: "loading" }
  | { status: "error"; message: string; signedOut: boolean }
  | { status: "ready"; data: WorkspaceData };
export type WorkspaceViewProps = { path: string };
export type SessionButtonProps = { action: "sign-in" | "sign-out" };
export type SummaryProps = WorkspaceViewProps & { summary: DashboardSummary };
export type EvidenceProps = WorkspaceViewProps &
  Extract<WorkspaceData, { kind: "evidence" }> & {
    submit: (action: "approve" | "verify", id: string) => void;
  };
export type ManagementProps = {
  data: Exclude<WorkspaceData, { kind: "dashboard" | "evidence" }>;
};
