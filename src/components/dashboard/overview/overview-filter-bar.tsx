"use client";

import { Calendar, Filter, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  OVERVIEW_DATE_OPTIONS,
  OVERVIEW_SOURCE_OPTIONS,
} from "@/mocks/dashboard-overview.mock";
import type {
  OverviewDateRange,
  OverviewSourceFilter,
} from "@/types/dashboard-overview.type";

type OverviewFilterBarProps = {
  dateRange: OverviewDateRange;
  source: OverviewSourceFilter;
  onDateRangeChange: (value: OverviewDateRange) => void;
  onSourceChange: (value: OverviewSourceFilter) => void;
};

export function OverviewFilterBar({
  dateRange,
  source,
  onDateRangeChange,
  onSourceChange,
}: OverviewFilterBarProps) {
  const activeSourceLabel =
    OVERVIEW_SOURCE_OPTIONS.find((opt) => opt.value === source)?.label ??
    "All sources";

  return (
    <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <Calendar className="size-3.5 text-emerald" aria-hidden="true" />
          Period
        </span>
        <div
          className="inline-flex rounded-lg bg-muted p-0.5"
          role="group"
          aria-label="Date range filter"
        >
          {OVERVIEW_DATE_OPTIONS.map((option) => {
            const active = dateRange === option.value;
            return (
              <Button
                key={option.value}
                type="button"
                variant={active ? "default" : "ghost"}
                size="xs"
                onClick={() => onDateRangeChange(option.value)}
                aria-pressed={active}
                className={
                  active
                    ? "h-7 rounded-md px-2.5 text-xs"
                    : "h-7 rounded-md px-2.5 text-xs text-muted-foreground hover:text-ink"
                }
              >
                {option.label}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
        <div className="flex items-center gap-2">
          <Label
            htmlFor="overview-source-filter"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
          >
            <Filter className="size-3.5 text-emerald" aria-hidden="true" />
            Source
          </Label>
          <Select
            value={source}
            onValueChange={(value) => {
              if (value) {
                onSourceChange(value as OverviewSourceFilter);
              }
            }}
          >
            <SelectTrigger
              id="overview-source-filter"
              size="sm"
              className="h-8 min-w-44 text-xs font-medium"
            >
              <SelectValue>{activeSourceLabel}</SelectValue>
            </SelectTrigger>
            <SelectContent align="end">
              {OVERVIEW_SOURCE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="hidden items-center gap-1.5 text-xs text-muted-foreground md:inline-flex">
          <ShieldCheck className="size-3.5 text-emerald" aria-hidden="true" />
          <span>Courier &amp; COD reconciled</span>
        </div>
      </div>
    </div>
  );
}
