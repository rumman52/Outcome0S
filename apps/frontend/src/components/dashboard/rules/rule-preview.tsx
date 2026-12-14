import { CheckCircle2, CircleAlert } from "lucide-react";
import type { RulePreviewProps } from "@/types/rules.type";

export function RulePreview({
  name,
  operator,
  window,
  exclusion,
  template,
}: RulePreviewProps) {
  return (
    <aside className="min-w-0 space-y-4 break-words">
      <div className="rounded-xl bg-forest p-5 text-light">
        <p className="text-xs font-semibold tracking-wider text-mint uppercase">
          Live rule summary
        </p>
        <h3 className="mt-3 text-lg font-semibold">
          {name || "Untitled rule"}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-light/75">
          Match {operator === "AND" ? "all" : "any"}{" "}
          {template.outcome.toLowerCase()} evidence within {window}, then check
          exclusions.
        </p>
        <div className="mt-5 border-t border-sidebar-border pt-4 text-xs text-light/75">
          Excludes: {exclusion || "No exclusion entered"}
        </div>
      </div>
      <div className="rounded-xl border bg-card p-4">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <CheckCircle2 className="size-4 text-emerald" /> Successful outcome
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {template.result} {operator === "AND" ? "All" : "At least one"}{" "}
          selected evidence condition is met and no exclusion applies.
        </p>
      </div>
      <div className="rounded-xl border bg-card p-4">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <CircleAlert className="size-4 text-destructive" /> Rejected outcome
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Rejected when {exclusion || "an exclusion"} applies, even if evidence
          is present.
        </p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Preview only. No evidence is evaluated and no approval is sent.
      </p>
    </aside>
  );
}
