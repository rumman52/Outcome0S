import { Clock, UserCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SECURITY_SECTION_HEADERS } from "@/constants/security.constant";
import {
  APPROVAL_RULE_ITEMS,
  RETENTION_CONTROL_ITEMS,
} from "@/mocks/security.mock";

export function AiControls() {
  const header = SECURITY_SECTION_HEADERS.approvalRetention;

  return (
    <section
      id="ai-approval"
      aria-labelledby="approval-retention-heading"
      className="w-full border-b border-border bg-secondary py-16 lg:py-20"
    >
      <div className="container flex flex-col gap-12">
        <div className="flex max-w-2xl flex-col gap-2.5">
          <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
            {header.eyebrow}
          </p>
          <h2
            id="approval-retention-heading"
            className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            {header.title}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            {header.description}
          </p>
        </div>

        <Card className="bg-card">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-mint-soft text-emerald">
                <UserCheck className="size-4" aria-hidden="true" />
              </span>
              <CardTitle>
                <h3 className="text-lg font-semibold text-foreground">
                  Human Approval Gates for Sensitive AI Actions
                </h3>
              </CardTitle>
            </div>
            <Badge variant="verified">No autonomous spend changes</Badge>
          </CardHeader>

          <CardContent className="grid grid-cols-1 gap-4 pt-5 lg:grid-cols-3">
            {APPROVAL_RULE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-background p-4"
              >
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    {item.action}
                  </p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    <span className="font-semibold text-emerald">
                      AI role:{" "}
                    </span>
                    {item.aiCapability}
                  </p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      Human gate:{" "}
                    </span>
                    {item.humanGate}
                  </p>
                </div>
                <p className="border-t border-border pt-2.5 font-mono text-[0.75rem] text-muted-foreground">
                  {item.exampleImpact}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <div id="retention" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Clock className="size-4.5 text-emerald" aria-hidden="true" />
              <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                Planned Data Retention & Deletion Controls
              </h3>
            </div>
            <Badge variant="neutral">Planned Lifecycle Controls</Badge>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {RETENTION_CONTROL_ITEMS.map((item) => (
              <Card key={item.id} className="gap-3 bg-card">
                <CardHeader className="gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-emerald">
                      {item.windowLabel}
                    </span>
                    <Badge variant="neutral">{item.statusLabel}</Badge>
                  </div>
                  <CardTitle>
                    <h4 className="text-base font-semibold text-foreground">
                      {item.title}
                    </h4>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
