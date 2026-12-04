"use client";

import { useMemo, useState } from "react";

import { ProductDetailSheet } from "@/components/dashboard/products/product-detail-sheet";
import { ProductSyncDialog } from "@/components/dashboard/products/product-sync-dialog";
import { ProductsKpiStrip } from "@/components/dashboard/products/products-kpi-strip";
import { ProductsSyncBar } from "@/components/dashboard/products/products-sync-bar";
import { ProductsTable } from "@/components/dashboard/products/products-table";
import { ProductsToolbar } from "@/components/dashboard/products/products-toolbar";
import { computeProductsKpiSummary } from "@/lib/products.util";
import { INITIAL_PRODUCT_CATALOG } from "@/mocks/products.mock";
import type {
  ProductCatalogItem,
  ProductSourceFilter,
  ProductStatusFilter,
  ProductSyncDialogMode,
} from "@/types/products.type";

const PAGE_SIZE = 5;

export function ProductsWorkspace() {
  const [products, setProducts] = useState<readonly ProductCatalogItem[]>(
    INITIAL_PRODUCT_CATALOG,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProductStatusFilter>("all");
  const [sourceFilter, setSourceFilter] = useState<ProductSourceFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );
  const [detailOpen, setDetailOpen] = useState(false);
  const [syncDialogMode, setSyncDialogMode] =
    useState<ProductSyncDialogMode>(null);
  const [lastSyncedLabel, setLastSyncedLabel] = useState("14m ago");

  const categories = useMemo(
    () => Array.from(new Set(products.map((item) => item.category))),
    [products],
  );

  const summary = useMemo(
    () => computeProductsKpiSummary(products),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (sourceFilter !== "all" && item.source !== sourceFilter) {
        return false;
      }
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [products, searchQuery, statusFilter, sourceFilter, categoryFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE),
  );
  const safePage = Math.min(page, totalPages);

  const paginatedProducts = useMemo(() => {
    const startIndex = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  const selectedProduct = useMemo(
    () => products.find((item) => item.id === selectedProductId) ?? null,
    [products, selectedProductId],
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    statusFilter !== "all" ||
    sourceFilter !== "all" ||
    categoryFilter !== "all";

  function handleResetFilters() {
    setSearchQuery("");
    setStatusFilter("all");
    setSourceFilter("all");
    setCategoryFilter("all");
    setPage(1);
  }

  function handleUpdateCogs(productId: string, nextCogsBdt: number) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, landedCogsBdt: nextCogsBdt } : item,
      ),
    );
  }

  function handleTogglePause(productId: string) {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== productId) return item;
        const nextStatus =
          item.status === "paused"
            ? item.rtoRate >= 20
              ? "watchlist"
              : "active"
            : "paused";
        return { ...item, status: nextStatus };
      }),
    );
  }

  function handleCompleteSync() {
    setLastSyncedLabel("just now");
    setProducts((prev) =>
      prev.map((item) =>
        item.source !== "csv" ? { ...item, lastSyncedAt: "just now" } : item,
      ),
    );
    setSyncDialogMode(null);
  }

  function handleCompleteCsvImport() {
    setLastSyncedLabel("just now");
    setProducts((prev) =>
      prev.map((item) =>
        item.id === "prod-4"
          ? { ...item, landedCogsBdt: 1410, lastSyncedAt: "just now" }
          : item,
      ),
    );
    setSyncDialogMode(null);
  }

  return (
    <div className="flex flex-col gap-4">
      <ProductsSyncBar
        lastSyncedLabel={lastSyncedLabel}
        syncedSkuCount={products.length}
        onOpenSync={() => setSyncDialogMode("sync")}
        onOpenImport={() => setSyncDialogMode("import")}
      />

      <ProductsKpiStrip summary={summary} />

      <ProductsToolbar
        searchQuery={searchQuery}
        onSearchChange={(value) => {
          setSearchQuery(value);
          setPage(1);
        }}
        statusFilter={statusFilter}
        onStatusChange={(value) => {
          setStatusFilter(value);
          setPage(1);
        }}
        sourceFilter={sourceFilter}
        onSourceChange={(value) => {
          setSourceFilter(value);
          setPage(1);
        }}
        categoryFilter={categoryFilter}
        onCategoryChange={(value) => {
          setCategoryFilter(value);
          setPage(1);
        }}
        categories={categories}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      <ProductsTable
        products={paginatedProducts}
        totalCount={filteredProducts.length}
        page={safePage}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
        onSelectProduct={(product) => {
          setSelectedProductId(product.id);
          setDetailOpen(true);
        }}
        onResetFilters={handleResetFilters}
      />

      <ProductDetailSheet
        product={selectedProduct}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onUpdateCogs={handleUpdateCogs}
        onTogglePause={handleTogglePause}
      />

      <ProductSyncDialog
        mode={syncDialogMode}
        onOpenChange={(open) => {
          if (!open) setSyncDialogMode(null);
        }}
        onCompleteSync={handleCompleteSync}
        onCompleteCsvImport={handleCompleteCsvImport}
      />
    </div>
  );
}
