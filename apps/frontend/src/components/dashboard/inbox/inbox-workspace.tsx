"use client";

import { useState } from "react";
import { ConversationList } from "@/components/dashboard/inbox/conversation-list";
import { ConversationThread } from "@/components/dashboard/inbox/conversation-thread";
import { CustomerDetails } from "@/components/dashboard/inbox/customer-details";
import { INBOX_CONVERSATIONS } from "@/mocks/inbox.mock";
import { cn } from "@/lib/utils";
import type { InboxConversation, InboxMessage } from "@/types/inbox.type";

export function InboxWorkspace() {
  const [conversations, setConversations] = useState(INBOX_CONVERSATIONS);
  const [selectedId, setSelectedId] = useState<string | null>(
    INBOX_CONVERSATIONS[0].id,
  );
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [channel, setChannel] = useState("All channels");
  const [view, setView] = useState("list");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [aiDrafts, setAiDrafts] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [takeovers, setTakeovers] = useState<Record<string, boolean>>({});
  const active = conversations.find((item) => item.id === selectedId) ?? null;
  const visible = conversations.filter(
    (item) =>
      (item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.preview.toLowerCase().includes(query.toLowerCase())) &&
      (channel === "All channels" || item.channel === channel) &&
      (filter === "All" ||
        (filter === "Unread" && item.unread > 0) ||
        (filter === "Assigned" && item.assigned) ||
        (filter === "Resolved" && item.resolved)),
  );
  function updateConversation(update: Partial<InboxConversation>) {
    setConversations((items) =>
      items.map((item) =>
        item.id === selectedId ? { ...item, ...update } : item,
      ),
    );
  }
  function selectConversation(id: string) {
    setSelectedId(id);
    setConversations((items) =>
      items.map((item) => (item.id === id ? { ...item, unread: 0 } : item)),
    );
    setView("thread");
  }
  function setDraft(value: string, ai: boolean) {
    if (!selectedId) return;
    setDrafts((items) => ({ ...items, [selectedId]: value }));
    setAiDrafts((items) => ({ ...items, [selectedId]: ai }));
  }
  function sendReply() {
    if (!selectedId || !active) return;
    const text = (drafts[selectedId] ?? "").trim();
    if (!text || active.resolved) return;
    const message: InboxMessage = {
      id: String(Date.now()),
      text,
      author: "human",
      time: "Just now",
      local: true,
    };
    updateConversation({
      messages: [...active.messages, message],
      preview: text,
      time: "Just now",
    });
    setDraft("", false);
  }
  return (
    <div className="grid h-[calc(100dvh-8rem)] min-h-[32rem] overflow-hidden rounded-xl border border-border bg-card lg:h-auto lg:min-h-0 lg:flex-1 lg:grid-cols-[19rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)_19rem]">
      <div
        className={cn(
          "min-h-0 border-r border-border",
          view !== "list" && "hidden lg:block",
        )}
      >
        <ConversationList
          conversations={visible}
          selectedId={selectedId}
          query={query}
          filter={filter}
          channel={channel}
          onChannel={(value) => {
            setChannel(value);
            setSelectedId(null);
          }}
          onQuery={(value) => {
            setQuery(value);
            setSelectedId(null);
          }}
          onFilter={(value) => {
            setFilter(value);
            setSelectedId(null);
          }}
          onSelect={selectConversation}
        />
      </div>
      <div
        className={cn(
          "min-h-0",
          view !== "thread" && "hidden lg:block",
          view === "details" && "lg:hidden xl:block",
        )}
      >
        {active && selectedId ? (
          <ConversationThread
            conversation={active}
            draft={drafts[selectedId] ?? ""}
            aiDraft={aiDrafts[selectedId] ?? false}
            onDraft={setDraft}
            onSend={sendReply}
            onResolve={() => updateConversation({ resolved: !active.resolved })}
            onList={() => setView("list")}
            onDetails={() => setView("details")}
          />
        ) : (
          <p className="p-6 text-sm text-muted-foreground">
            Select a conversation to view its messages.
          </p>
        )}
      </div>
      <div
        className={cn(
          "min-h-0 border-l border-border",
          view !== "details" && "hidden xl:block",
        )}
      >
        {active && selectedId && (
          <CustomerDetails
            conversation={active}
            note={notes[selectedId] ?? ""}
            takeover={takeovers[selectedId] ?? false}
            onNote={(value) =>
              setNotes((items) => ({ ...items, [selectedId]: value }))
            }
            onAssign={() => updateConversation({ assigned: !active.assigned })}
            onTakeover={() =>
              setTakeovers((items) => ({
                ...items,
                [selectedId]: !items[selectedId],
              }))
            }
            onBack={() => setView("thread")}
          />
        )}
      </div>
    </div>
  );
}
