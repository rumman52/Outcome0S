import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { COMMERCE_SOLUTIONS_COPY } from "@/constants/solutions.constant";
import { COURIER_RECONCILIATION_MOCK } from "@/mocks/solutions-ledger.mock";

import type { CommerceSectionProps } from "@/types/solutions.type";

export function CommerceSection({
  copy = COMMERCE_SOLUTIONS_COPY,
  orders = COURIER_RECONCILIATION_MOCK,
}: CommerceSectionProps) {
  return (
    <section
      id="ecommerce"
      aria-labelledby="commerce-solutions-heading"
      className="w-full border-y border-border bg-card py-16 lg:py-20"
    >
      <div id="f-commerce" className="container scroll-mt-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex flex-col gap-2.5">
              <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
                {copy.eyebrow}
              </p>
              <h2
                id="commerce-solutions-heading"
                className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              >
                {copy.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {copy.description}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {copy.pairs.map((pair) => (
                <div
                  key={pair.id}
                  className="flex flex-col gap-2 rounded-[0.875rem] border border-border bg-background p-4"
                >
                  <p className="text-xs font-semibold text-muted-foreground">
                    <span className="font-bold uppercase text-destructive">
                      Challenge:{" "}
                    </span>
                    {pair.challenge}
                  </p>
                  <Separator />
                  <p className="text-xs leading-5 font-medium text-foreground">
                    <span className="font-bold uppercase text-emerald">
                      Solution:{" "}
                    </span>
                    {pair.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside
            aria-label={copy.ledgerTitle}
            className="flex min-w-0 flex-col gap-3 rounded-[1.1875rem] border border-pine bg-forest-surface p-4 sm:p-5 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <h3 className="text-sm font-semibold text-mint">
                  {copy.ledgerTitle}
                </h3>
                <p className="text-xs text-sage-border">
                  {copy.ledgerSubtitle}
                </p>
              </div>
              <span className="rounded-md border border-pine bg-forest-elevated px-2 py-1 text-[0.625rem] font-bold tracking-[0.08em] uppercase text-mint">
                {copy.ledgerTag}
              </span>
            </div>

            <Card className="gap-0 border-0 shadow-none">
              <CardHeader className="border-b border-border py-3">
                <CardTitle className="text-sm font-semibold">
                  Courier &amp; COD Settlement Ledger
                </CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto p-0">
                <table className="w-full min-w-[30rem] text-left text-xs">
                  <thead>
                    <tr className="border-b border-border bg-muted/60 text-[0.6875rem] font-bold tracking-[0.06em] uppercase text-muted-foreground">
                      <th className="px-4 py-2.5">Order</th>
                      <th className="px-4 py-2.5">Courier</th>
                      <th className="px-4 py-2.5 text-right">COD</th>
                      <th className="px-4 py-2.5 text-right">Net Margin</th>
                      <th className="px-4 py-2.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {orders.map((order) => (
                      <tr key={order.orderId} className="bg-card">
                        <td className="px-4 py-3">
                          <p className="font-mono font-semibold text-foreground">
                            {order.orderId}
                          </p>
                          <p className="text-[0.6875rem] text-muted-foreground">
                            {order.merchant}
                          </p>
                        </td>
                        <td className="px-4 py-3 font-medium text-foreground">
                          {order.courier}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold tabular-nums text-foreground">
                          {order.amountBdt}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold tabular-nums text-emerald">
                          {order.marginBdt}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Badge variant={order.statusVariant}>
                            {order.statusLabel}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </section>
  );
}
