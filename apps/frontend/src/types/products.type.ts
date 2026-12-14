export type ProductSource = "shopify" | "woocommerce" | "csv";

export type ProductStatus = "active" | "watchlist" | "paused";

export type ProductStatusFilter = "all" | ProductStatus;

export type ProductSourceFilter = "all" | ProductSource;

export type ProductCourierSplit = {
  courier: "Steadfast" | "Pathao" | "RedX";
  delivered: number;
  rto: number;
};

export type ProductCatalogItem = {
  id: string;
  sku: string;
  name: string;
  category: string;
  source: ProductSource;
  storeHandle: string;
  lastSyncedAt: string;
  status: ProductStatus;
  sellingPriceBdt: number;
  landedCogsBdt: number;
  courierFeeBdt: number;
  rtoDragBdt: number;
  stockCount: number;
  placedOrders: number;
  deliveredUnits: number;
  rtoRate: number;
  primaryChannel: string;
  courierSplits: readonly ProductCourierSplit[];
  aiNote: string;
};

export type ProductsKpiSummary = {
  activeCount: number;
  watchlistCount: number;
  pausedCount: number;
  verifiedRevenueBdt: number;
  totalNetProfitBdt: number;
  avgMarginPercent: number;
};

export type ProductsSyncBarProps = {
  lastSyncedLabel: string;
  syncedSkuCount: number;
  onOpenSync: () => void;
  onOpenImport: () => void;
};

export type ProductsKpiStripProps = {
  summary: ProductsKpiSummary;
};

export type ProductsToolbarProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: ProductStatusFilter;
  onStatusChange: (value: ProductStatusFilter) => void;
  sourceFilter: ProductSourceFilter;
  onSourceChange: (value: ProductSourceFilter) => void;
  categoryFilter: string;
  onCategoryChange: (value: string) => void;
  categories: readonly string[];
  hasActiveFilters: boolean;
  onResetFilters: () => void;
};

export type ProductsTableProps = {
  products: readonly ProductCatalogItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (nextPage: number) => void;
  onSelectProduct: (product: ProductCatalogItem) => void;
  onResetFilters: () => void;
};

export type ProductDetailSheetProps = {
  product: ProductCatalogItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdateCogs: (productId: string, nextCogsBdt: number) => void;
  onTogglePause: (productId: string) => void;
};

export type ProductsEmptyStateProps = {
  onResetFilters: () => void;
};

export type ProductsMobileListProps = {
  products: readonly ProductCatalogItem[];
  onSelectProduct: (product: ProductCatalogItem) => void;
};

export type ProductSyncDialogMode = "sync" | "import" | null;

export type ProductSyncDialogProps = {
  mode: ProductSyncDialogMode;
  onOpenChange: (open: boolean) => void;
  onCompleteSync: () => void;
  onCompleteCsvImport: () => void;
};
