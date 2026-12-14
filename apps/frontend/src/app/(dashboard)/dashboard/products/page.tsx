import { ArrowRight } from "lucide-react";

import { ProductsWorkspace } from "@/components/dashboard/products/products-workspace";
import { DashboardContent } from "@/components/dashboard/shell/dashboard-content";
import { DashboardPageHeader } from "@/components/dashboard/shell/dashboard-page-header";
import { LinkButton } from "@/components/ui/button";

export default function ProductsPage() {
  return (
    <DashboardContent className="gap-5 py-5">
      <DashboardPageHeader
        title="Products"
        description="Storefront-synced catalog with landed COGS, courier RTO drag, and verified unit contribution profit."
        actions={
          <>
            <LinkButton href="/dashboard/orders" variant="outline" size="sm">
              Orders
            </LinkButton>
            <LinkButton href="/dashboard/copilot" variant="default" size="sm">
              AI Copilot
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </LinkButton>
          </>
        }
      />

      <ProductsWorkspace />
    </DashboardContent>
  );
}
