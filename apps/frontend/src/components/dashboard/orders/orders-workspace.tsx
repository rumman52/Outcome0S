"use client";

import { useState } from "react";
import { Download, Upload } from "lucide-react";
import { OrdersFilters } from "@/components/dashboard/orders/orders-filters";
import { OrderDetail } from "@/components/dashboard/orders/order-detail";
import { OrdersTable } from "@/components/dashboard/orders/orders-table";
import { TablePagination } from "@/components/shared/common/table-pagination";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ORDERS } from "@/mocks/orders.mock";
import type { Order } from "@/types/orders.type";

const TABS = [
  "All",
  "Awaiting fulfillment",
  "Delivered",
  "Returned / cancelled",
];

export function OrdersWorkspace() {
  const [tab, setTab] = useState("All");
  const [query, setQuery] = useState("");
  const [channel, setChannel] = useState("All channels");
  const [courier, setCourier] = useState("All couriers");
  const [payment, setPayment] = useState("All payments");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [sort, setSort] = useState("Newest first");
  const [compact, setCompact] = useState(true);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Order | null>(null);
  const [notice, setNotice] = useState("");
  const pageSize = 5;
  const filtered = ORDERS.filter((order) => {
    const matchesTab =
      tab === "All" ||
      (tab === "Awaiting fulfillment" && order.fulfillment === "In transit") ||
      (tab === "Delivered" && order.fulfillment === "Delivered") ||
      (tab === "Returned / cancelled" &&
        ["Returned", "Cancelled"].includes(order.fulfillment));
    const matchesQuery = [
      order.outcome.order,
      order.customer,
      order.product,
      order.tracking,
    ].some((value) => value.toLowerCase().includes(query.trim().toLowerCase()));
    return (
      matchesTab &&
      matchesQuery &&
      (channel === "All channels" || order.channel === channel) &&
      (courier === "All couriers" || order.courier === courier) &&
      (payment === "All payments" || order.payment === payment) &&
      (!start || order.date >= start) &&
      (!end || order.date <= end)
    );
  }).sort((a, b) =>
    sort === "Oldest first"
      ? a.date.localeCompare(b.date)
      : sort === "Highest value"
        ? b.outcome.reported - a.outcome.reported
        : b.date.localeCompare(a.date),
  );
  const safePage = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / pageSize)),
  );
  const stats = [
    ["Total orders", ORDERS.length],
    [
      "Awaiting fulfillment",
      ORDERS.filter((order) => order.fulfillment === "In transit").length,
    ],
    [
      "Delivered",
      ORDERS.filter((order) => order.fulfillment === "Delivered").length,
    ],
    [
      "Returned or cancelled",
      ORDERS.filter((order) =>
        ["Returned", "Cancelled"].includes(order.fulfillment),
      ).length,
    ],
    [
      "Payment / COD pending",
      ORDERS.filter((order) => ["Pending", "Review"].includes(order.payment))
        .length,
    ],
  ];
  function resetPage() {
    setPage(1);
  }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Dhaka Thread · Fictional orders in BDT
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setNotice(
                "Import is unavailable in this static demo. No file is uploaded.",
              )
            }
          >
            <Upload />
            Import orders
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setNotice(
                "Export is unavailable in this static demo. No file is created.",
              )
            }
          >
            <Download />
            Export
          </Button>
        </div>
      </div>
      {notice && (
        <div
          role="status"
          className="flex justify-between gap-3 rounded-lg border border-border bg-secondary p-3 text-sm"
        >
          {notice}
          <button
            type="button"
            onClick={() => setNotice("")}
            className="font-medium underline"
          >
            Dismiss
          </button>
        </div>
      )}
      <section
        aria-label="Order summary"
        className="grid grid-cols-2 divide-border rounded-xl border border-border bg-card sm:grid-cols-3 xl:grid-cols-5"
      >
        {stats.map(([label, value]) => (
          <div
            key={label}
            className="border-b border-border px-4 py-3 last:border-0 xl:border-r xl:border-b-0"
          >
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">{value}</p>
          </div>
        ))}
      </section>
      <section
        aria-label="Orders list"
        className="overflow-hidden rounded-xl border border-border bg-card"
      >
        <div className="border-b border-border px-4 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-semibold">Order ledger</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Track each order from placement to settlement.
              </p>
            </div>
            <span className="text-xs text-muted-foreground">
              {filtered.length} results
            </span>
          </div>
          <Tabs
            value={tab}
            onValueChange={(value) => {
              setTab(value);
              resetPage();
            }}
            className="mt-4 overflow-x-auto pb-4"
          >
            <TabsList className="h-9 gap-1 bg-muted p-1">
              {TABS.map((item) => (
                <TabsTrigger
                  key={item}
                  value={item}
                  className="px-3 text-xs data-active:bg-card data-active:text-ink data-active:shadow-xs"
                >
                  {item}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <OrdersFilters
          query={query}
          setQuery={setQuery}
          channel={channel}
          setChannel={setChannel}
          courier={courier}
          setCourier={setCourier}
          payment={payment}
          setPayment={setPayment}
          start={start}
          setStart={setStart}
          end={end}
          setEnd={setEnd}
          sort={sort}
          setSort={setSort}
          compact={compact}
          setCompact={setCompact}
          resetPage={resetPage}
        />
        <OrdersTable
          orders={filtered.slice(
            (safePage - 1) * pageSize,
            safePage * pageSize,
          )}
          compact={compact}
          onSelect={setSelected}
        />
        <TablePagination
          page={safePage}
          pageSize={pageSize}
          totalCount={filtered.length}
          itemLabel="orders"
          onPageChange={setPage}
        />
      </section>
      <OrderDetail order={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
