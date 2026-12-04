import { AlertTriangle, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";

import {
  ToolBrandIcon,
  resolveBrandIdFromProvider,
} from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type {
  IntegrationFreshnessItem,
  MissingEvidenceWarning,
} from "@/types/dashboard-overview.type";

type IntegrationHealthCardProps = {
  integrations: readonly IntegrationFreshnessItem[];
  warnings: readonly MissingEvidenceWarning[];
};

export function IntegrationHealthCard({
  integrations,
  warnings,
}: IntegrationHealthCardProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="min-w-0 lg:col-span-7">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base">
                Integration Health &amp; Data Freshness
              </CardTitle>
              <CardDescription>
                Sync status across ad networks, store, and local couriers.
              </CardDescription>
            </div>
            <LinkButton
              href="/dashboard/integrations"
              variant="outline"
              size="xs"
            >
              Manage sources
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </LinkButton>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {integrations.map((item) => {
              const healthy = item.status === "healthy";
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-border bg-background/60 p-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-card">
                        <ToolBrandIcon
                          brand={resolveBrandIdFromProvider(item.name)}
                          className="size-4"
                        />
                      </span>
                      <div>
                        <p className="font-semibold text-ink">{item.name}</p>
                        <p className="text-[11px] text-muted-foreground">
                          {item.category}
                        </p>
                      </div>
                    </div>
                    {healthy ? (
                      <CheckCircle2
                        className="size-4 shrink-0 text-emerald"
                        aria-hidden="true"
                      />
                    ) : (
                      <Clock
                        className="size-4 shrink-0 text-status-pending-fg"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground tabular-nums">
                    <span>{item.recordsCount}</span>
                    <span>{item.lastSynced}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="min-w-0 lg:col-span-5">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle
                  className="size-4 text-status-pending-fg"
                  aria-hidden="true"
                />
                Missing Evidence Warnings
              </CardTitle>
              <CardDescription>
                Orders held out of Verified Revenue until proof settles.
              </CardDescription>
            </div>
            <Badge variant="pending">{warnings.length} active</Badge>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-2.5">
          {warnings.map((warning) => (
            <div
              key={warning.id}
              className="flex flex-col gap-2 rounded-xl border border-border bg-background/70 p-3 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-ink">{warning.title}</p>
                <Badge variant={warning.severity}>
                  {warning.affectedOrders} orders
                </Badge>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                {warning.detail}
              </p>
              <LinkButton
                href={warning.href}
                variant="outline"
                size="xs"
                className="w-fit"
              >
                Inspect in Ledger
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </LinkButton>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
