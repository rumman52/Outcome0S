import { PackageSearch } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ProductsEmptyStateProps } from "@/types/products.type";

export function ProductsEmptyState({
  onResetFilters,
}: ProductsEmptyStateProps) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-3 py-14 text-center">
        <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
          <PackageSearch className="size-5" aria-hidden="true" />
        </div>
        <div className="max-w-sm space-y-1">
          <p className="font-heading text-base font-semibold text-ink">
            No matching products found
          </p>
          <p className="text-xs text-muted-foreground">
            Adjust your search query, storefront source, or status filter to
            inspect synced SKUs and contribution margins.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onResetFilters}
        >
          Reset all filters
        </Button>
      </CardContent>
    </Card>
  );
}
