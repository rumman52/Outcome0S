import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AGENCIES_SECTION_COPY } from "@/constants/solutions.constant";
import { AGENCY_PORTFOLIO_MOCK } from "@/mocks/solutions-ledger.mock";

import type { AgenciesSectionProps } from "@/types/solutions.type";

export function AgenciesSection({
  copy = AGENCIES_SECTION_COPY,
  clients = AGENCY_PORTFOLIO_MOCK,
}: AgenciesSectionProps) {
  return (
    <section
      id="agencies"
      aria-labelledby="agencies-heading"
      className="w-full bg-secondary py-16 lg:py-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <Card className="gap-0 bg-card shadow-none">
              <CardHeader className="border-b border-border pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-lg">
                      {copy.portfolioTitle}
                    </CardTitle>
                    <CardDescription>{copy.portfolioSubtitle}</CardDescription>
                  </div>
                  <Badge variant="sandbox">Shared Client View</Badge>
                </div>
              </CardHeader>
              <CardContent className="overflow-x-auto p-0">
                <table className="w-full min-w-[30rem] text-left text-xs">
                  <thead>
                    <tr className="border-b border-border bg-muted/50 text-[0.6875rem] font-bold tracking-[0.06em] uppercase text-muted-foreground">
                      <th className="px-5 py-3">Client</th>
                      <th className="px-4 py-3 text-right">Ad Spend</th>
                      <th className="px-4 py-3 text-right">Reported</th>
                      <th className="px-4 py-3 text-right">Verified</th>
                      <th className="px-5 py-3 text-right">Fee Eligibility</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {clients.map((client) => (
                      <tr key={client.clientName}>
                        <td className="px-5 py-3.5">
                          <p className="font-semibold text-foreground">
                            {client.clientName}
                          </p>
                          <p className="text-[0.6875rem] text-muted-foreground">
                            {client.channel}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-right font-medium tabular-nums text-foreground">
                          {client.spendBdt}
                        </td>
                        <td className="px-4 py-3.5 text-right tabular-nums text-muted-foreground">
                          {client.reportedRoas}
                        </td>
                        <td className="px-4 py-3.5 text-right font-semibold tabular-nums text-emerald">
                          {client.verifiedRoas}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Badge variant={client.statusVariant}>
                            {client.feeStatus}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>

          <div className="order-1 flex flex-col gap-5 lg:order-2 lg:col-span-5">
            <div className="flex flex-col gap-2.5">
              <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
                {copy.eyebrow}
              </p>
              <h2
                id="agencies-heading"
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
        </div>
      </div>
    </section>
  );
}
