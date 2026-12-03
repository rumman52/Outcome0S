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
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
      <Card className="gap-3 lg:col-span-3">
        <CardHeader className="gap-2">
          <div className="flex w-full items-center justify-between gap-2 text-[0.6875rem] leading-4">
            <span className="font-bold tracking-wider uppercase text-emerald">
              {record.recordCode}
            </span>
            <span className="font-medium text-muted-foreground">
              {record.recordTag}
            </span>
          </div>
          <Separator />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <CardTitle>
                <h2 className="text-2xl font-semibold tracking-tight">
                  {record.statusTitle}
                </h2>
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                {record.orderSubtitle}
              </CardDescription>
            </div>
            <span className="font-heading text-xl font-semibold tabular-nums text-foreground">
              {record.amountBdt}
            </span>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <ol className="flex flex-col gap-1">
            {record.steps.map((step) => (
              <EvidenceStepRow key={step.sequence} step={step} />
            ))}
          </ol>

          <div className="flex items-center justify-between gap-3 rounded-lg bg-muted px-3 py-2">
            <Badge variant="verified">
              <Image
                src="/images/home/status-dot-emerald.svg"
                alt=""
                width={6}
                height={6}
                className="shrink-0"
              />
              {record.verifiedLabel}
            </Badge>
            <span className="text-xs font-medium text-muted-foreground">
              {record.ruleVersion}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="gap-3 lg:col-span-2">
        <CardHeader className="gap-1">
          <div className="flex items-center justify-between gap-2">
            <CardTitle>
              <h2 className="text-base font-semibold">Recent Verifications</h2>
            </CardTitle>
            <span
              aria-hidden="true"
              className="inline-flex size-4 items-center justify-center rounded-full bg-forest"
            >
              <Image
                src="/images/home/status-dot-lime.svg"
                alt=""
                width={6}
                height={6}
                className="shrink-0"
              />
            </span>
          </div>
          <CardDescription className="text-xs">
            {record.footnote}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-2.5">
          {record.recentOrders.map((item) => (
            <div
              key={item.orderId}
              className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5"
            >
              <div className="flex min-w-0 flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {item.orderId}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {item.location}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">{item.note}</span>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="text-sm font-semibold tabular-nums text-foreground">
                  {item.amountBdt}
                </span>
                <Badge variant={item.status}>{item.statusLabel}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
