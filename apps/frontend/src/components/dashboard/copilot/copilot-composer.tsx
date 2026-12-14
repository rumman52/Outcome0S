"use client";

import { SendHorizontal, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { CopilotComposerProps } from "@/types/copilot.type";

export function CopilotComposer({
  value,
  isAnalyzing,
  presets,
  onChange,
  onSubmit,
}: CopilotComposerProps) {
  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value.trim() || isAnalyzing) return;
    onSubmit();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing &&
      event.nativeEvent.keyCode !== 229
    ) {
      event.preventDefault();
      if (!value.trim() || isAnalyzing) return;
      onSubmit();
    }
  }

  return (
    <div className="flex shrink-0 flex-col gap-2 border-t border-border bg-card px-4 py-3">
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
        <span className="mr-0.5 inline-flex shrink-0 items-center gap-1 text-[0.6875rem] font-medium text-muted-foreground">
          <Sparkles className="size-3 text-emerald" aria-hidden="true" />
          Quick checks:
        </span>
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            disabled={isAnalyzing}
            onClick={() => onSubmit(preset.prompt)}
            className="shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 text-[0.6875rem] font-medium text-ink transition-colors hover:border-emerald/40 hover:bg-mint-soft/50 disabled:opacity-50"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleFormSubmit} className="flex items-end gap-2">
        <Textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={isAnalyzing}
          placeholder="Ask about verified ROAS, courier RTO spikes, SKU margins, or COD payouts..."
          aria-label="Ask OutcomeOS AI Copilot"
          className="min-h-10 resize-none py-2.5 text-sm"
        />
        <Button
          type="submit"
          size="sm"
          disabled={!value.trim() || isAnalyzing}
          className="h-10 shrink-0 gap-1.5 px-4"
        >
          <span>{isAnalyzing ? "Analyzing" : "Ask"}</span>
          <SendHorizontal className="size-3.5" aria-hidden="true" />
        </Button>
      </form>
    </div>
  );
}
