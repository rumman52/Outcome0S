"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";

import { WorkspaceEvidence } from "@/components/dashboard/connected/workspace-evidence";
import { WorkspaceManagement } from "@/components/dashboard/connected/workspace-management";
import { WorkspaceSummary } from "@/components/dashboard/connected/workspace-summary";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { Button, LinkButton } from "@/components/ui/button";
import { CONNECTION_MODE } from "@/constants/connection.constant";
import { DASHBOARD_ROUTE_LABELS } from "@/constants/dashboard-nav.constant";
import {
  loadWorkspace,
  submitSandboxAction,
  WorkspaceError,
} from "@/lib/workspace-api";
import type {
  WorkspaceState,
  WorkspaceViewProps,
} from "@/types/workspace.type";

export function WorkspaceView({ path }: WorkspaceViewProps) {
  const [state, setState] = useState<WorkspaceState>({ status: "loading" });
  const [revision, setRevision] = useState(0);
  const pending = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    loadWorkspace(path, signal).then(
      (data) => {
        if (!signal.aborted) setState({ status: "ready", data });
      },
      (error) => {
        if (!signal.aborted) setState(failure(error));
      },
    );
    return () => {
      controller.abort();
      pending.current?.abort();
    };
  }, [path, revision]);

  function refresh() {
    setState({ status: "loading" });
    setRevision((value) => value + 1);
  }

  async function submit(action: "approve" | "verify", id: string) {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setState({ status: "loading" });
    try {
      await submitSandboxAction(action, id, controller.signal);
      if (!controller.signal.aborted) refresh();
    } catch (error) {
      if (!controller.signal.aborted) setState(failure(error));
    } finally {
      pending.current = null;
    }
  }

  const data = state.status === "ready" ? state.data : null;
  return (
    <DashboardContent className="gap-5 py-5">
      <DashboardPageHeader
        title={DASHBOARD_ROUTE_LABELS[path] ?? "Workspace"}
        badgeLabel={
          CONNECTION_MODE === "sandbox" ? "API sandbox · BDT" : "PostgreSQL"
        }
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={refresh}
            disabled={state.status === "loading"}
          >
            <RefreshCw aria-hidden="true" />
            Refresh
          </Button>
        }
      />
      {state.status === "loading" ? (
        <p role="status">Loading workspace…</p>
      ) : null}
      {state.status === "error" ? (
        <div role="alert" className="space-y-4">
          <p>{state.message}</p>
          {state.signedOut ? (
            <LinkButton href="/login">Sign in</LinkButton>
          ) : (
            <Button onClick={refresh}>Retry</Button>
          )}
        </div>
      ) : null}
      {data?.kind === "dashboard" ? (
        <WorkspaceSummary path={path} summary={data.summary} />
      ) : null}
      {data?.kind === "evidence" ? (
        <WorkspaceEvidence path={path} {...data} submit={submit} />
      ) : null}
      {data && data.kind !== "dashboard" && data.kind !== "evidence" ? (
        <WorkspaceManagement data={data} />
      ) : null}
    </DashboardContent>
  );
}

function failure(error: unknown): WorkspaceState {
  return {
    status: "error",
    signedOut: error instanceof WorkspaceError && error.status === 401,
    message:
      error instanceof WorkspaceError
        ? error.message
        : "Unable to reach the API. Check the connection and retry.",
  };
}
