import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BASE_30D_SNAPSHOT } from "@/mocks/dashboard-overview-data.mock";

export function OrderImpact() {
  const [placed, dispatched, delivered] = BASE_30D_SNAPSHOT.funnel;
  const cancelled = placed.count - dispatched.count;
  const returned = dispatched.count - delivered.count;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cancelled &amp; returned orders</CardTitle>
        <CardDescription>
          All channels · Last 30 days · Overview figures
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div
          className="flex h-4 overflow-hidden rounded-full"
          role="img"
          aria-label={`${delivered.count} collected, ${returned} returned, ${cancelled} cancelled`}
        >
          <div
            className="bg-emerald"
            style={{ width: `${(delivered.count / placed.count) * 100}%` }}
          />
          <div
            className="bg-pine"
            style={{ width: `${(returned / placed.count) * 100}%` }}
          />
          <div
            className="bg-sage-border"
            style={{ width: `${(cancelled / placed.count) * 100}%` }}
          />
        </div>
        <div className="grid gap-3 text-sm sm:grid-cols-3">
          {[
            ["Collected", delivered.count],
            ["Returned", returned],
            ["Cancelled", cancelled],
          ].map(([label, count]) => (
            <div key={label}>
              <p className="text-muted-foreground">{label}</p>
              <p className="mt-1 text-xl font-semibold tabular-nums">{count}</p>
            </div>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          ৳4,83,000 of placed order value is excluded from collected revenue.
          Excluded value is not itself a realized loss; return costs are shown
          separately in the allocation above.
        </p>
      </CardContent>
    </Card>
  );
}
