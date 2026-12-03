import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { ShowcaseChannelsViewProps } from "@/types/home.type";

export function ShowcaseChannelsView({ channels }: ShowcaseChannelsViewProps) {
  return (
    <Card size="sm" className="gap-3">
      <CardHeader className="gap-0.5">
        <CardTitle>
          <h2 className="text-base font-semibold">
            Reported ROAS vs. Verified Profit ROAS
          </h2>
        </CardTitle>
        <CardDescription className="text-xs">
          Compare ad platform claims against courier-delivered and paid outcomes
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2.5">
        {channels.map((row) => (
          <div
            key={row.id}
            className="grid grid-cols-1 items-center gap-3 rounded-xl border border-border bg-background/60 px-4 py-3 sm:grid-cols-12"
          >
            <div className="flex flex-col gap-0.5 sm:col-span-4">
              <span className="text-sm font-semibold text-foreground">
                {row.channel}
              </span>
              <span className="text-xs text-muted-foreground">
                Spend: {row.spendBdt}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs sm:col-span-4">
              <div>
                <p className="text-muted-foreground">Platform ROAS</p>
                <p className="font-semibold tabular-nums text-muted-foreground line-through">
                  {row.reportedRoas}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Verified ROAS</p>
                <p className="font-semibold tabular-nums text-emerald">
                  {row.verifiedRoas}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 sm:col-span-4 sm:justify-end">
              <div className="text-left sm:text-right">
                <p className="text-xs text-muted-foreground">Net Profit</p>
                <p className="text-sm font-semibold tabular-nums text-foreground">
                  {row.netProfitBdt}
                </p>
              </div>
              <Badge variant={row.tone}>{row.recommendation}</Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

