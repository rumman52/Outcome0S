"use client";

import { useState } from "react";
import { Database, FileSpreadsheet, Plug } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { INGEST_MODES_MOCK } from "@/mocks/how-it-works.mock";

import type { IngestModeId } from "@/types/how-it-works.type";

export function DataSourceTabs() {
  const [activeMode, setActiveMode] = useState<IngestModeId>("csv");

  function handleTabChange(value: string) {
    const found = INGEST_MODES_MOCK.find((mode) => mode.id === value);
    if (found) {
      setActiveMode(found.id);
    }
  }

  return (
    <Card className="gap-4 border-border shadow-none">
      <CardHeader className="gap-3 border-b border-border pb-4">
        <Tabs value={activeMode} onValueChange={handleTabChange}>
          <TabsList
            aria-label="Data source mode"
            className="h-auto w-full flex-wrap justify-start gap-1 rounded-lg bg-secondary p-1"
          >
            <TabsTrigger
              value="csv"
              className="min-h-10 gap-1.5 py-2 text-xs font-semibold data-active:bg-forest data-active:text-light data-active:hover:text-light sm:min-h-8"
            >
              <FileSpreadsheet className="size-3.5" aria-hidden="true" />
              CSV Import
            </TabsTrigger>
            <TabsTrigger
              value="demo"
              className="min-h-10 gap-1.5 py-2 text-xs font-semibold data-active:bg-forest data-active:text-light data-active:hover:text-light sm:min-h-8"
            >
              <Database className="size-3.5" aria-hidden="true" />
              Sample Workspace
            </TabsTrigger>
            <TabsTrigger
              value="connectors"
              className="min-h-10 gap-1.5 py-2 text-xs font-semibold data-active:bg-forest data-active:text-light data-active:hover:text-light sm:min-h-8"
            >
              <Plug className="size-3.5" aria-hidden="true" />
              Connectors
            </TabsTrigger>
          </TabsList>

          {INGEST_MODES_MOCK.map((mode) => (
            <TabsContent key={mode.id} value={mode.id} className="pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-foreground">
                    {mode.headline}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {mode.helperText}
                  </p>
                </div>
                <Badge variant="verified">{mode.badgeText}</Badge>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardHeader>

      <CardContent>
        {activeMode === "csv" && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[24rem] text-left text-xs">
              <thead>
                <tr className="border-b border-border text-[0.6875rem] uppercase tracking-[0.06em] text-muted-foreground">
                  <th className="pb-2 pr-3 font-semibold">Order</th>
                  <th className="pb-2 pr-3 font-semibold">Zone</th>
                  <th className="pb-2 pr-3 font-semibold">Courier</th>
                  <th className="pb-2 text-right font-semibold">COD (BDT)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {INGEST_MODES_MOCK[0]?.csvRows?.map((row) => (
                  <tr key={row.orderId}>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-foreground">
                      {row.orderId}
                    </td>
                    <td className="py-2.5 pr-3 text-muted-foreground">
                      {row.customerZone}
                    </td>
                    <td className="py-2.5 pr-3 text-foreground">
                      {row.courier}
                    </td>
                    <td className="py-2.5 text-right font-semibold tabular-nums text-foreground">
                      {row.codAmount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeMode === "demo" && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {INGEST_MODES_MOCK[1]?.demoMetrics?.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-border bg-secondary/70 p-3"
              >
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-1 font-heading text-lg font-semibold tabular-nums text-foreground">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeMode === "connectors" && (
          <ul className="divide-y divide-border">
            {INGEST_MODES_MOCK[2]?.connectors?.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    {item.name}
                  </p>
                  <p className="text-[0.6875rem] text-muted-foreground">
                    {item.category}
                  </p>
                </div>
                <Badge variant="neutral">{item.status}</Badge>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
