import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { money, profitTotals } from "@/lib/profit-analytics.util";
import type { AnalyticsTableProps } from "@/types/profit-analytics.type";

export function ProfitTable({ entries, dimension }: AnalyticsTableProps) {
  const rows = [...new Set(entries.map((entry) => entry[dimension]))].map(
    (name) => ({
      name,
      ...profitTotals(entries.filter((entry) => entry[dimension] === name)),
    }),
  );
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {dimension === "product"
            ? "Product profitability"
            : "Campaign profitability"}
        </CardTitle>
        <CardDescription>
          Illustrative allocation · Scroll to view all columns
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  {dimension === "product" ? "Product" : "Campaign"}
                </TableHead>
                <TableHead>Verified sales</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Goods / unit</TableHead>
                <TableHead>Advertising</TableHead>
                <TableHead>Delivery & returns</TableHead>
                <TableHead>Contribution</TableHead>
                <TableHead>Margin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.name}>
                  <TableCell className="min-w-40 font-medium">
                    {row.name}
                  </TableCell>
                  <TableCell>{row.sales}</TableCell>
                  <TableCell>{money(row.revenue)}</TableCell>
                  <TableCell>
                    {money(row.sales ? row.goods / row.sales : 0)}
                  </TableCell>
                  <TableCell>{money(row.ads)}</TableCell>
                  <TableCell>{money(row.delivery + row.returns)}</TableCell>
                  <TableCell
                    className={
                      row.profit < 0 ? "text-destructive" : "text-emerald"
                    }
                  >
                    {money(row.profit)}
                  </TableCell>
                  <TableCell>
                    {row.revenue
                      ? ((row.profit / row.revenue) * 100).toFixed(1)
                      : "0.0"}
                    %
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {rows.length === 0 ? (
            <p className="py-6 text-sm text-muted-foreground">
              No records match these filters.
            </p>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
