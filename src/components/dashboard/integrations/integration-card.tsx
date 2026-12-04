import { Boxes } from "lucide-react";
import { ChannelIcon } from "@/components/dashboard/inbox/channel-icon";
import { ToolBrandIcon } from "@/components/shared/common/tool-brand-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { IntegrationCardProps } from "@/types/integration.type";

export function IntegrationCard({
  integration,
  onSelect,
}: IntegrationCardProps) {
  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-background">
          {integration.channel ? (
            <ChannelIcon channel={integration.channel} className="size-6" />
          ) : integration.brand ? (
            <ToolBrandIcon brand={integration.brand} className="size-6" />
          ) : (
            <Boxes
              className="size-5 text-muted-foreground"
              aria-hidden="true"
            />
          )}
        </div>
        <Badge
          variant={integration.status === "connected" ? "verified" : "neutral"}
        >
          {integration.status === "connected"
            ? "Connected"
            : integration.status === "available"
              ? "Available to explore"
              : "Planned"}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <h3 className="font-semibold text-ink">{integration.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {integration.description}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          <span className="font-medium text-ink">Data: </span>
          {integration.data}
        </p>
      </div>
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => onSelect(integration)}
      >
        {integration.status === "connected"
          ? "Manage"
          : integration.status === "available"
            ? "Connect"
            : "Learn more"}
      </Button>
    </article>
  );
}
