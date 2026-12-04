import { OrdersWorkspace } from "@/components/dashboard/orders/orders-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";

export default function OrdersPage() {
  return (
    <DashboardContent className="gap-5 py-5">
      <DashboardPageHeader
        title="Orders"
        description="Follow fulfillment, COD settlement, and verified outcomes in one place."
        badgeLabel="Demo data"
      />
      <OrdersWorkspace />
    </DashboardContent>
  );
}
