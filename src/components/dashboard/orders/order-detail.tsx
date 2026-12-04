import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { OrderDetailProps } from "@/types/orders.type";

export function OrderDetail({ order, onClose }: OrderDetailProps) {
  return (
    <Sheet
      open={order !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <SheetContent className="overflow-y-auto data-[side=right]:w-full data-[side=right]:sm:max-w-4xl">
        {order && (
          <>
            <SheetHeader className="border-b border-border p-6 pr-14">
              <p className="text-xs text-muted-foreground">
                Order details · Fictional demo data
              </p>
              <SheetTitle className="text-xl">{order.outcome.order}</SheetTitle>
              <SheetDescription>
                Placed {order.date} via {order.channel}
              </SheetDescription>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge variant="neutral">{order.fulfillment}</Badge>
                <Badge
                  variant={order.payment === "Settled" ? "verified" : "pending"}
                >
                  {order.payment}
                </Badge>
                <Badge
                  variant={
                    order.outcome.status === "disputed"
                      ? "pending"
                      : order.outcome.status
                  }
                >
                  {order.outcome.status}
                </Badge>
              </div>
            </SheetHeader>
            <div className="grid gap-6 p-6 lg:grid-cols-[1.3fr_1fr]">
              <div className="space-y-6">
                <section className="rounded-xl border border-border p-4">
                  <h3 className="font-semibold">Ordered products</h3>
                  <div className="mt-4 flex justify-between gap-4 text-sm">
                    <div>
                      <p className="font-medium">{order.product}</p>
                      <p className="mt-1 text-muted-foreground">
                        Quantity {order.quantity}
                      </p>
                    </div>
                    <span>
                      ৳{order.outcome.reported.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                    <p className="flex justify-between">
                      <span>Subtotal</span>
                      <span>
                        ৳{order.outcome.reported.toLocaleString("en-IN")}
                      </span>
                    </p>
                    <p className="flex justify-between text-muted-foreground">
                      <span>Discount / delivery</span>
                      <span>৳0 / included</span>
                    </p>
                    <p className="flex justify-between font-semibold">
                      <span>Order total</span>
                      <span>
                        ৳{order.outcome.reported.toLocaleString("en-IN")}
                      </span>
                    </p>
                  </div>
                </section>
                <section>
                  <h3 className="font-semibold">Fulfillment timeline</h3>
                  <ol className="mt-4 space-y-4">
                    {order.outcome.evidence.map((item) => (
                      <li
                        key={item.title}
                        className="border-l-2 border-border pl-4"
                      >
                        <div className="flex justify-between gap-3 text-sm">
                          <span className="font-medium">{item.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {item.date} · {item.state}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </section>
                <section>
                  <h3 className="font-semibold">Return or refund history</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {order.outcome.evidence[3].detail}
                  </p>
                </section>
                <section>
                  <h3 className="font-semibold">Activity history</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {order.outcome.audit}
                  </p>
                </section>
              </div>
              <div className="space-y-6">
                <section className="rounded-xl bg-forest p-4 text-light">
                  <h3 className="font-semibold text-mint">
                    Outcome verification
                  </h3>
                  <p className="mt-2 text-sm leading-6">
                    {order.outcome.explanation}
                  </p>
                  <p className="mt-3 text-sm">
                    Verified value:{" "}
                    {order.outcome.verified === null
                      ? "Pending"
                      : `৳${order.outcome.verified.toLocaleString("en-IN")}`}
                  </p>
                  <p className="mt-2 text-xs text-light/70">
                    {order.outcome.issue}
                  </p>
                </section>
                <section>
                  <h3 className="font-semibold">Customer & delivery</h3>
                  <p className="mt-2 text-sm">{order.customer}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {order.address}
                  </p>
                </section>
                <section>
                  <h3 className="font-semibold">Payment & COD settlement</h3>
                  <p className="mt-2 text-sm">
                    Cash on delivery · {order.payment}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {order.outcome.evidence[2].detail}
                  </p>
                </section>
                <section>
                  <h3 className="font-semibold">Courier & tracking</h3>
                  <p className="mt-2 text-sm">
                    {order.courier} · {order.tracking}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {order.outcome.evidence[1].detail}
                  </p>
                </section>
                <section>
                  <h3 className="font-semibold">Attribution</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {order.outcome.attribution}
                  </p>
                </section>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
