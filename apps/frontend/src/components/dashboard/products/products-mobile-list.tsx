"use client";

import { Badge } from "@/components/ui/badge";
import {
  formatBdt,
  getProductStatusBadgeProps,
  getTotalNetProfitBdt,
  getUnitNetProfitBdt,
} from "@/lib/products.util";
import type { ProductsMobileListProps } from "@/types/products.type";

export function ProductsMobileList({
  products,
  onSelectProduct,
}: ProductsMobileListProps) {
  return (
    <div className="flex flex-col gap-2.5 p-3.5 xl:hidden">
      {products.map((product) => {
        const statusBadge = getProductStatusBadgeProps(product.status);
        const unitNet = getUnitNetProfitBdt(product);
        const totalNet = getTotalNetProfitBdt(product);

        return (
          <button
            key={product.id}
            type="button"
            onClick={() => onSelectProduct(product)}
            className="flex flex-col gap-2.5 rounded-xl border border-border bg-background/70 p-3.5 text-left transition-colors hover:bg-secondary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-ink">{product.name}</p>
                <p className="text-xs text-muted-foreground">
                  {product.sku} · {product.category}
                </p>
              </div>
              <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-border/70 pt-2.5 text-xs">
              <div>
                <p className="text-muted-foreground">Unit Net</p>
                <p className="font-semibold text-ink tabular-nums">
                  {formatBdt(unitNet)}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">RTO Rate</p>
                <p className="font-semibold text-ink tabular-nums">
                  {product.rtoRate.toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Net Profit</p>
                <p className="font-semibold text-emerald tabular-nums">
                  {formatBdt(totalNet)}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
