import { AlertTriangle, CheckCircle2, Package, TrendingUp } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { formatBdt } from "@/lib/products.util";
import type { ProductsKpiStripProps } from "@/types/products.type";

export function ProductsKpiStrip({ summary }: ProductsKpiStripProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardContent className="flex items-start justify-between gap-3 pt-4 pb-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">
              Catalog Status
            </p>
            <p className="mt-1 font-heading text-2xl font-semibold tracking-tight text-ink tabular-nums">
              {summary.activeCount} Active
            </p>
            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
              {summary.watchlistCount} watchlist · {summary.pausedCount} paused
            </p>
          </div>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-ink">
            <Package className="size-4" aria-hidden="true" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-start justify-between gap-3 pt-4 pb-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">
              Verified Catalog Revenue
            </p>
            <p className="mt-1 font-heading text-2xl font-semibold tracking-tight text-ink tabular-nums">
              {formatBdt(summary.verifiedRevenueBdt)}
            </p>
            <p className="mt-1 text-xs text-emerald">
              Cash collected on delivered SKUs
            </p>
          </div>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-mint-soft text-emerald">
            <CheckCircle2 className="size-4" aria-hidden="true" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-start justify-between gap-3 pt-4 pb-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">
              Net Contribution Profit
            </p>
            <p className="mt-1 font-heading text-2xl font-semibold tracking-tight text-emerald tabular-nums">
              {formatBdt(summary.totalNetProfitBdt)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
              {summary.avgMarginPercent.toFixed(1)}% weighted net margin
            </p>
          </div>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-mint-soft text-emerald">
            <TrendingUp className="size-4" aria-hidden="true" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-start justify-between gap-3 pt-4 pb-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">
              High-RTO Watchlist
            </p>
            <p className="mt-1 font-heading text-2xl font-semibold tracking-tight text-ink tabular-nums">
              {summary.watchlistCount} SKUs
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Return rate at or above 20%
            </p>
          </div>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-status-pending-bg text-status-pending-fg">
            <AlertTriangle className="size-4" aria-hidden="true" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
