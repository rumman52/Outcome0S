import { OrdersMobileList } from "@/components/dashboard/orders/orders-mobile-list";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { OrdersTableProps } from "@/types/orders.type";

export function OrdersTable({ orders, compact, onSelect }: OrdersTableProps) {
  return (
    <div>
      <OrdersMobileList orders={orders} compact={compact} onSelect={onSelect} />
      <div className="hidden overflow-x-auto px-4 pt-1 xl:block">
        <Table className="min-w-[85rem] text-xs">
          <TableHeader className="border-y border-border bg-secondary/50 text-muted-foreground">
            <TableRow>
              {[
                "Order",
                "Customer",
                "Products",
                "Source",
                "Value",
                "Payment method",
                "Payment",
                "Courier",
                "Fulfillment",
                "Verification",
                "Order date",
                "",
              ].map((label) => (
                <TableHead key={label}>{label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow
                key={order.outcome.id}
                className="last:border-b-0 hover:bg-secondary/40"
              >
                <TableCell className={compact ? "py-2" : "py-4"}>
                  <button
                    type="button"
                    onClick={() => onSelect(order)}
                    className="font-semibold text-ink underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {order.outcome.order}
                  </button>
                </TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>
                  {order.product}
                  <span className="block text-muted-foreground">
                    Qty {order.quantity}
                  </span>
                </TableCell>
                <TableCell>{order.channel}</TableCell>
                <TableCell className="font-medium tabular-nums">
                  ৳{order.outcome.reported.toLocaleString("en-IN")}
                </TableCell>
                <TableCell>Cash on delivery</TableCell>
                <TableCell>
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
                </TableCell>
                <TableCell>{order.courier}</TableCell>
                <TableCell>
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
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      order.outcome.status === "disputed"
                        ? "pending"
                        : order.outcome.status
                    }
                  >
                    {order.outcome.status}
                  </Badge>
                </TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onSelect(order)}
                    aria-label={`View ${order.outcome.order}`}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {orders.length === 0 && (
        <p className="p-8 text-center text-sm text-muted-foreground">
          No orders match these filters. Try changing your search or filters.
        </p>
      )}
    </div>
  );
}
