import { ArrowRight } from "lucide-react";

import { OverviewDashboard } from "@/components/dashboard/overview/overview-dashboard";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { LinkButton } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <DashboardContent>
      <DashboardPageHeader
        eyebrow="Financial Intelligence"
        title="Executive Overview"
        description="Track verified cash-collected revenue, contribution profit, ad efficiency, and courier reconciliation across your active channels."
        actions={
          <>
            <LinkButton href="/dashboard/outcomes" variant="outline" size="sm">
              Outcome Ledger
            </LinkButton>
            <LinkButton href="/dashboard/copilot" variant="default" size="sm">
              AI Copilot
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </LinkButton>
          </>
        }
      />

      <OverviewDashboard />
    </DashboardContent>
  );
}
