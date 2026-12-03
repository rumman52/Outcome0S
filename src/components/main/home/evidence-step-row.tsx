import type { EvidenceStepRowProps } from "@/types/home.type";

export function EvidenceStepRow({ step }: EvidenceStepRowProps) {
  return (
    <li className="flex items-center justify-between gap-3 py-[0.4375rem]">
      <div className="flex items-center gap-2">
        <span className="inline-flex shrink-0 items-center justify-center rounded-sm bg-mint-soft px-1.5 py-[0.3125rem] text-[0.625rem] leading-[0.875rem] font-bold text-emerald">
          {step.sequence}
        </span>
        <span className="text-sm leading-5 font-semibold text-foreground">
          {step.label}
        </span>
      </div>
      <span className="shrink-0 text-xs leading-[1.0625rem] font-medium tabular-nums text-muted-foreground">
        {step.timestamp}
      </span>
    </li>
  );
}

