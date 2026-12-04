"use client";

import { CheckCircle2, PauseCircle, ShieldAlert, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COPILOT_DRAFT_STATUS_META } from "@/constants/copilot.constant";
import type { CopilotActionDraftCardProps } from "@/types/copilot.type";

export function CopilotActionDraftCard({
  draft,
  onUpdateStatus,
}: CopilotActionDraftCardProps) {
  const statusMeta = COPILOT_DRAFT_STATUS_META[draft.status];
  const isFinalized = draft.status !== "pending";

  return (
    <Card className="border-pine bg-forest text-light">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.6875rem] font-bold tracking-[0.08em] text-mint uppercase">
            Approval Gate
          </span>
          <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
        </div>
        <CardTitle className="mt-1 font-heading text-base leading-snug text-light">
          {draft.title}
        </CardTitle>
        <p className="text-xs text-sage-border">{draft.channel}</p>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-pine bg-forest-surface p-3">
          <div>
            <p className="text-[0.6875rem] text-sage-border">Proposed Shift</p>
            <p className="font-heading text-sm font-semibold text-light tabular-nums">
              {draft.budgetChangeBdt}
            </p>
          </div>
          <div>
            <p className="text-[0.6875rem] text-sage-border">Projected Lift</p>
            <p className="font-heading text-sm font-semibold text-mint tabular-nums">
              {draft.projectedLiftBdt}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-pine/70 bg-forest-deep/70 p-2.5 text-xs leading-relaxed text-sage-border">
          <ShieldAlert
            className="mt-0.5 size-3.5 shrink-0 text-mint"
            aria-hidden="true"
          />
          <p>{draft.guardrailNote}</p>
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <Button
            type="button"
            variant="accent"
            size="sm"
            disabled={draft.status === "approved"}
            onClick={() => onUpdateStatus(draft.id, "approved")}
            className="w-full gap-1.5"
          >
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
            {draft.status === "approved" ? "Approved" : "Approve Budget Shift"}
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={draft.status === "held"}
              onClick={() => onUpdateStatus(draft.id, "held")}
              className="border-pine bg-forest-surface text-xs text-light hover:bg-forest-elevated hover:text-light"
            >
              <PauseCircle className="size-3.5" aria-hidden="true" />
              Hold
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={draft.status === "dismissed"}
              onClick={() => onUpdateStatus(draft.id, "dismissed")}
              className="border-pine bg-forest-surface text-xs text-light hover:bg-forest-elevated hover:text-light"
            >
              <XCircle className="size-3.5" aria-hidden="true" />
              Dismiss
            </Button>
          </div>

          {isFinalized ? (
            <button
              type="button"
              onClick={() => onUpdateStatus(draft.id, "pending")}
              className="mt-0.5 text-center text-[0.6875rem] text-sage-border underline-offset-2 hover:text-light hover:underline"
            >
              Reset decision to pending
            </button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
