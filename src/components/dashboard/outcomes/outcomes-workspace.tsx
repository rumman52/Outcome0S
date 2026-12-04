"use client";

import { useState } from "react";
import { Search, ShieldCheck } from "lucide-react";
import { OutcomeDetail } from "@/components/dashboard/outcomes/outcome-detail";
import { OutcomeTable } from "@/components/dashboard/outcomes/outcome-table";
import { TablePagination } from "@/components/shared/common/table-pagination";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DISPUTED_OUTCOMES } from "@/mocks/disputed-outcomes.mock";
import { LEDGER_OUTCOMES } from "@/mocks/outcomes.mock";
import type { LedgerOutcome } from "@/types/outcomes.type";

const OUTCOMES = [...LEDGER_OUTCOMES, ...DISPUTED_OUTCOMES];
const PAGE_SIZE = 5;
const STATUSES = ["all", "verified", "pending", "rejected", "disputed"];

export function OutcomesWorkspace() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const [type, setType] = useState("all");
  const [range, setRange] = useState("all");
  const [selected, setSelected] = useState<LedgerOutcome | null>(null);
  const filtered = OUTCOMES.filter(
    (item) =>
      (status === "all" || item.status === status) &&
      (source === "all" || item.source === source) &&
      (type === "all" || item.type === type) &&
      (range === "all" || item.updated >= range) &&
      `${item.id} ${item.order} ${item.source}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const safePage = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)),
  );
  const visibleOutcomes = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );
  const verified = OUTCOMES.filter((item) => item.status === "verified");
  const total = verified.reduce((sum, item) => sum + (item.verified ?? 0), 0);
  return (
    <div className="space-y-5">
      <div className="grid gap-3 lg:grid-cols-[1.2fr_2fr]">
        <div className="rounded-xl bg-forest p-5 text-light">
          <div className="flex items-center gap-2 text-sm text-mint">
            <ShieldCheck className="size-4" /> Verified value
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums">
            ৳{total.toLocaleString("en-IN")}
          </p>
          <p className="mt-2 text-xs leading-5 text-light/70">
            Collected value supported by matching evidence across{" "}
            {verified.length} outcomes.
          </p>
        </div>
        <div className="grid grid-cols-2 rounded-xl border border-border bg-card sm:grid-cols-4">
          {STATUSES.slice(1).map((item) => (
            <div
              key={item}
              className="border-border p-4 even:border-l sm:border-l"
            >
              <p className="text-xs text-muted-foreground capitalize">{item}</p>
              <p className="mt-3 text-2xl font-semibold tabular-nums">
                {OUTCOMES.filter((outcome) => outcome.status === item).length}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">outcomes</p>
            </div>
          ))}
        </div>
      </div>
      <section
        className="overflow-hidden rounded-xl border border-border bg-card [&_nav]:border-t-0"
        aria-label="Verification ledger records"
      >
        <div className="px-4 pt-4 sm:px-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-semibold">Outcome records</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Inspect the evidence behind each decision.
              </p>
            </div>
            <span className="text-xs text-muted-foreground">
              {filtered.length} results · fictional BDT data
            </span>
          </div>
          <Tabs
            value={status}
            onValueChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
            className="mt-4 overflow-x-auto"
          >
            <TabsList className="h-9 gap-1 bg-muted p-1">
              {STATUSES.map((item) => (
                <TabsTrigger
                  key={item}
                  value={item}
                  className="px-3 text-xs capitalize data-active:bg-card data-active:text-ink data-active:shadow-xs"
                >
                  {item}{" "}
                  <span>
                    {item === "all"
                      ? OUTCOMES.length
                      : OUTCOMES.filter((outcome) => outcome.status === item)
                          .length}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <div className="grid gap-2 border-t border-border p-4 sm:grid-cols-2 lg:grid-cols-[minmax(12rem,1fr)_repeat(3,minmax(9rem,auto))]">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
            <Input
              aria-label="Search outcomes"
              placeholder="Search ID, order or source"
              className="h-9 pl-9 text-xs"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
          </div>
          <Select
            value={range}
            onValueChange={(value) => {
              setRange(value ?? "all");
              setPage(1);
            }}
          >
            <SelectTrigger size="sm" aria-label="Date range">
              <SelectValue>
                {range === "all"
                  ? "All dates"
                  : range === "2026-12-04"
                    ? "Dec 4, 2026"
                    : "Since Dec 3, 2026"}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All dates</SelectItem>
                <SelectItem value="2026-12-04">Dec 4, 2026</SelectItem>
                <SelectItem value="2026-12-03">Since Dec 3, 2026</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select
            value={type}
            onValueChange={(value) => {
              setType(value ?? "all");
              setPage(1);
            }}
          >
            <SelectTrigger size="sm" aria-label="Outcome type">
              <SelectValue>
                {type === "all" ? "All outcome types" : type}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All outcome types</SelectItem>
                <SelectItem value="COD delivery">COD delivery</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select
            value={source}
            onValueChange={(value) => {
              setSource(value ?? "all");
              setPage(1);
            }}
          >
            <SelectTrigger size="sm" aria-label="Source">
              <SelectValue>
                {source === "all" ? "All sources" : source}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All sources</SelectItem>
                {["Meta Ads", "Google Ads", "WhatsApp", "Organic"].map(
                  (item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ),
                )}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <OutcomeTable outcomes={visibleOutcomes} onInspect={setSelected} />
        <TablePagination
          page={safePage}
          pageSize={PAGE_SIZE}
          totalCount={filtered.length}
          itemLabel="outcomes"
          onPageChange={setPage}
        />
      </section>
      <OutcomeDetail outcome={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
