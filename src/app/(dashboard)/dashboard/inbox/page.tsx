import { InboxWorkspace } from "@/components/dashboard/inbox/inbox-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";

export default function InboxPage() {
  return (
    <DashboardContent className="py-3 sm:py-4 lg:h-[calc(100dvh-3.5rem)] lg:flex-none lg:overflow-hidden">
      <InboxWorkspace />
    </DashboardContent>
  );
}
