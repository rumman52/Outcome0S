"use client";

import { CheckCircle2, FileSpreadsheet, RefreshCw } from "lucide-react";

import { ToolBrandIcon } from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ProductSyncDialogProps } from "@/types/products.type";

export function ProductSyncDialog({
  mode,
  onOpenChange,
  onCompleteSync,
  onCompleteCsvImport,
}: ProductSyncDialogProps) {
  const isSync = mode === "sync";

  return (
    <Dialog open={mode !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge variant="neutral">Preview</Badge>
          </div>
          <DialogTitle className="mt-1 font-heading">
            {isSync
              ? "Sync Merchant Storefront Catalog"
              : "Import Landed COGS via CSV"}
          </DialogTitle>
          <DialogDescription>
            {isSync
              ? "Your connected merchant website remains the primary source of truth for SKU titles, selling prices, and inventory counts."
              : "Upload or preview a COGS spreadsheet to enrich synced storefront SKUs with landed cost and packaging fees in BDT."}
          </DialogDescription>
        </DialogHeader>

        {isSync ? (
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
              <div className="flex items-center gap-2.5">
                <ToolBrandIcon brand="shopify" />
                <div>
                  <p className="font-medium text-ink">
                    dhaka-threads.myshopify.com
                  </p>
                  <p className="text-muted-foreground">
                    5 SKUs · Variants, Prices, Stock
                  </p>
                </div>
              </div>
              <CheckCircle2
                className="size-4 text-emerald"
                aria-hidden="true"
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
              <div className="flex items-center gap-2.5">
                <ToolBrandIcon brand="woocommerce" />
                <div>
                  <p className="font-medium text-ink">dhakathreads.com.bd</p>
                  <p className="text-muted-foreground">
                    2 SKUs · Products, Prices, Stock
                  </p>
                </div>
              </div>
              <CheckCircle2
                className="size-4 text-emerald"
                aria-hidden="true"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div className="rounded-xl border border-dashed border-border bg-secondary/40 p-4">
              <div className="flex items-center gap-2 font-medium text-ink">
                <FileSpreadsheet
                  className="size-4 text-emerald"
                  aria-hidden="true"
                />
                <span>Expected CSV Columns (BDT)</span>
              </div>
              <p className="mt-2 font-mono text-[0.6875rem] text-muted-foreground">
                sku, product_name, landed_cogs_bdt, packaging_bdt
              </p>
              <p className="mt-1 font-mono text-[0.6875rem] text-ink">
                DT-PNJ-04, Dhaka Handloom Panjabi, 1120, 45
              </p>
            </div>
            <p className="text-muted-foreground">
              Changes are temporary and won’t be saved.
            </p>
          </div>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={isSync ? onCompleteSync : onCompleteCsvImport}
          >
            {isSync ? (
              <>
                <RefreshCw className="size-3.5" aria-hidden="true" />
                Run Sync
              </>
            ) : (
              <>
                <FileSpreadsheet className="size-3.5" aria-hidden="true" />
                Apply Sample COGS
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
