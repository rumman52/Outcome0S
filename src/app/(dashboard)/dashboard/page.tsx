import { ArrowRight } from "lucide-react";

import { OverviewDashboard } from "@/components/dashboard/overview/overview-dashboard";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { LinkButton } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <DashboardContent className="gap-5 py-5">
      <DashboardPageHeader
        title="Executive Overview"
        description="Verified cash-collected revenue, contribution profit, ad efficiency, and courier reconciliation."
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
