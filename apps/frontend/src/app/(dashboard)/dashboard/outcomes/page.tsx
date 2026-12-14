import { OutcomesWorkspace } from "@/components/dashboard/outcomes/outcomes-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { LinkButton } from "@/components/ui/button";

export default function OutcomesPage() {
  return (
    <DashboardContent className="gap-5 py-5">
      <DashboardPageHeader
        title="Verification ledger"
        description="Trace reported outcomes to the evidence behind each decision."
        actions={
          <LinkButton href="/dashboard" variant="outline" size="sm">
            Overview
          </LinkButton>
        }
      />
      <OutcomesWorkspace />
    </DashboardContent>
  );
}
