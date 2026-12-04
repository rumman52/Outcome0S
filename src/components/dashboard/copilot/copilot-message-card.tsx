"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  ToolBrandIcon,
  resolveBrandIdFromProvider,
} from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CopilotMessageCardProps } from "@/types/copilot.type";

export function CopilotMessageCard({
  message,
  selectedCitationId,
  onSelectCitation,
  onTriggerAction,
}: CopilotMessageCardProps) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-xl rounded-2xl rounded-br-sm bg-forest px-4 py-3 text-sm leading-relaxed text-light">
          <p>{message.content}</p>
          <p className="mt-1.5 text-right text-[0.6875rem] text-sage-border">
            {message.timestamp}
          </p>
        </div>
      </div>
    );
  }

  return (
    <article
      aria-label="Copilot evidence briefing"
      className="flex flex-col gap-3.5 rounded-2xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-forest text-mint">
            <Sparkles className="size-3.5" aria-hidden="true" />
          </span>
          <span className="font-heading text-xs font-semibold text-ink">
            OutcomeOS Copilot
          </span>
          <span className="text-[0.6875rem] text-muted-foreground">
            {message.timestamp}
          </span>
        </div>

        {message.confidenceLabel ? (
          <Badge variant="verified" className="gap-1">
            <ShieldCheck className="size-3" aria-hidden="true" />
            {message.confidenceLabel}
          </Badge>
        ) : null}
      </div>

      <p className="text-sm leading-relaxed text-ink">{message.content}</p>

      {message.metrics && message.metrics.length > 0 ? (
        <div className="grid gap-2.5 sm:grid-cols-3">
          {message.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-border bg-background px-3 py-2.5"
            >
              <p className="text-[0.6875rem] font-medium text-muted-foreground">
                {metric.label}
              </p>
              <p
                className={cn(
                  "mt-0.5 font-heading text-base font-semibold tabular-nums",
                  metric.tone === "warning" ? "text-destructive" : "text-ink",
                )}
              >
                {metric.value}
              </p>
              {metric.delta ? (
                <p className="mt-0.5 text-[0.6875rem] text-muted-foreground">
                  {metric.delta}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      {message.citations && message.citations.length > 0 ? (
        <div className="flex flex-col gap-1.5">
          <p className="text-[0.6875rem] font-semibold tracking-wider text-muted-foreground uppercase">
            Cited Business Evidence
          </p>
          <div className="flex flex-wrap gap-1.5">
            {message.citations.map((citation) => {
              const isSelected = citation.id === selectedCitationId;
              return (
                <button
                  key={citation.id}
                  type="button"
                  onClick={() => onSelectCitation(citation.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    isSelected
                      ? "border-emerald bg-mint-soft text-emerald"
                      : "border-border bg-secondary/60 text-ink hover:bg-secondary",
                  )}
                >
                  <ToolBrandIcon
                    brand={resolveBrandIdFromProvider(citation.provider)}
                    className="size-3.5"
                  />
                  <span>{citation.recordRef}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="tabular-nums">{citation.metricValue}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {message.limitationNote ? (
        <div className="flex items-start gap-2 rounded-xl border border-border bg-muted/60 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
          <AlertTriangle
            className="mt-0.5 size-3.5 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <p>
            <span className="font-semibold text-ink">Confidence limit: </span>
            {message.limitationNote}
          </p>
        </div>
      ) : null}

      {message.nextActions && message.nextActions.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
          {message.nextActions.map((action) =>
            action.intent === "navigate" && action.href ? (
              <LinkButton
                key={action.id}
                href={action.href}
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 text-xs"
              >
                <span>{action.label}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </LinkButton>
            ) : (
              <Button
                key={action.id}
                type="button"
                variant={action.intent === "open_draft" ? "default" : "outline"}
                size="sm"
                onClick={() => onTriggerAction(action)}
                className="h-8 text-xs"
              >
                {action.label}
              </Button>
            ),
          )}
        </div>
      ) : null}
    </article>
  );
}
