"use client";

import { ExternalLink, PauseCircle, PlayCircle, Sparkles } from "lucide-react";

import { ToolBrandIcon } from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  formatBdt,
  getProductSourceLabel,
  getTotalNetProfitBdt,
  getUnitMarginPercent,
  getUnitNetProfitBdt,
} from "@/lib/products.util";
import type { ProductDetailSheetProps } from "@/types/products.type";

export function ProductDetailSheet({
  product,
  open,
  onOpenChange,
  onUpdateCogs,
  onTogglePause,
}: ProductDetailSheetProps) {
  if (!product) {
    return <Sheet open={false} onOpenChange={onOpenChange} />;
  }

  const unitNet = getUnitNetProfitBdt(product);
  const marginPct = getUnitMarginPercent(product);
  const totalNet = getTotalNetProfitBdt(product);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto duration-300 data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full motion-reduce:transition-none sm:max-w-lg">
        <SheetHeader className="border-b border-border pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral" className="font-mono">
              {product.sku}
            </Badge>
            <Badge
              variant={
                product.status === "active"
                  ? "verified"
                  : product.status === "watchlist"
                    ? "pending"
                    : "neutral"
              }
            >
              {product.status === "active"
                ? "Active"
                : product.status === "watchlist"
                  ? "High-RTO Watchlist"
                  : "Paused"}
            </Badge>
          </div>
          <SheetTitle className="mt-1 font-heading text-xl text-ink">
            {product.name}
          </SheetTitle>
          <SheetDescription className="flex items-center gap-1.5 text-xs">
            <ToolBrandIcon
              brand={product.source === "csv" ? "spreadsheets" : product.source}
              className="size-3.5"
            />
            <span>
              Primary source: {getProductSourceLabel(product.source)} · Synced{" "}
              {product.lastSyncedAt}
            </span>
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-5 p-4">
          <div className="rounded-xl border border-border bg-secondary/40 p-3.5 text-xs text-muted-foreground">
            Title, selling price, and inventory count ({product.stockCount}{" "}
            units) are synced from your merchant storefront (
            <span className="font-mono text-ink">{product.storeHandle}</span>).
          </div>

          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Unit Economics Waterfall (BDT)
              </h3>
              <Badge variant="neutral">Interactive preview</Badge>
            </div>

            <div className="space-y-2 rounded-xl border border-border bg-card p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Selling Price</span>
                <span className="font-medium text-ink tabular-nums">
                  {formatBdt(product.sellingPriceBdt)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <Label
                  htmlFor="product-cogs-input"
                  className="text-xs font-normal text-muted-foreground"
                >
                  Landed COGS (Editable)
                </Label>
                <Input
                  id="product-cogs-input"
                  type="number"
                  min={0}
                  step={10}
                  value={product.landedCogsBdt}
                  onChange={(event) => {
                    const parsed = Number(event.target.value);
                    if (!Number.isNaN(parsed) && parsed >= 0) {
                      onUpdateCogs(product.id, parsed);
                    }
                  }}
                  className="h-8 w-28 text-right font-mono text-xs tabular-nums"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  Avg. Courier &amp; COD Fee
                </span>
                <span className="text-ink tabular-nums">
                  -{formatBdt(product.courierFeeBdt)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  RTO Loss Allocation ({product.rtoRate.toFixed(1)}% RTO)
                </span>
                <span className="text-destructive tabular-nums">
                  -{formatBdt(product.rtoDragBdt)}
                </span>
              </div>

              <Separator />

              <div className="flex items-center justify-between pt-0.5">
                <span className="font-semibold text-ink">
                  Verified Unit Net Profit
                </span>
                <span className="font-heading text-base font-semibold text-emerald tabular-nums">
                  {formatBdt(unitNet)} ({marginPct.toFixed(1)}%)
                </span>
              </div>
              <div className="flex items-center justify-between text-[0.6875rem] text-muted-foreground">
                <span>
                  30d Contribution ({product.deliveredUnits} delivered /{" "}
                  {product.placedOrders} placed)
                </span>
                <span className="font-semibold text-ink tabular-nums">
                  {formatBdt(totalNet)}
                </span>
              </div>
            </div>
          </section>

          <section className="space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Courier Delivery &amp; Return Split
            </h3>
            <div className="space-y-2 rounded-xl border border-border bg-card p-3.5 text-xs">
              {product.courierSplits.map((split) => (
                <div
                  key={split.courier}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <ToolBrandIcon
                      brand={
                        split.courier.toLowerCase() as
                          "steadfast" | "pathao" | "redx"
                      }
                      className="size-3.5"
                    />
                    <span className="font-medium text-ink">
                      {split.courier}
                    </span>
                  </div>
                  <span className="text-muted-foreground tabular-nums">
                    <span className="font-medium text-emerald">
                      {split.delivered} delivered
                    </span>{" "}
                    ·{" "}
                    <span className="font-medium text-destructive">
                      {split.rto} RTO
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-border bg-mint-soft/50 p-3.5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-emerald">
              <Sparkles className="size-3.5" aria-hidden="true" />
              <span>AI Margin Note ({product.primaryChannel})</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-ink">{product.aiNote}</p>
          </section>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onTogglePause(product.id)}
            >
              {product.status === "paused" ? (
                <>
                  <PlayCircle className="size-3.5" aria-hidden="true" />
                  Resume Promotion (Preview)
                </>
              ) : (
                <>
                  <PauseCircle className="size-3.5" aria-hidden="true" />
                  Pause Promotion (Preview)
                </>
              )}
            </Button>

            <LinkButton href="/dashboard/copilot" variant="default" size="sm">
              Ask AI Copilot
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
