import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { OrdersTableProps } from "@/types/orders.type";

export function OrdersMobileList({
  orders,
  compact,
  onSelect,
}: OrdersTableProps) {
  return (
    <div className="divide-y divide-border xl:hidden">
      {orders.map((order) => (
        <div
          key={order.outcome.id}
          className={
            compact ? "flex flex-col gap-3 p-4" : "flex flex-col gap-4 p-5"
          }
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{order.outcome.order}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {order.customer} · {order.date}
              </p>
            </div>
            <Badge
              variant={
                order.outcome.status === "disputed"
                  ? "pending"
                  : order.outcome.status
              }
              className="capitalize"
            >
              {order.outcome.status}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            {order.product} · Qty {order.quantity} · {order.channel}
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={
                order.fulfillment === "Delivered"
                  ? "verified"
                  : order.fulfillment === "Returned"
                    ? "rejected"
                    : "neutral"
              }
            >
              {order.fulfillment}
            </Badge>
            <Badge
              variant={
                order.payment === "Settled"
                  ? "verified"
                  : order.payment === "Not collected"
                    ? "rejected"
                    : "pending"
              }
            >
              {order.payment}
            </Badge>
          </div>
          <div className="flex items-end justify-between gap-3 text-xs">
            <div>
              <p className="text-muted-foreground">COD · {order.courier}</p>
              <p className="mt-1 font-semibold tabular-nums">
                ৳{order.outcome.reported.toLocaleString("en-IN")}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSelect(order)}
              aria-label={`View ${order.outcome.order}`}
            >
              View details
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
