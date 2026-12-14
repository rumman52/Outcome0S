import { ArrowRight } from "lucide-react";

import { CopilotWorkspace } from "@/components/dashboard/copilot/copilot-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { LinkButton } from "@/components/ui/button";

export default function CopilotPage() {
  return (
    <DashboardContent className="gap-3 py-3 sm:py-4 lg:h-[calc(100dvh-3.5rem)] lg:flex-none lg:overflow-hidden">
      <DashboardPageHeader
        title="AI Copilot"
        description="Diagnose profit leaks, audit courier RTOs, and review budget actions grounded in verified ledger data."
        actions={
          <div className="hidden items-center gap-2 sm:flex">
            <LinkButton href="/dashboard/outcomes" variant="outline" size="sm">
              Outcome Ledger
            </LinkButton>
            <LinkButton
              href="/dashboard/growth-studio"
              variant="default"
              size="sm"
            >
              Growth Studio
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </LinkButton>
          </div>
        }
      />

      <CopilotWorkspace />
    </DashboardContent>
  );
}
