import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ContractListProps } from "@/types/rules.type";

export function ContractList({ contracts, onSelect }: ContractListProps) {
  if (!contracts.length)
    return (
      <p className="p-8 text-center text-sm text-muted-foreground">
        No contracts match your filters.
      </p>
    );
  return (
    <div className="divide-y">
      {contracts.map((contract) => (
        <div
          key={contract.id}
          className="grid gap-3 p-4 sm:grid-cols-[minmax(0,2fr)_1fr_1fr_auto] sm:items-center"
        >
          <div>
            <Button
              variant="link"
              className="h-auto p-0 text-left text-sm font-semibold xl:text-xs"
              onClick={() => onSelect(contract)}
            >
              {contract.name}
              <ArrowUpRight />
            </Button>
            <p className="mt-1 text-xs text-muted-foreground">
              {contract.version} · {contract.owner}
            </p>
          </div>
          <div className="text-sm xl:text-xs">
            <span className="block text-xs text-muted-foreground">Outcome</span>
            {contract.outcome}
          </div>
          <div className="text-sm xl:text-xs">
            <span className="block text-xs text-muted-foreground">
              Effective
            </span>
            {contract.effective}
          </div>
          <Badge
            variant={
              contract.status === "Active"
                ? "verified"
                : contract.status === "Pending approval"
                  ? "pending"
                  : "secondary"
            }
          >
            {contract.status}
          </Badge>
        </div>
      ))}
    </div>
  );
}
