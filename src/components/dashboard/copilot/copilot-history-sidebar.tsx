"use client";

import { MessageSquarePlus, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COPILOT_THREAD_STATUS_META } from "@/constants/copilot.constant";
import { cn } from "@/lib/utils";
import type { CopilotHistorySidebarProps } from "@/types/copilot.type";

const TIMEFRAME_GROUPS: readonly ("Today" | "Earlier this week")[] = [
  "Today",
  "Earlier this week",
];

export function CopilotHistorySidebar({
  threads,
  activeThreadId,
  searchQuery,
  onSearchChange,
  onSelectThread,
  onNewBriefing,
}: CopilotHistorySidebarProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredThreads = normalizedQuery
    ? threads.filter((thread) =>
        thread.title.toLowerCase().includes(normalizedQuery),
      )
    : threads;

  return (
    <aside
      aria-label="Conversation history"
      className="flex min-h-0 flex-1 flex-col gap-3 rounded-2xl border border-border bg-card p-3.5"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-heading text-sm font-semibold text-ink">
          Briefing History
        </h2>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onNewBriefing}
          className="h-8 gap-1.5 px-2.5 text-xs"
        >
          <MessageSquarePlus className="size-3.5" aria-hidden="true" />
          New
        </Button>
      </div>

      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Filter briefings..."
          aria-label="Filter briefing history"
          className="h-8 pl-8 text-xs"
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-0.5">
        {filteredThreads.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border px-3 py-6 text-center text-xs text-muted-foreground">
            No briefings match &ldquo;{searchQuery}&rdquo;.
          </p>
        ) : (
          TIMEFRAME_GROUPS.map((group) => {
            const groupThreads = filteredThreads.filter(
              (thread) => thread.timeframeGroup === group,
            );
            if (groupThreads.length === 0) return null;

            return (
              <div key={group} className="flex flex-col gap-1.5">
                <p className="px-1 text-[0.6875rem] font-semibold tracking-wider text-muted-foreground uppercase">
                  {group}
                </p>
                <ul className="flex flex-col gap-1">
                  {groupThreads.map((thread) => {
                    const isActive = thread.id === activeThreadId;
                    const statusMeta =
                      COPILOT_THREAD_STATUS_META[thread.status];

                    return (
                      <li key={thread.id}>
                        <button
                          type="button"
                          onClick={() => onSelectThread(thread.id)}
                          aria-current={isActive ? "true" : undefined}
                          className={cn(
                            "flex w-full flex-col gap-1.5 rounded-xl border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                            isActive
                              ? "border-emerald/40 bg-mint-soft/50 text-ink"
                              : "border-transparent bg-transparent text-ink hover:border-border hover:bg-muted/60",
                          )}
                        >
                          <span className="line-clamp-2 text-xs leading-snug font-medium">
                            {thread.title}
                          </span>
                          <span className="flex items-center justify-between gap-2">
                            <Badge
                              variant={statusMeta.variant}
                              className="px-1.5 py-0 text-[0.625rem]"
                            >
                              {statusMeta.label}
                            </Badge>
                            <span className="text-[0.6875rem] text-muted-foreground">
                              {thread.updatedAt}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
