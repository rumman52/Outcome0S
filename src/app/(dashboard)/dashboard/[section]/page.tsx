import { notFound } from "next/navigation";

import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { LinkButton } from "@/components/ui/button";
import { DASHBOARD_ROUTE_LABELS } from "@/constants/dashboard-nav.constant";

export default async function PlannedDashboardPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const title = DASHBOARD_ROUTE_LABELS[`/dashboard/${section}`];
  if (!title || ["copilot", "outcomes", "products"].includes(section))
    notFound();

  return (
    <DashboardContent>
      <DashboardPageHeader
        title={title}
        description="This section is planned for a future prototype update."
      />
      <LinkButton href="/dashboard" variant="outline" className="w-fit">
        Back to overview
      </LinkButton>
    </DashboardContent>
  );
}
