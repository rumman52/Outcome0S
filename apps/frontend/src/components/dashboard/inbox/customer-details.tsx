import { ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { InboxDetailsProps } from "@/types/inbox.type";

export function CustomerDetails({
  conversation,
  note,
  takeover,
  onNote,
  onAssign,
  onTakeover,
  onBack,
}: InboxDetailsProps) {
  return (
    <aside
      className="h-full overflow-y-auto bg-card"
      aria-label="Customer intelligence"
    >
      <div className="flex items-center gap-2 border-b border-border p-4">
        <Button
          variant="ghost"
          size="icon-sm"
          className="xl:hidden"
          onClick={onBack}
          aria-label="Back to conversation"
        >
          <ArrowLeft />
        </Button>
        <h2 className="text-sm font-semibold">Customer details</h2>
      </div>
      <div className="flex flex-col gap-5 p-4 text-sm">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-full bg-secondary font-semibold">
            {conversation.initials}
          </span>
          <div>
            <h3 className="font-semibold">{conversation.name}</h3>
            <p className="text-xs text-muted-foreground">
              {conversation.channel} customer
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          <span>{conversation.email}</span>
          <span>{conversation.phone}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {conversation.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-secondary px-2 py-1 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="border-t border-border pt-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Assignment</h3>
            <Button size="xs" variant="outline" onClick={onAssign}>
              {conversation.assigned ? "Unassign" : "Assign to me"}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            {conversation.assigned ? "Assigned to you" : "No one assigned"}
          </p>
        </div>
        <div className="border-t border-border pt-4">
          <h3 className="mb-3 font-semibold">Recent order</h3>
          <div className="rounded-lg bg-background p-3">
            <p className="font-medium">{conversation.order}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {conversation.order === "No recent orders"
                ? "No order activity"
                : `${conversation.orderStatus} · ${conversation.payment}`}
            </p>
          </div>
        </div>
        <div>
          <h3 className="mb-2 font-semibold">Product interest</h3>
          <p className="text-xs text-muted-foreground">
            {conversation.interest}
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-semibold">Customer activity</h3>
          <p className="text-xs text-muted-foreground">
            Last conversation activity: {conversation.time}
          </p>
        </div>
        <div className="rounded-xl border border-emerald/20 bg-mint-soft/60 p-3">
          <h3 className="flex items-center gap-1.5 font-semibold">
            <Sparkles className="size-4 text-emerald" /> AI conversation summary
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {conversation.summary}
          </p>
          <p className="mt-3 text-xs font-semibold">Suggested next action</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Review the customer’s question and reply with the relevant details.
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-semibold">Internal notes</h3>
          <Textarea
            aria-label="Internal notes"
            value={note}
            onChange={(event) => onNote(event.target.value)}
            placeholder="Add a private note…"
            className="min-h-20 text-xs"
          />
          <p className="mt-1 text-[0.65rem] text-muted-foreground">
            Notes stay in this session.
          </p>
        </div>
        <div className="border-t border-border pt-4">
          <h3 className="font-semibold">Conversation ownership</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {takeover
              ? "You are handling this conversation."
              : "AI assistance is available for drafts."}
          </p>
          <Button
            className="mt-3 w-full"
            size="sm"
            variant="outline"
            onClick={onTakeover}
          >
            {takeover ? "Return to AI assistance" : "Take over conversation"}
          </Button>
        </div>
      </div>
    </aside>
  );
}
