import { ArrowUpRight, Sparkles } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { money, profitTotals } from "@/lib/profit-analytics.util";
import type { AnalyticsDataProps } from "@/types/profit-analytics.type";

export function FinancialInsight({ entries }: AnalyticsDataProps) {
  const returns = profitTotals(entries).returns;
  return (
    <Card className="border-emerald/20 bg-mint-soft">
      <CardHeader>
        <div className="flex items-center gap-2 text-emerald">
          <Sparkles className="size-4" />
          <span className="text-xs font-semibold">
            AI financial insight · Demo
          </span>
        </div>
        <CardTitle className="mt-2">Investigate the cost of returns</CardTitle>
        <CardDescription>
          Illustrative analysis for the selected scope
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-start gap-4 text-sm leading-relaxed">
        <p>
          Return-related costs account for <strong>{money(returns)}</strong> in
          this illustrative allocation, reducing contribution by the same
          amount.
        </p>
        <p className="text-muted-foreground">
          Evidence: allocated return costs in the financial report. Compare
          courier charges and delivery success by area before testing a
          confirmation step for high-return orders.
        </p>
        <LinkButton href="/dashboard/copilot" variant="outline" size="sm">
          Investigate in AI Copilot <ArrowUpRight />
        </LinkButton>
      </CardContent>
    </Card>
  );
}
