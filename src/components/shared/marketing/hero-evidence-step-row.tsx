import type { HeroEvidenceStepRowProps } from "@/types/marketing.type";

export function HeroEvidenceStepRow({ step }: HeroEvidenceStepRowProps) {
  return (
    <li className="flex items-center justify-between gap-3 py-[7px]">
      <div className="flex items-center gap-2">
        <span className="inline-flex shrink-0 items-center justify-center rounded-[4px] bg-mint-soft px-1.5 py-[5px] text-[10px] leading-[14px] font-bold text-emerald">
          {step.sequence}
        </span>
        <span className="text-sm leading-5 font-semibold text-foreground">
          {step.label}
        </span>
      </div>
      <span className="shrink-0 text-xs leading-[17px] font-medium tabular-nums text-muted-foreground">
        {step.timestamp}
      </span>
    </li>
  );
}

