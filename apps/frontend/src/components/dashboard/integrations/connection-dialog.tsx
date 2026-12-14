"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ConnectionDialogProps } from "@/types/integration.type";

export function ConnectionDialog({
  integration,
  onClose,
  onStatusChange,
}: ConnectionDialogProps) {
  const [stage, setStage] = useState("details");
  function close() {
    setStage("details");
    onClose();
  }
  if (!integration) return null;
  const connected = integration.status === "connected";
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{integration.name}</DialogTitle>
          <DialogDescription>
            {integration.description} This is a simulated experience; no
            provider account is accessed.
          </DialogDescription>
        </DialogHeader>
        {stage === "details" && (
          <div className="flex flex-col gap-4 text-sm">
            <div className="rounded-lg border border-border bg-background p-4">
              <p className="font-semibold">Data access preview</p>
              <p className="mt-1 text-muted-foreground">
                Read access to {integration.data.toLowerCase()}. Permissions and
                availability are subject to future provider authorization.
              </p>
            </div>
            {connected ? (
              <div className="flex flex-col gap-2">
                <p className="font-semibold">Synchronization history</p>
                <p className="text-muted-foreground">
                  Last synchronization: 14 minutes ago · Completed
                  (illustrative)
                </p>
                <p className="text-muted-foreground">
                  Yesterday · Completed (illustrative)
                </p>
                <p className="text-muted-foreground">
                  If authorization expires, reconnect to restore access.
                </p>
              </div>
            ) : (
              <p className="text-muted-foreground">
                Account and asset selection will be shown during a future
                connection. No credentials are collected here.
              </p>
            )}
            {integration.status === "planned" && (
              <p className="text-muted-foreground">
                This connection is planned and is not currently available.
                Provider access and partnership are not implied.
              </p>
            )}
          </div>
        )}
        {stage === "confirm" && (
          <p className="text-sm text-muted-foreground">
            Disconnect this illustrative source? Its status changes only for
            this session.
          </p>
        )}
        {stage === "progress" && (
          <div className="flex flex-col gap-2 text-sm">
            <p className="font-semibold">Select an account</p>
            <p className="rounded-lg border border-border p-3">
              Sample workspace · Primary asset
            </p>
            <p className="text-muted-foreground">
              Continue to simulate the connection result.
            </p>
          </div>
        )}
        {stage === "success" && (
          <p className="rounded-lg bg-secondary p-4 text-sm">
            Connection completed for this session. No data was synchronized.
          </p>
        )}
        {stage === "failure" && (
          <p className="rounded-lg bg-secondary p-4 text-sm">
            Authorization expired in this simulated scenario. Try the connection
            again.
          </p>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={close}>
            Close
          </Button>
          {stage === "details" && connected && (
            <Button variant="outline" onClick={() => setStage("confirm")}>
              Disconnect
            </Button>
          )}
          {stage === "details" && integration.status === "available" && (
            <Button onClick={() => setStage("progress")}>Continue</Button>
          )}
          {stage === "confirm" && (
            <Button
              onClick={() => {
                onStatusChange(integration.id, "available");
                close();
              }}
            >
              Confirm disconnect
            </Button>
          )}
          {stage === "progress" && (
            <>
              <Button variant="outline" onClick={() => setStage("failure")}>
                Simulate failure
              </Button>
              <Button
                onClick={() => {
                  onStatusChange(integration.id, "connected");
                  setStage("success");
                }}
              >
                Simulate connection
              </Button>
            </>
          )}
          {stage === "failure" && (
            <Button onClick={() => setStage("progress")}>Try again</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
