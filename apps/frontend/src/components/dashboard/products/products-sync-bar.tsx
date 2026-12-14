import { FileSpreadsheet, RefreshCw } from "lucide-react";

import { ToolBrandIcon } from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProductsSyncBarProps } from "@/types/products.type";

export function ProductsSyncBar({
  lastSyncedLabel,
  syncedSkuCount,
  onOpenSync,
  onOpenImport,
}: ProductsSyncBarProps) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-[14px] border border-border bg-card px-4 py-3 lg:flex-row lg:items-center">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1">
          <ToolBrandIcon brand="shopify" className="size-3.5" />
          <span className="font-medium text-ink">
            dhaka-threads.myshopify.com
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1">
          <ToolBrandIcon brand="woocommerce" className="size-3.5" />
          <span className="font-medium text-ink">dhakathreads.com.bd</span>
        </div>
        <span className="text-muted-foreground">
          <span className="font-medium text-ink tabular-nums">
            {syncedSkuCount} SKUs
          </span>{" "}
          synced {lastSyncedLabel}
        </span>
        <Badge variant="neutral">Sync preview</Badge>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:items-center">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onOpenImport}
        >
          <FileSpreadsheet className="size-3.5" aria-hidden="true" />
          Import COGS CSV
        </Button>
        <Button type="button" variant="default" size="sm" onClick={onOpenSync}>
          <RefreshCw className="size-3.5" aria-hidden="true" />
          Sync Storefront
        </Button>
      </div>
    </div>
  );
}
