import { HeroEvidenceStepRow } from "@/components/shared/marketing/hero-evidence-step-row";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import type { HeroEvidenceLedgerProps } from "@/types/marketing.type";

export function HeroEvidenceLedger({ record }: HeroEvidenceLedgerProps) {
  return (
    <aside
      aria-labelledby="evidence-ledger-heading"
      className="flex w-full flex-col gap-[13px] rounded-[19px] border border-pine bg-forest-surface p-[19px]"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-[7px]">
          <img
            src="/images/marketing/status-dot-lime.svg"
            alt=""
            width={6}
            height={6}
            className="shrink-0"
          />
          <span className="text-xs leading-[17px] font-semibold text-mint">
            {record.mastheadTitle}
          </span>
        </div>
        <span className="text-[10px] leading-[13px] font-bold tracking-[1.1px] uppercase text-sage-border">
          {record.workspaceTag}
        </span>
      </div>

      <Card className="gap-2.5 border-0 shadow-none">
        <CardHeader className="gap-2">
          <div className="flex w-full items-center justify-between gap-2 text-[11px] leading-4">
            <span className="font-bold tracking-[1.55px] uppercase text-emerald">
              {record.recordCode}
            </span>
            <span className="shrink-0 font-medium text-muted-foreground">
              {record.recordTag}
            </span>
          </div>
          <Separator />
          <div className="flex w-full flex-col gap-px">
            <CardTitle>
              <h2
                id="evidence-ledger-heading"
                className="text-[28px] leading-9 font-semibold tracking-[-1.12px] text-foreground sm:text-[32px]"
              >
                {record.statusTitle}
              </h2>
            </CardTitle>
            <CardDescription className="text-[13px] leading-[19px]">
              {record.orderSubtitle}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-[9px]">
          <ol className="flex flex-col gap-[9px]">
            {record.steps.map((step) => (
              <HeroEvidenceStepRow key={step.sequence} step={step} />
            ))}
          </ol>

          <div className="flex items-center justify-between gap-3 rounded-lg bg-muted px-2.5 py-[7px]">
            <Badge variant="verified">
              <img
                src="/images/marketing/status-dot-emerald.svg"
                alt=""
                width={6}
                height={6}
                className="shrink-0"
              />
              {record.verifiedLabel}
            </Badge>
            <span className="text-[11px] leading-4 font-medium text-muted-foreground">
              {record.ruleVersion}
            </span>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs leading-[17px] font-medium text-sage-border">
        {record.footnote}
      </p>
    </aside>
  );
}
