"use client";
import { useState } from "react";
import { Search, Upload } from "lucide-react";
import { ConnectionDialog } from "@/components/dashboard/integrations/connection-dialog";
import { ImportDialog } from "@/components/dashboard/integrations/import-dialog";
import { IntegrationCard } from "@/components/dashboard/integrations/integration-card";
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
import { INTEGRATIONS } from "@/mocks/integrations.mock";
import type { Integration } from "@/types/integration.type";

const CATEGORIES = [
  "All categories",
  "Advertising",
  "Commerce",
  "Communication",
  "Analytics",
  "Courier",
  "Payments & data",
];
export function IntegrationsWorkspace() {
  const [items, setItems] = useState(INTEGRATIONS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [tab, setTab] = useState("all");
  const selected = items.find((item) => item.id === selectedId) ?? null;
  const connected = items.filter((item) => item.status === "connected").length;
  const visible = items.filter(
    (item) =>
      (tab === "all" || item.status === tab) &&
      (category === "All categories" || item.category === category) &&
      `${item.name} ${item.description} ${item.data}`
        .toLowerCase()
        .includes(search.toLowerCase().trim()),
  );
  function selectIntegration(item: Integration) {
    if (item.id === "csv") setImportOpen(true);
    else setSelectedId(item.id);
  }
  function updateStatus(id: string, status: Integration["status"]) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  }
  return (
    <div className="flex flex-col gap-6">
      <section
        className="flex flex-col gap-4 rounded-xl border border-border bg-secondary/40 p-5 sm:flex-row sm:items-center sm:justify-between"
        aria-label="Connection summary"
      >
        <div>
          <p className="text-sm font-semibold text-ink">Your data sources</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {connected} connected sources · Last synchronization 14 minutes ago
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Illustrative connection and synchronization statuses. Changes last
            only for this session.
          </p>
        </div>
        <Button variant="outline" onClick={() => setImportOpen(true)}>
          <Upload className="size-4" aria-hidden="true" /> Import CSV
        </Button>
      </section>
      <section
        className="flex flex-col gap-4"
        aria-label="Integration marketplace"
      >
        <div>
          <h2 className="text-lg font-semibold text-ink">
            Explore integrations
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Find the sources that matter to your business.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Tabs
            value={tab}
            onValueChange={(value) => {
              if (value) setTab(value);
            }}
          >
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="connected">Connected</TabsTrigger>
              <TabsTrigger value="available">Available</TabsTrigger>
              <TabsTrigger value="planned">Planned</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                className="pl-9"
                placeholder="Search integrations"
                aria-label="Search integrations"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              value={category}
              onValueChange={(value) => {
                if (value) setCategory(value);
              }}
            >
              <SelectTrigger aria-label="Category" className="sm:w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {visible.length ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((item) => (
              <IntegrationCard
                key={item.id}
                integration={item}
                onSelect={selectIntegration}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            No integrations match your filters. Try another search or category.
          </p>
        )}
      </section>
      <ConnectionDialog
        integration={selected}
        onClose={() => setSelectedId(null)}
        onStatusChange={updateStatus}
      />
      <ImportDialog open={importOpen} onClose={() => setImportOpen(false)} />
    </div>
  );
}
