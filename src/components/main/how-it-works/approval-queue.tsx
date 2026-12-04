"use client";

import { useState } from "react";
import { Check, PauseCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APPROVAL_PROPOSALS_MOCK } from "@/mocks/how-it-works-actions.mock";

import type { ProposalDecision } from "@/types/how-it-works.type";

export function ApprovalQueue() {
  const [decisions, setDecisions] = useState<Record<string, ProposalDecision>>(
    () =>
      Object.fromEntries(
        APPROVAL_PROPOSALS_MOCK.map((item) => [item.id, item.defaultState]),
      ),
  );

  function updateDecision(id: string, next: ProposalDecision) {
    setDecisions((prev) => ({ ...prev, [id]: next }));
  }

  return (
    <Card className="gap-4 border-border shadow-none">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div>
          <CardTitle className="text-base font-semibold text-foreground">
            Human Approval Queue
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Interactive prototype · Test approving or holding actions
          </p>
        </div>
        <Badge variant="sandbox">Audit logged</Badge>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {APPROVAL_PROPOSALS_MOCK.map((proposal) => {
          const decision = decisions[proposal.id] ?? "pending";
          const badgeVariant =
            decision === "approved"
              ? "verified"
              : decision === "held"
                ? "neutral"
                : "pending";
          const statusText =
            decision === "approved"
              ? "Approved · Logged"
              : decision === "held"
                ? "Held for review"
                : "Awaiting sign-off";

          return (
            <div
              key={proposal.id}
              className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-semibold text-foreground">
                    {proposal.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {proposal.scope}
                  </p>
                </div>
                <Badge variant={badgeVariant}>{statusText}</Badge>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-emerald">
                  {proposal.expectedImpact}
                </span>
                <span className="text-muted-foreground">
                  {proposal.riskNote}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  type="button"
                  size="sm"
                  className="h-10 sm:h-8"
                  variant={decision === "approved" ? "default" : "outline"}
                  onClick={() => updateDecision(proposal.id, "approved")}
                >
                  <Check data-icon="inline-start" aria-hidden="true" />
                  Approve action
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-10 sm:h-8"
                  variant={decision === "held" ? "secondary" : "ghost"}
                  onClick={() => updateDecision(proposal.id, "held")}
                >
                  <PauseCircle data-icon="inline-start" aria-hidden="true" />
                  Hold
                </Button>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
