"use client";

import { FileSearch, History, Loader2, ShieldCheck } from "lucide-react";

import { CopilotMessageCard } from "@/components/dashboard/copilot/copilot-message-card";
import {
  ToolBrandIcon,
  resolveBrandIdFromProvider,
} from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COPILOT_CONTEXT_SOURCES } from "@/constants/copilot.constant";
import type { CopilotThreadPanelProps } from "@/types/copilot.type";

export function CopilotThreadPanel({
  thread,
  isAnalyzing,
  selectedCitationId,
  onSelectCitation,
  onTriggerAction,
  onOpenMobileHistory,
  onOpenMobileEvidence,
}: CopilotThreadPanelProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border bg-background/70 px-3.5 py-2.5 sm:px-4">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <h2 className="truncate font-heading text-sm font-semibold text-ink">
              {thread.title}
            </h2>
            <Badge variant="neutral" className="hidden sm:inline-flex">
              {thread.workspaceName}
            </Badge>
          </div>
          <p className="truncate text-xs text-muted-foreground">
            {thread.scopeSummary}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 xl:hidden">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onOpenMobileHistory}
            className="h-8 gap-1.5 px-2.5 text-xs lg:hidden"
          >
            <History className="size-3.5" aria-hidden="true" />
            History
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onOpenMobileEvidence}
            className="h-8 gap-1.5 px-2.5 text-xs"
          >
            <FileSearch className="size-3.5" aria-hidden="true" />
            Evidence
          </Button>
        </div>
      </div>

      <div className="hidden shrink-0 flex-wrap items-center gap-1.5 border-b border-border bg-muted/40 px-4 py-2 sm:flex">
        <span className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-muted-foreground">
          <ShieldCheck className="size-3 text-emerald" aria-hidden="true" />
          Grounded in:
        </span>
        {COPILOT_CONTEXT_SOURCES.map((source) => (
          <span
            key={source}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-0.5 text-[0.6875rem] text-ink"
          >
            <ToolBrandIcon
              brand={resolveBrandIdFromProvider(source)}
              className="size-3.5"
            />
            {source}
          </span>
        ))}
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-5">
        {thread.messages.map((message) => (
          <CopilotMessageCard
            key={message.id}
            message={message}
            selectedCitationId={selectedCitationId}
            onSelectCitation={onSelectCitation}
            onTriggerAction={onTriggerAction}
          />
        ))}

        {isAnalyzing ? (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2.5 rounded-2xl border border-emerald/30 bg-mint-soft/40 px-4 py-3 text-xs font-medium text-emerald"
          >
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>
              Cross-checking courier settlements, Meta spend, and COGS rules...
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
