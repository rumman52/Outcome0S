import type {
  ProductCatalogItem,
  ProductSource,
  ProductStatus,
  ProductsKpiSummary,
} from "@/types/products.type";

const bdtFormatter = new Intl.NumberFormat("en-IN");

export function formatBdt(amount: number, withSign = false): string {
  const absFormatted = `৳${bdtFormatter.format(Math.abs(Math.round(amount)))}`;
  if (amount < 0) {
    return `-${absFormatted}`;
  }
  if (withSign && amount > 0) {
    return `+${absFormatted}`;
  }
  return absFormatted;
}

export function getUnitNetProfitBdt(product: ProductCatalogItem): number {
  return (
    product.sellingPriceBdt -
    product.landedCogsBdt -
    product.courierFeeBdt -
    product.rtoDragBdt
  );
}

export function getUnitMarginPercent(product: ProductCatalogItem): number {
  if (product.sellingPriceBdt <= 0) {
    return 0;
  }
  return (getUnitNetProfitBdt(product) / product.sellingPriceBdt) * 100;
}

export function getTotalNetProfitBdt(product: ProductCatalogItem): number {
  return getUnitNetProfitBdt(product) * product.deliveredUnits;
}

export function getVerifiedRevenueBdt(product: ProductCatalogItem): number {
  return product.sellingPriceBdt * product.deliveredUnits;
}

export function getProductSourceLabel(source: ProductSource): string {
  switch (source) {
    case "shopify":
      return "Shopify";
    case "woocommerce":
      return "WooCommerce";
    case "csv":
      return "CSV Import";
  }
}

export function computeProductsKpiSummary(
  products: readonly ProductCatalogItem[],
): ProductsKpiSummary {
  let activeCount = 0;
  let watchlistCount = 0;
  let pausedCount = 0;
  let verifiedRevenueBdt = 0;
  let totalNetProfitBdt = 0;

  for (const item of products) {
    if (item.status === "active") activeCount += 1;
    if (item.status === "watchlist") watchlistCount += 1;
    if (item.status === "paused") pausedCount += 1;
    verifiedRevenueBdt += getVerifiedRevenueBdt(item);
    totalNetProfitBdt += getTotalNetProfitBdt(item);
  }

  const avgMarginPercent =
    verifiedRevenueBdt > 0 ? (totalNetProfitBdt / verifiedRevenueBdt) * 100 : 0;

  return {
    activeCount,
    watchlistCount,
    pausedCount,
    verifiedRevenueBdt,
    totalNetProfitBdt,
    avgMarginPercent,
  };
}

export function getProductStatusBadgeProps(status: ProductStatus) {
  if (status === "active") {
    return { variant: "verified" as const, label: "Active" };
  }
  if (status === "watchlist") {
    return { variant: "pending" as const, label: "Watchlist" };
  }
  return { variant: "neutral" as const, label: "Paused" };
}
