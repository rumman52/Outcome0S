"use client";

import { useState, useSyncExternalStore } from "react";

import { Button, LinkButton } from "@/components/ui/button";
import { CONNECTION_MODE } from "@/constants/connection.constant";
import { sandboxSession, WorkspaceError } from "@/lib/workspace-api";
import type { SessionButtonProps } from "@/types/workspace.type";

function subscribe() {
  return () => undefined;
}

export function WorkspaceSession({ action }: SessionButtonProps) {
  // A server-rendered button cannot submit a cookie-based session until hydration.
  const interactive = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const login = action === "sign-in";
  if (CONNECTION_MODE === "workspace") {
    return login ? (
      <LinkButton href="/dashboard">Open workspace</LinkButton>
    ) : (
      <span className="text-xs text-muted-foreground">Managed access</span>
    );
  }
  async function run() {
    setPending(true);
    setError("");
    try {
      await sandboxSession(action);
    } catch (reason) {
      setError(
        reason instanceof WorkspaceError
          ? reason.message
          : "API unavailable. Please try again.",
      );
      setPending(false);
    }
  }
  return (
    <div className="flex flex-col gap-2">
      {login ? (
        <p className="text-sm text-muted-foreground">
          Use the local demo account. Orders stay in this sandbox and no
          messages are sent.
        </p>
      ) : null}
      <Button
        variant={login ? "default" : "outline"}
        size={login ? "lg" : "sm"}
        onClick={run}
        disabled={!interactive || pending}
        aria-busy={pending}
      >
        {pending
          ? "Please wait…"
          : login
            ? "Open sandbox workspace"
            : "Sign out"}
      </Button>
      {error ? (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
