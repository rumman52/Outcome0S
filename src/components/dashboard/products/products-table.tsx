"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { ProductsEmptyState } from "@/components/dashboard/products/products-empty-state";
import { ProductsMobileList } from "@/components/dashboard/products/products-mobile-list";
import { ToolBrandIcon } from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatBdt,
  getProductStatusBadgeProps,
  getProductSourceLabel,
  getTotalNetProfitBdt,
  getUnitMarginPercent,
  getUnitNetProfitBdt,
} from "@/lib/products.util";
import type { ProductsTableProps } from "@/types/products.type";

function getRtoBadgeVariant(rtoRate: number) {
  if (rtoRate >= 20) return "rejected" as const;
  if (rtoRate >= 15) return "pending" as const;
  return "verified" as const;
}

export function ProductsTable({
  products,
  totalCount,
  page,
  pageSize,
  onPageChange,
  onSelectProduct,
  onResetFilters,
}: ProductsTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const startItem = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalCount);

  if (totalCount === 0) {
    return <ProductsEmptyState onResetFilters={onResetFilters} />;
  }

  return (
    <Card className="overflow-hidden py-0">
      <CardContent className="p-0">
        <ProductsMobileList
          products={products}
          onSelectProduct={onSelectProduct}
        />

        <div className="hidden px-4 pt-1 xl:block">
          <Table className="table-fixed">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[30%]">Product</TableHead>
                <TableHead className="hidden whitespace-nowrap 2xl:table-cell">
                  Source
                </TableHead>
                <TableHead className="text-right whitespace-nowrap">
                  Price
                </TableHead>
                <TableHead className="hidden text-right whitespace-nowrap 2xl:table-cell">
                  COGS
                </TableHead>
                <TableHead className="text-right whitespace-nowrap">
                  Delivered
                </TableHead>
                <TableHead className="text-right whitespace-nowrap">
                  RTO %
                </TableHead>
                <TableHead className="text-right whitespace-nowrap">
                  Unit Net
                </TableHead>
                <TableHead className="text-right whitespace-nowrap">
                  Net Profit
                </TableHead>
                <TableHead className="text-right whitespace-nowrap">
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => {
                const statusBadge = getProductStatusBadgeProps(product.status);
                const unitNet = getUnitNetProfitBdt(product);
                const marginPct = getUnitMarginPercent(product);
                const totalNet = getTotalNetProfitBdt(product);

                return (
                  <TableRow
                    key={product.id}
                    onClick={() => onSelectProduct(product)}
                    className="group cursor-pointer transition-colors hover:bg-secondary/50 focus-within:bg-secondary/60"
                  >
                    <TableCell className="py-3">
                      <div className="flex flex-col">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            onSelectProduct(product);
                          }}
                          className="w-fit rounded text-left font-medium text-ink hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                          {product.name}
                        </button>
                        <span className="text-xs text-muted-foreground">
                          {product.sku} · {product.category} ·{" "}
                          {product.stockCount} in stock
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden py-3 whitespace-nowrap 2xl:table-cell">
                      <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <ToolBrandIcon
                          brand={
                            product.source === "csv"
                              ? "spreadsheets"
                              : product.source
                          }
                          className="size-3.5"
                        />
                        <span>{getProductSourceLabel(product.source)}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-right whitespace-nowrap tabular-nums">
                      {formatBdt(product.sellingPriceBdt)}
                    </TableCell>
                    <TableCell className="hidden py-3 text-right whitespace-nowrap text-muted-foreground tabular-nums 2xl:table-cell">
                      {formatBdt(product.landedCogsBdt)}
                    </TableCell>
                    <TableCell className="py-3 text-right whitespace-nowrap tabular-nums">
                      {product.deliveredUnits}
                    </TableCell>
                    <TableCell className="py-3 text-right whitespace-nowrap">
                      <Badge
                        variant={getRtoBadgeVariant(product.rtoRate)}
                        className="tabular-nums"
                      >
                        {product.rtoRate.toFixed(1)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="py-3 text-right whitespace-nowrap tabular-nums">
                      <div className="flex flex-col items-end">
                        <span className="font-medium text-ink">
                          {formatBdt(unitNet)}
                        </span>
                        <span className="text-[0.6875rem] text-muted-foreground">
                          {marginPct.toFixed(1)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-right font-semibold whitespace-nowrap text-emerald tabular-nums">
                      {formatBdt(totalNet)}
                    </TableCell>
                    <TableCell className="py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Badge variant={statusBadge.variant}>
                          {statusBadge.label}
                        </Badge>
                        <ChevronRight
                          className="size-3.5 text-muted-foreground opacity-50 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-border px-4 py-3 text-xs text-muted-foreground sm:flex-row">
          <p className="tabular-nums">
            Showing <span className="font-medium text-ink">{startItem}</span>–
            <span className="font-medium text-ink">{endItem}</span> of{" "}
            <span className="font-medium text-ink">{totalCount}</span> synced
            products
          </p>

          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="xs"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
            >
              <ChevronLeft className="size-3.5" aria-hidden="true" />
              Previous
            </Button>
            <span className="px-2 font-medium text-ink tabular-nums">
              Page {page} of {totalPages}
            </span>
            <Button
              type="button"
              variant="outline"
              size="xs"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
            >
              Next
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
