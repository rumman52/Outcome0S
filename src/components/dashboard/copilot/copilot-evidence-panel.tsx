"use client";

import { ShieldCheck } from "lucide-react";

import { CopilotActionDraftCard } from "@/components/dashboard/copilot/copilot-action-draft-card";
import {
  ToolBrandIcon,
  resolveBrandIdFromProvider,
} from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { COPILOT_EVIDENCE_STATUS_META } from "@/constants/copilot.constant";
import { cn } from "@/lib/utils";
import type { CopilotEvidencePanelProps } from "@/types/copilot.type";

export function CopilotEvidencePanel({
  citations,
  selectedCitationId,
  onSelectCitation,
  actionDraft,
  onUpdateDraftStatus,
}: CopilotEvidencePanelProps) {
  return (
    <aside
      aria-label="Supporting evidence and action approvals"
      className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto pr-0.5"
    >
      {actionDraft ? (
        <CopilotActionDraftCard
          draft={actionDraft}
          onUpdateStatus={onUpdateDraftStatus}
        />
      ) : null}

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-emerald" aria-hidden="true" />
            <h2 className="font-heading text-sm font-semibold text-ink">
              Supporting Evidence
            </h2>
          </div>
          <Badge variant="neutral">{citations.length}</Badge>
        </div>

        {citations.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border px-3 py-6 text-center text-xs leading-relaxed text-muted-foreground">
            Ask a question or select a briefing to inspect cited courier, ad,
            and margin records.
          </p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {citations.map((citation) => {
              const statusMeta = COPILOT_EVIDENCE_STATUS_META[citation.status];
              const isSelected = citation.id === selectedCitationId;

              return (
                <li key={citation.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCitation(citation.id)}
                    className={cn(
                      "flex w-full flex-col gap-1.5 rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      isSelected
                        ? "border-emerald bg-mint-soft/45"
                        : "border-border bg-background/70 hover:bg-muted/60",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                        <ToolBrandIcon
                          brand={resolveBrandIdFromProvider(citation.provider)}
                          className="size-4"
                        />
                        {citation.title}
                      </span>
                      <Badge
                        variant={statusMeta.variant}
                        className="shrink-0 px-1.5 py-0 text-[0.625rem]"
                      >
                        {statusMeta.label}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-[0.6875rem] text-muted-foreground">
                      <span>
                        {citation.provider} · {citation.recordRef}
                      </span>
                      <span className="font-semibold text-ink tabular-nums">
                        {citation.metricValue}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {citation.summary}
                    </p>

                    <p className="text-[0.6875rem] text-muted-foreground">
                      Synced: {citation.verifiedAt}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
