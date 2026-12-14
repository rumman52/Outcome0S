import Image from "next/image";

import { EvidenceStepRow } from "@/components/main/home/evidence-step-row";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import type { EvidenceLedgerProps } from "@/types/home.type";

export function EvidenceLedger({ record }: EvidenceLedgerProps) {
  return (
    <aside
      aria-labelledby="evidence-ledger-heading"
      className="flex w-full flex-col gap-3 rounded-[1.1875rem] border border-pine bg-forest-surface p-3.5 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2">
          <Image
            src="/images/home/status-dot-lime.svg"
            alt=""
            width={6}
            height={6}
            loading="eager"
            className="shrink-0"
          />
          <span
            id="evidence-ledger-heading"
            className="text-xs leading-[1.0625rem] font-semibold text-mint"
          >
            {record.mastheadTitle}
          </span>
        </div>
        <span className="text-[0.625rem] leading-[0.8125rem] font-bold tracking-[0.08em] uppercase text-sage-border">
          {record.workspaceTag}
        </span>
      </div>

      <Card className="gap-2.5 border-0 shadow-none">
        <CardHeader className="gap-2">
          <div className="flex w-full flex-wrap items-center justify-between gap-2 text-[0.6875rem] leading-4">
            <span className="font-bold tracking-[0.1em] uppercase text-emerald">
              {record.recordCode}
            </span>
            <span className="shrink-0 font-medium text-muted-foreground">
              {record.recordTag}
            </span>
          </div>
          <Separator />
          <div className="flex w-full flex-col gap-px">
            <CardTitle>
              <h2 className="text-[1.75rem] leading-9 font-semibold tracking-[-0.035em] text-foreground sm:text-[2rem]">
                {record.statusTitle}
              </h2>
            </CardTitle>
            <CardDescription className="text-[0.8125rem] leading-[1.1875rem]">
              {record.orderSubtitle}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-[0.5625rem]">
          <ol className="flex flex-col gap-[0.5625rem]">
            {record.steps.map((step) => (
              <EvidenceStepRow key={step.sequence} step={step} />
            ))}
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted px-2.5 py-2">
            <Badge variant="verified">
              <Image
                src="/images/home/status-dot-emerald.svg"
                alt=""
                width={6}
                height={6}
                loading="eager"
                className="shrink-0"
              />
              {record.verifiedLabel}
            </Badge>
            <span className="text-[0.6875rem] leading-4 font-medium text-muted-foreground">
              {record.ruleVersion}
            </span>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs leading-[1.0625rem] font-medium text-sage-border">
        {record.footnote}
      </p>
    </aside>
  );
}
