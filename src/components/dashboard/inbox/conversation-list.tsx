import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChannelIcon } from "@/components/dashboard/inbox/channel-icon";
import { cn } from "@/lib/utils";
import type { InboxListProps } from "@/types/inbox.type";

export function ConversationList({
  conversations,
  selectedId,
  query,
  filter,
  channel,
  onChannel,
  onQuery,
  onFilter,
  onSelect,
}: InboxListProps) {
  return (
    <aside
      className="flex h-full min-h-0 flex-col bg-card"
      aria-label="Conversations"
    >
      <div className="flex flex-col gap-4 border-b border-border p-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Inbox</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Your customer conversations, together.
          </p>
        </div>
        <div className="relative">
          <Search
            className="absolute top-3 left-3 size-4 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            aria-label="Search conversations"
            placeholder="Search conversations"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            className="h-10 pl-9"
          />
        </div>
        <div
          className="grid grid-cols-2 gap-1 min-[360px]:grid-cols-4"
          role="group"
          aria-label="Conversation status"
        >
          {["All", "Unread", "Assigned", "Resolved"].map((item) => (
            <Button
              key={item}
              size="sm"
              className="min-w-0 px-1"
              variant={filter === item ? "secondary" : "ghost"}
              aria-pressed={filter === item}
              onClick={() => onFilter(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <div
          className="flex flex-wrap gap-1"
          role="group"
          aria-label="Channel filter"
        >
          {[
            "All channels",
            "Messenger",
            "WhatsApp",
            "Instagram",
            "Website",
          ].map((item) => (
            <Button
              key={item}
              size="xs"
              variant={channel === item ? "secondary" : "ghost"}
              aria-pressed={channel === item}
              onClick={() => onChannel(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="p-6 text-sm text-muted-foreground">
            No conversations found. Try another search or filter.
          </div>
        ) : (
          conversations.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={selectedId === item.id ? "true" : undefined}
              className={cn(
                "flex w-full gap-3 border-b border-border/60 px-4 py-4 text-left transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-ring",
                selectedId === item.id && "bg-mint-soft/70",
              )}
            >
              <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                {item.initials}
                <ChannelIcon
                  channel={item.channel}
                  className="absolute -right-1 -bottom-1 size-4 rounded-full bg-card"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold">
                    {item.name}
                  </span>
                  <span className="shrink-0 text-[0.65rem] text-muted-foreground">
                    {item.time}
                  </span>
                </span>
                <span className="mt-1 block truncate text-xs text-muted-foreground">
                  {item.preview}
                </span>
                <span className="mt-2 flex items-center justify-between text-[0.65rem] text-muted-foreground">
                  <span>
                    {item.assigned ? "Assigned to you" : "Unassigned"}
                  </span>
                  {item.unread > 0 && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
                      {item.unread}
                    </span>
                  )}
                </span>
              </span>
            </button>
          ))
        )}
      </div>
    </aside>
  );
}
