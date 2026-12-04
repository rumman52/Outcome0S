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
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
export function SettingsSecurity() {
  const [deletion, setDeletion] = useState<"account" | "workspace" | null>(
    null,
  );
  const [confirmation, setConfirmation] = useState("");
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold">Account security</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Password changes, session history, and two-factor authentication are
            planned.
          </p>
        </div>
        <Separator />
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled>
            Change password
          </Button>
          <Button variant="outline" disabled>
            View sessions
          </Button>
          <Button variant="outline" disabled>
            Set up two-factor authentication
          </Button>
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold">Data & deletion</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Export and deletion services are planned. Confirmation previews do
            not delete data.
          </p>
        </div>
        <Separator />
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled>
            Export data
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              setConfirmation("");
              setDeletion("account");
            }}
          >
            Delete account
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              setConfirmation("");
              setDeletion("workspace");
            }}
          >
            Delete workspace
          </Button>
        </div>
      </section>
      <Dialog
        open={deletion !== null}
        onOpenChange={(open) => {
          if (!open) setDeletion(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {deletion}</DialogTitle>
            <DialogDescription>
              Deletion is not available yet. Type DELETE to preview the
              confirmation; no data will be removed.
            </DialogDescription>
          </DialogHeader>
          <Label htmlFor="delete-confirmation">Type DELETE to confirm</Label>
          <Input
            id="delete-confirmation"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletion(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={confirmation !== "DELETE"}
              onClick={() => setDeletion(null)}
            >
              Confirm preview
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
