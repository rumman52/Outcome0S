import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { OutcomeTableProps } from "@/types/outcomes.type";

export function OutcomeTable({ outcomes, onInspect }: OutcomeTableProps) {
  return (
    <div>
      <div className="divide-y divide-border xl:hidden">
        {outcomes.map((outcome) => (
          <div key={outcome.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">{outcome.id}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {outcome.order} · {outcome.source}
                </p>
              </div>
              <Badge
                variant={
                  outcome.status === "disputed" ? "pending" : outcome.status
                }
                className="capitalize"
              >
                {outcome.status}
              </Badge>
            </div>
            <div className="flex items-end justify-between gap-3 text-xs">
              <div>
                <p className="text-muted-foreground">Reported / verified</p>
                <p className="mt-1 font-semibold tabular-nums">
                  ৳{outcome.reported.toLocaleString("en-IN")} /{" "}
                  {outcome.verified === null
                    ? "—"
                    : `৳${outcome.verified.toLocaleString("en-IN")}`}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onInspect(outcome)}
                aria-label={`Inspect ${outcome.id}`}
              >
                Inspect
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="hidden px-4 pt-1 xl:block">
        <Table className="w-full min-w-[68rem] text-left text-xs">
          <TableHeader className="border-y border-border bg-secondary/50 text-muted-foreground">
            <TableRow>
              {[
                "Outcome ID",
                "Order / reference",
                "Outcome type",
                "Source",
                "Reported",
                "Verified",
                "Evidence",
                "Status",
                "Updated",
                "",
              ].map((label) => (
                <TableHead key={label} className="px-4 py-3 font-medium">
                  {label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border">
            {outcomes.map((outcome) => {
              const complete = outcome.evidence.filter((item) =>
                ["Matched", "Clear", "Returned", "Not collected"].includes(
                  item.state,
                ),
              ).length;
              return (
                <TableRow
                  key={outcome.id}
                  className="last:border-b-0 hover:bg-secondary/40"
                >
                  <TableCell className="px-4 py-3 font-semibold text-ink">
                    {outcome.id}
                  </TableCell>
                  <TableCell className="px-4 py-3">{outcome.order}</TableCell>
                  <TableCell className="px-4 py-3">{outcome.type}</TableCell>
                  <TableCell className="px-4 py-3">{outcome.source}</TableCell>
                  <TableCell className="px-4 py-3 tabular-nums">
                    ৳{outcome.reported.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell className="px-4 py-3 font-semibold tabular-nums">
                    {outcome.verified === null
                      ? "—"
                      : `৳${outcome.verified.toLocaleString("en-IN")}`}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <span className="font-medium">
                      {complete} / {outcome.evidence.length}
                    </span>
                    <span className="block text-muted-foreground">
                      {complete === outcome.evidence.length
                        ? "Reviewed"
                        : "Needs review"}
                    </span>
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <Badge
                      variant={
                        outcome.status === "disputed"
                          ? "pending"
                          : outcome.status
                      }
                      className="capitalize"
                    >
                      {outcome.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 whitespace-nowrap">
                    {outcome.updated}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onInspect(outcome)}
                      aria-label={`Inspect ${outcome.id}`}
                    >
                      Inspect
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      {outcomes.length === 0 && (
        <p className="p-10 text-center text-sm text-muted-foreground">
          No outcomes match these filters. Try a different search or filter.
        </p>
      )}
    </div>
  );
}
