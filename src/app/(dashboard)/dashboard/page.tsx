import { ArrowRight, CheckCircle2, Layers } from "lucide-react";

import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <DashboardContent>
      <DashboardPageHeader
        eyebrow="Workspace Shell"
        title="OutcomeOS Workspace"
        badgeLabel="Shell Ready"
        description="Reusable analytics workspace shell with collapsible sidebar, workspace switcher, dynamic breadcrumbs, command search (⌘K), notifications, and account menu."
        actions={
          <LinkButton href="/onboarding" variant="outline" size="sm">
            Workspace setup
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </LinkButton>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Layers className="size-4 text-emerald" aria-hidden="true" />
                Shell Capabilities
              </CardTitle>
              <Badge variant="neutral">Static Prototype</Badge>
            </div>
            <CardDescription>
              Core navigation and chrome ready for feature modules.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 text-ink">
              <CheckCircle2
                className="size-4 shrink-0 text-emerald"
                aria-hidden="true"
              />
              <span>Expanded &amp; icon-collapsed sidebar (`⌘B`)</span>
            </div>
            <div className="flex items-center gap-2 text-ink">
              <CheckCircle2
                className="size-4 shrink-0 text-emerald"
                aria-hidden="true"
              />
              <span>Grouped &amp; nested navigation with active states</span>
            </div>
            <div className="flex items-center gap-2 text-ink">
              <CheckCircle2
                className="size-4 shrink-0 text-emerald"
                aria-hidden="true"
              />
              <span>Command palette (`⌘K`), notifications, and user menu</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Next Feature Scope</CardTitle>
              <Badge variant="pending">Pending Pages</Badge>
            </div>
            <CardDescription>
              Individual dashboard routes will compose this shell.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            Overview metrics, Outcome Verification Ledger, Campaigns, Orders,
            Products, Unified Inbox, Profit Analytics, Growth Studio, AI
            Copilot, Integrations, and Settings will be built in dedicated
            feature branches.
          </CardContent>
        </Card>
      </div>
    </DashboardContent>
  );
}
