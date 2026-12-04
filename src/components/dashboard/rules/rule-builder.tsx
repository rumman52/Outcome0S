"use client";

import { useState } from "react";
import { GitMerge } from "lucide-react";
import { RulePreview } from "@/components/dashboard/rules/rule-preview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { RuleBuilderPanelProps } from "@/types/rules.type";

export function RuleBuilder({
  open,
  onClose,
  onSave,
  template,
}: RuleBuilderPanelProps) {
  const [name, setName] = useState(template.name);
  const [operator, setOperator] = useState<"AND" | "OR">("AND");
  const [window, setWindow] = useState("30 days");
  const [exclusion, setExclusion] = useState(template.rejection);
  const [attempted, setAttempted] = useState(false);
  const valid = name.trim().length > 0 && exclusion.trim().length > 0;

  function save(status: "Draft" | "Pending approval") {
    setAttempted(true);
    if (!valid) return;
    onSave({
      id: `rule-${Date.now()}`,
      name: name.trim(),
      template,
      operator,
      window,
      exclusion: exclusion.trim(),
      status,
    });
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <SheetContent className="overflow-x-hidden overflow-y-auto overscroll-contain data-[side=right]:w-full sm:data-[side=right]:w-[min(100%,56rem)] sm:data-[side=right]:max-w-none">
        <SheetHeader className="shrink-0 border-b pr-14 pb-5 sm:px-6">
          <p className="text-xs font-semibold tracking-wider text-emerald uppercase">
            Rule builder · Prototype
          </p>
          <SheetTitle className="text-xl">
            Define a successful outcome
          </SheetTitle>
          <SheetDescription>
            Build a clear standard of proof. Changes stay in this browser
            session.
          </SheetDescription>
        </SheetHeader>
        <div className="grid min-w-0 gap-6 px-4 pb-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2 text-xs font-medium text-muted-foreground">
              <span className="rounded-full bg-mint-soft px-3 py-1 text-emerald">
                01 Details
              </span>
              <span className="rounded-full bg-muted px-3 py-1">
                02 Conditions
              </span>
              <span className="rounded-full bg-muted px-3 py-1">03 Review</span>
            </div>
            <section className="space-y-4">
              <div>
                <h3 className="font-semibold">Rule details</h3>
                <p className="text-xs text-muted-foreground">
                  Name the outcome this rule describes.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="rule-name">Rule name</Label>
                  <Input
                    id="rule-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    aria-invalid={attempted && !name.trim()}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Outcome type</Label>
                  <div className="rounded-lg border bg-muted px-3 py-3 text-sm">
                    {template.outcome}
                  </div>
                </div>
              </div>
            </section>
            <section className="space-y-3">
              <div>
                <h3 className="font-semibold">Required events & evidence</h3>
                <p className="text-xs text-muted-foreground">
                  Choose how the evidence conditions work together.
                </p>
              </div>
              <div className="rounded-xl border p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-xs font-semibold">
                    <GitMerge className="size-4 text-emerald" /> Match
                    conditions
                  </span>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant={operator === "AND" ? "default" : "outline"}
                      onClick={() => setOperator("AND")}
                    >
                      AND
                    </Button>
                    <Button
                      size="sm"
                      variant={operator === "OR" ? "default" : "outline"}
                      onClick={() => setOperator("OR")}
                    >
                      OR
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  {template.evidence.map((evidence, index) => (
                    <div
                      key={evidence}
                      className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-muted px-3 py-2 text-sm"
                    >
                      <span className="text-xs font-semibold text-emerald">
                        0{index + 1}
                      </span>
                      {evidence}
                      <span className="ml-auto text-xs text-muted-foreground">
                        Required
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            <section className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="exclusion">Exclusion conditions</Label>
                <Input
                  id="exclusion"
                  value={exclusion}
                  onChange={(event) => setExclusion(event.target.value)}
                  aria-invalid={attempted && !exclusion.trim()}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="evaluation-window">Evaluation window</Label>
                <Select
                  value={window}
                  onValueChange={(value) => {
                    if (value) setWindow(value);
                  }}
                >
                  <SelectTrigger id="evaluation-window">
                    <SelectValue>{window}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {["7 days", "14 days", "30 days", "60 days"].map(
                      (value) => (
                        <SelectItem key={value} value={value}>
                          {value}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </div>
            </section>
            <div className="rounded-xl border border-dashed p-4 text-sm">
              <p className="font-semibold">Finalization conditions</p>
              <p className="mt-1 text-muted-foreground">
                Finalize when the selected evidence conditions are met within{" "}
                {window} and no exclusion applies.
              </p>
            </div>
            {attempted && !valid && (
              <p role="alert" className="text-sm text-destructive">
                Add a rule name and exclusion condition before continuing.
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => save("Draft")}>
                Save draft
              </Button>
              <Button onClick={() => save("Pending approval")}>
                Send for review
              </Button>
            </div>
          </div>
          <RulePreview
            name={name}
            operator={operator}
            window={window}
            exclusion={exclusion}
            template={template}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
