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
import type { ProductProfitRow } from "@/types/dashboard-overview.type";

type ProductProfitabilityCardProps = {
  products: readonly ProductProfitRow[];
};

export function ProductProfitabilityCard({
  products,
}: ProductProfitabilityCardProps) {
  return (
    <Card className="h-full">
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
        <div className="overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-[11px] font-semibold text-muted-foreground">
                <th className="py-2 pr-3 font-semibold">Product</th>
                <th className="px-2 py-2 text-right font-semibold">Units</th>
                <th className="px-2 py-2 text-right font-semibold">RTO</th>
                <th className="px-2 py-2 text-right font-semibold">Unit Net</th>
                <th className="py-2 pl-2 text-right font-semibold">
                  Contribution
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-secondary/40">
                  <td className="py-2.5 pr-3">
                    <p className="font-medium text-ink">{product.name}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {product.sku} · {product.category}
                    </p>
                  </td>
                  <td className="px-2 py-2.5 text-right text-ink tabular-nums">
                    {product.deliveredUnits}
                  </td>
                  <td className="px-2 py-2.5 text-right tabular-nums">
                    <Badge
                      variant={product.rtoRate >= 20 ? "rejected" : "neutral"}
                    >
                      {product.rtoRate}%
                    </Badge>
                  </td>
                  <td className="px-2 py-2.5 text-right text-ink tabular-nums">
                    {product.unitMarginBdt}
                  </td>
                  <td className="py-2.5 pl-2 text-right font-semibold text-emerald tabular-nums">
                    {product.netProfitBdt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
