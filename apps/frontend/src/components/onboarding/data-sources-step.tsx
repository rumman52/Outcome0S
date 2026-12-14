"use client";

import { CheckCircle2, Upload } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  DATA_SOURCE_MODES,
  OPTIONAL_CONNECTORS,
} from "@/constants/onboarding-options.constant";
import { cn } from "@/lib/utils";
import { CSV_PREVIEW_COLUMNS, CSV_SAMPLE_ROWS } from "@/mocks/onboarding.mock";

import type {
  OnboardingStepProps,
  OptionalConnectorId,
} from "@/types/onboarding.type";

export function DataSourcesStep({ data, onChange }: OnboardingStepProps) {
  function handleConnectorToggle(connectorId: OptionalConnectorId) {
    const exists = data.selectedConnectors.includes(connectorId);
    const next = exists
      ? data.selectedConnectors.filter((id) => id !== connectorId)
      : [...data.selectedConnectors, connectorId];
    onChange("selectedConnectors", next);
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        role="radiogroup"
        aria-label="Choose how to bring in data"
        className="grid gap-3 sm:grid-cols-3"
      >
        {DATA_SOURCE_MODES.map((mode) => {
          const Icon = mode.icon;
          const isSelected = data.dataSourceMode === mode.id;
          return (
            <label
              key={mode.id}
              className={cn(
                "flex cursor-pointer flex-col gap-2 rounded-xl border p-4 text-left transition-colors focus-within:ring-2 focus-within:ring-ring",
                isSelected
                  ? "border-emerald bg-mint-soft/50"
                  : "border-border bg-card hover:border-emerald/50",
              )}
            >
              <input
                type="radio"
                name="dataSourceMode"
                value={mode.id}
                checked={isSelected}
                onChange={() => onChange("dataSourceMode", mode.id)}
                className="sr-only"
              />
              <div className="flex items-center justify-between gap-2">
                <Icon
                  className={cn(
                    "size-4",
                    isSelected ? "text-emerald" : "text-muted-foreground",
                  )}
                  aria-hidden="true"
                />
                {mode.badge ? (
                  <Badge variant="verified">{mode.badge}</Badge>
                ) : null}
              </div>
              <span className="text-sm font-semibold text-ink">
                {mode.title}
              </span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                {mode.description}
              </span>
            </label>
          );
        })}
      </div>

      {data.dataSourceMode === "csv" ? (
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-secondary/50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-ink">
                Sample CSV format
              </p>
              <p className="text-xs text-muted-foreground">
                Columns matched automatically when you import orders.
              </p>
            </div>
            <label className="inline-flex min-h-10 max-w-full cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-emerald focus-within:ring-2 focus-within:ring-ring">
              <Upload
                className="size-3.5 shrink-0 text-emerald"
                aria-hidden="true"
              />
              <span className="truncate">
                {data.csvFileName || "Select sample CSV"}
              </span>
              <input
                type="file"
                accept=".csv,.xlsx"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onChange("csvFileName", file.name);
                  }
                }}
              />
            </label>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-secondary/60 font-mono text-muted-foreground">
                <tr>
                  {CSV_PREVIEW_COLUMNS.map((col) => (
                    <th key={col} scope="col" className="px-3 py-2 font-medium">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border tabular-nums">
                {CSV_SAMPLE_ROWS.map((row) => (
                  <tr key={row.orderId}>
                    <td className="px-3 py-2 font-medium text-ink">
                      {row.orderId}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.campaign}
                    </td>
                    <td className="px-3 py-2">{row.status}</td>
                    <td className="px-3 py-2 font-semibold text-ink">
                      {row.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {data.dataSourceMode === "connectors" ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              Optional apps you plan to connect later (no OAuth or credentials
              requested here):
            </p>
            <Badge variant="neutral">All optional</Badge>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {OPTIONAL_CONNECTORS.map((connector) => {
              const isSelected = data.selectedConnectors.includes(connector.id);
              return (
                <button
                  key={connector.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleConnectorToggle(connector.id)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-emerald bg-mint-soft/50"
                      : "border-border bg-card hover:border-emerald/50",
                  )}
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {connector.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {connector.category} · {connector.note}
                    </p>
                  </div>
                  <CheckCircle2
                    className={cn(
                      "size-4 shrink-0",
                      isSelected ? "text-emerald" : "text-border",
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {data.dataSourceMode === "skip" ? (
        <div className="rounded-xl border border-border bg-secondary/50 p-4 text-sm text-muted-foreground">
          No problem at all. You can explore OutcomeOS with sample merchant data
          and upload a CSV or connect platforms whenever you are ready.
        </div>
      ) : null}
    </div>
  );
}
