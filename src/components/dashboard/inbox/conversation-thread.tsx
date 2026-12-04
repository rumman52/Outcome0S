import {
  ArrowLeft,
  CheckCheck,
  CircleCheck,
  Paperclip,
  Send,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChannelIcon } from "@/components/dashboard/inbox/channel-icon";
import { cn } from "@/lib/utils";
import type { InboxThreadProps } from "@/types/inbox.type";

export function ConversationThread({
  conversation,
  draft,
  aiDraft,
  onDraft,
  onSend,
  onResolve,
  onList,
  onDetails,
}: InboxThreadProps) {
  return (
    <section
      className="flex h-full min-h-0 flex-col bg-background"
      aria-label="Active conversation"
    >
      <header className="flex items-center gap-1 border-b border-border bg-card px-2 py-3 sm:gap-3 sm:px-4">
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden"
          onClick={onList}
          aria-label="Back to conversations"
        >
          <ArrowLeft />
        </Button>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
          {conversation.initials}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">
            {conversation.name}
          </h2>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <ChannelIcon channel={conversation.channel} className="size-3.5" />
            {conversation.channel} <span>·</span>{" "}
            {conversation.resolved ? "Resolved" : "Open"}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={onResolve}>
          <CircleCheck />
          {conversation.resolved ? "Reopen" : "Resolve"}
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          className="xl:hidden"
          onClick={onDetails}
          aria-label="Customer details"
        >
          <UsersRound />
        </Button>
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-5 sm:px-7">
        <div className="flex items-center gap-3 text-[0.6875rem] text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          Conversation history
          <span className="h-px flex-1 bg-border" />
        </div>
        {conversation.messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex flex-col items-start gap-1",
              message.author !== "customer" && "items-end",
            )}
          >
            <div
              className={cn(
                "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%]",
                message.author === "customer"
                  ? "rounded-tl-sm border border-border bg-card"
                  : "rounded-tr-sm bg-primary text-primary-foreground",
              )}
            >
              {message.product && (
                <div className="mb-2 rounded-lg border border-border bg-background p-3 text-xs font-semibold text-foreground">
                  {message.product}
                </div>
              )}
              {message.text}
            </div>
            <span className="flex items-center gap-1 text-[0.65rem] text-muted-foreground">
              {message.author === "customer"
                ? conversation.name
                : message.author === "ai"
                  ? "AI reply"
                  : "You"}{" "}
              · {message.time}
              {message.author !== "customer" && (
                <CheckCheck className="size-3" />
              )}
            </span>
          </div>
        ))}
        <p className="mt-auto flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-emerald" />{" "}
          {conversation.name} is viewing this conversation
        </p>
      </div>
      <div className="border-t border-border bg-card p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald">
            <Sparkles className="size-3.5" /> Suggested reply
          </span>
          <Button
            size="xs"
            variant="outline"
            onClick={() =>
              onDraft(
                `Hi ${conversation.name.split(" ")[0]}! Thanks for reaching out. Let me check that for you and get back to you shortly.`,
                true,
              )
            }
          >
            Use suggestion
          </Button>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSend();
          }}
          className="rounded-xl border border-border"
        >
          <div className="flex items-center gap-2 px-3 pt-3 text-xs font-medium text-muted-foreground">
            <UserRound className="size-3.5" /> Reply{" "}
            {aiDraft && (
              <span className="rounded-full bg-mint-soft px-2 py-0.5 text-foreground">
                AI draft · review before sending
              </span>
            )}
          </div>
          <Textarea
            aria-label="Write a reply"
            placeholder="Write a message…"
            value={draft}
            onChange={(event) => onDraft(event.target.value, aiDraft)}
            className="min-h-16 border-0 shadow-none focus-visible:border-0"
          />
          <div className="flex flex-wrap items-center gap-1 border-t border-border px-2 py-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled
              title="Attachments are unavailable"
            >
              <Paperclip /> Attach
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                onDraft(
                  "Thanks for contacting us! We’ll get back to you shortly.",
                  false,
                )
              }
            >
              Saved reply
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                onDraft(
                  `Hi ${conversation.name.split(" ")[0]}! Thanks for reaching out. Let me check that for you and get back to you shortly.`,
                  true,
                )
              }
            >
              <Sparkles /> <span className="hidden sm:inline">Assist</span>
            </Button>
            <Button
              type="submit"
              size="sm"
              className="ml-auto"
              disabled={!draft.trim() || conversation.resolved}
            >
              Send <Send />
            </Button>
          </div>
        </form>
        <p className="mt-2 text-[0.65rem] text-muted-foreground">
          Messages are stored in this session only.
        </p>
      </div>
    </section>
  );
}
