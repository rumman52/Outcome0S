import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ProductProfitRow } from "@/types/dashboard-overview.type";

type ProductProfitabilityCardProps = {
  products: readonly ProductProfitRow[];
};

export function ProductProfitabilityCard({
  products,
}: ProductProfitabilityCardProps) {
  return (
    <Card className="h-full min-w-0">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base">Product Profitability</CardTitle>
            <CardDescription>
              Contribution margin per SKU after COD fees and RTO losses.
            </CardDescription>
          </div>
          <LinkButton href="/dashboard/products" variant="outline" size="xs">
            Catalog
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </LinkButton>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col gap-2.5 md:hidden">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-2 rounded-xl border border-border bg-background/60 p-3 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{product.name}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {product.sku} · {product.category}
                  </p>
                </div>
                <Badge variant={product.rtoRate >= 20 ? "rejected" : "neutral"}>
                  {product.rtoRate}% RTO
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-border/60 pt-2">
                <div>
                  <p className="text-[11px] text-muted-foreground">Units</p>
                  <p className="font-medium text-ink tabular-nums">
                    {product.deliveredUnits}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Unit Net</p>
                  <p className="font-medium text-ink tabular-nums">
                    {product.unitMarginBdt}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">
                    Contribution
                  </p>
                  <p className="font-semibold text-emerald tabular-nums">
                    {product.netProfitBdt}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Product</TableHead>
                <TableHead className="text-right">Units</TableHead>
                <TableHead className="text-right">RTO</TableHead>
                <TableHead className="text-right">Unit Net</TableHead>
                <TableHead className="text-right">Contribution</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <p className="font-medium text-ink">{product.name}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {product.sku} · {product.category}
                    </p>
                  </TableCell>
                  <TableCell className="text-right text-ink tabular-nums">
                    {product.deliveredUnits}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    <Badge
                      variant={product.rtoRate >= 20 ? "rejected" : "neutral"}
                    >
                      {product.rtoRate}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-ink tabular-nums">
                    {product.unitMarginBdt}
                  </TableCell>
                  <TableCell className="text-right font-semibold text-emerald tabular-nums">
                    {product.netProfitBdt}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
