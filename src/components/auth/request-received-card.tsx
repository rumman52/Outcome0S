import { ArrowRight, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BUSINESS_MODEL_OPTIONS } from "@/constants/auth.constant";

import type { RequestReceivedCardProps } from "@/types/auth.type";

const NEXT_STEPS: readonly { title: string; detail: string }[] = [
  {
    title: "Workspace fit review",
    detail: "We review your ad channels, COD couriers, and BDT ledger needs.",
  },
  {
    title: "Batch invite delivery",
    detail: "Early-access invites are sent in waves within 24–48 hours.",
  },
  {
    title: "Guided outcome setup",
    detail: "Start with a pre-loaded BD demo ledger or CSV import.",
  },
];

export function RequestReceivedCard({
  email,
  businessName,
  businessType,
}: RequestReceivedCardProps) {
  const matchedModel = BUSINESS_MODEL_OPTIONS.find(
    (item) => item.value === businessType,
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-mint-soft text-emerald">
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </div>
        <div>
          <Badge variant="verified">Request Logged (Prototype)</Badge>
          <p className="mt-1 text-xs text-muted-foreground">
            Simulated confirmation · No email or database record sent
          </p>
        </div>
      </div>

      <Card className="gap-4 border-border shadow-none">
        <CardContent className="flex flex-col gap-3 pt-5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-muted-foreground">Business</span>
            <span className="font-semibold text-foreground">
              {businessName || "Your OutcomeOS Workspace"}
            </span>
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-muted-foreground">
              Work email
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <Mail className="size-3.5 text-emerald" aria-hidden="true" />
              {email || "founder@brand.com"}
            </span>
          </div>
          {matchedModel ? (
            <>
              <Separator />
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-muted-foreground">Model</span>
                <span className="font-medium text-foreground">
                  {matchedModel.label}
                </span>
              </div>
            </>
          ) : null}
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3">
        <p className="text-xs font-bold tracking-[0.08em] uppercase text-muted-foreground">
          What happens next
        </p>
        <ol className="flex flex-col gap-2.5">
          {NEXT_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex items-start gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5"
            >
              <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-mint-soft text-[0.6875rem] font-bold tabular-nums text-emerald">
                0{index + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {step.title}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <Button size="lg" className="flex-1" render={<Link href="/" />}>
          <span>Back to OutcomeOS</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="flex-1 bg-card"
          render={<Link href="/login" />}
        >
          <ShieldCheck className="size-4" aria-hidden="true" />
          <span>Sign in with invite</span>
        </Button>
      </div>
    </div>
  );
}
