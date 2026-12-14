import { Clock3, FilePlus2, FileText, ShieldCheck } from "lucide-react";
import type { RulesSummaryProps } from "@/types/rules.type";

export function RulesSummary({ contracts, rules }: RulesSummaryProps) {
  const metrics = [
    {
      label: "Active contracts",
      value: contracts.filter((item) => item.status === "Active").length,
      icon: FileText,
      detail: "Currently in effect",
    },
    {
      label: "Draft contracts",
      value: contracts.filter((item) => item.status === "Draft").length,
      icon: FilePlus2,
      detail: "In preparation",
    },
    {
      label: "Active rules",
      value: rules.filter((item) => item.status === "Active").length,
      icon: ShieldCheck,
      detail: "Verification standards",
    },
    {
      label: "Pending approvals",
      value:
        contracts.filter((item) => item.status === "Pending approval").length +
        rules.filter((item) => item.status === "Pending approval").length,
      icon: Clock3,
      detail: "Awaiting review",
    },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ label, value, icon: Icon, detail }) => (
        <div key={label} className="rounded-xl border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{label}</span>
            <Icon className="size-4 text-emerald" />
          </div>
          <p className="mt-3 text-2xl font-semibold">
            {value.toString().padStart(2, "0")}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
        </div>
      ))}
    </div>
  );
}
