import { Search } from "lucide-react";
import { FilterSelect } from "@/components/shared/common/filter-select";
import { Input } from "@/components/ui/input";
import type { OrdersFiltersProps } from "@/types/orders.type";

export function OrdersFilters({
  query,
  setQuery,
  channel,
  setChannel,
  courier,
  setCourier,
  payment,
  setPayment,
  start,
  setStart,
  end,
  setEnd,
  sort,
  setSort,
  compact,
  setCompact,
  resetPage,
}: OrdersFiltersProps) {
  return (
    <div className="flex flex-col gap-2 border-b border-border p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <div className="relative min-w-0 flex-1 sm:min-w-56">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground"
          />
          <Input
            className="h-9 pl-9 text-xs"
            aria-label="Search orders"
            placeholder="Search order, customer, product or tracking"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              resetPage();
            }}
          />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <FilterSelect
            label="Filter by channel"
            value={channel}
            options={["All channels", "Shopify", "WooCommerce", "WhatsApp"]}
            onChange={(value) => {
              setChannel(value);
              resetPage();
            }}
          />
          <FilterSelect
            label="Filter by courier"
            value={courier}
            options={["All couriers", "Steadfast", "Pathao", "RedX"]}
            onChange={(value) => {
              setCourier(value);
              resetPage();
            }}
          />
          <FilterSelect
            label="Filter by payment"
            value={payment}
            options={[
              "All payments",
              "Settled",
              "Pending",
              "Review",
              "Not collected",
            ]}
            onChange={(value) => {
              setPayment(value);
              resetPage();
            }}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
          <label className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
            From{" "}
            <Input
              type="date"
              aria-label="Order date from"
              className="h-9 min-w-0 text-xs sm:w-36"
              value={start}
              onChange={(event) => {
                setStart(event.target.value);
                resetPage();
              }}
            />
          </label>
          <label className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
            To{" "}
            <Input
              type="date"
              aria-label="Order date to"
              className="h-9 min-w-0 text-xs sm:w-36"
              value={end}
              onChange={(event) => {
                setEnd(event.target.value);
                resetPage();
              }}
            />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <FilterSelect
            label="Sort orders"
            value={sort}
            options={["Newest first", "Oldest first", "Highest value"]}
            onChange={(value) => {
              setSort(value);
              resetPage();
            }}
          />
          <FilterSelect
            label="Table density"
            value={compact ? "Compact" : "Comfortable"}
            options={["Compact", "Comfortable"]}
            onChange={(value) => setCompact(value === "Compact")}
          />
        </div>
      </div>
    </div>
  );
}
