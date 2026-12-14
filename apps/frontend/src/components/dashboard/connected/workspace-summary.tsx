import { OverviewKpiGrid } from "@/components/dashboard/overview/overview-kpi-grid";
import { LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMinor, workspaceMetrics } from "@/lib/workspace-metrics";
import type { SummaryProps } from "@/types/workspace.type";

export function WorkspaceSummary({ summary, path }: SummaryProps) {
  return (
    <>
      <p className="font-semibold text-emerald">{summary.tenant}</p>
      {path !== "/dashboard/campaigns" ? (
        <OverviewKpiGrid kpis={workspaceMetrics(summary)} trends={[]} />
      ) : null}
      <Card>
        <CardHeader>
          <CardTitle>Campaign spend</CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {summary.campaigns.length === 0 ? (
            <p>No campaigns recorded.</p>
          ) : null}
          {summary.campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="flex flex-wrap justify-between gap-2 py-3"
            >
              <span>{campaign.name}</span>
              <strong className="tabular-nums">
                {formatMinor(campaign.spend_minor)}
              </strong>
            </div>
          ))}
        </CardContent>
      </Card>
      <div className="flex flex-wrap gap-2">
        <LinkButton href="/dashboard/inbox">Review inbox</LinkButton>
        <LinkButton variant="outline" href="/dashboard/orders">
          View orders
        </LinkButton>
        <LinkButton variant="outline" href="/dashboard/outcomes">
          Check evidence
        </LinkButton>
      </div>
    </>
  );
}
