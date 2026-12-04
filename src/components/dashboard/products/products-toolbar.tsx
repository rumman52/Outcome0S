"use client";

import { RotateCcw, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  ProductSourceFilter,
  ProductStatusFilter,
  ProductsToolbarProps,
} from "@/types/products.type";

const SOURCE_FILTER_LABELS: Record<ProductSourceFilter, string> = {
  all: "All Sources",
  shopify: "Shopify",
  woocommerce: "WooCommerce",
  csv: "CSV Import",
};

export function ProductsToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sourceFilter,
  onSourceChange,
  categoryFilter,
  onCategoryChange,
  categories,
  hasActiveFilters,
  onResetFilters,
}: ProductsToolbarProps) {
  const activeSourceLabel = SOURCE_FILTER_LABELS[sourceFilter] ?? "All Sources";
  const activeCategoryLabel =
    categoryFilter === "all" ? "All Categories" : categoryFilter;

  return (
    <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-3 sm:p-3.5">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <Tabs
          value={statusFilter}
          onValueChange={(value) =>
            onStatusChange(value as ProductStatusFilter)
          }
          className="w-full xl:w-auto"
        >
          <TabsList className="grid h-9 w-full grid-cols-4 gap-1 bg-muted p-1 sm:inline-flex sm:w-auto">
            <TabsTrigger
              value="all"
              className="px-3 text-xs data-active:bg-card data-active:text-ink data-active:shadow-xs"
            >
              All SKUs
            </TabsTrigger>
            <TabsTrigger
              value="active"
              className="px-3 text-xs data-active:bg-card data-active:text-ink data-active:shadow-xs"
            >
              Active
            </TabsTrigger>
            <TabsTrigger
              value="watchlist"
              className="px-3 text-xs data-active:bg-card data-active:text-ink data-active:shadow-xs"
            >
              Watchlist
            </TabsTrigger>
            <TabsTrigger
              value="paused"
              className="px-3 text-xs data-active:bg-card data-active:text-ink data-active:shadow-xs"
            >
              Paused
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center xl:justify-end">
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search name, SKU, or category..."
              aria-label="Search products by name, SKU, or category"
              className="h-9 pl-8 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <Select
              value={sourceFilter}
              onValueChange={(value) =>
                onSourceChange((value ?? "all") as ProductSourceFilter)
              }
            >
              <SelectTrigger
                size="sm"
                aria-label="Filter by storefront source"
                className="h-9 w-full text-xs font-medium sm:w-36"
              >
                <SelectValue>{activeSourceLabel}</SelectValue>
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="all">All Sources</SelectItem>
                <SelectItem value="shopify">Shopify</SelectItem>
                <SelectItem value="woocommerce">WooCommerce</SelectItem>
                <SelectItem value="csv">CSV Import</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={categoryFilter}
              onValueChange={(value) => onCategoryChange(value ?? "all")}
            >
              <SelectTrigger
                size="sm"
                aria-label="Filter by product category"
                className="h-9 w-full text-xs font-medium sm:w-40"
              >
                <SelectValue>{activeCategoryLabel}</SelectValue>
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {hasActiveFilters ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onResetFilters}
              className="self-start sm:self-auto"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
