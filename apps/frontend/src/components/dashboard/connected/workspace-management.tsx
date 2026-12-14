import { LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ManagementProps } from "@/types/workspace.type";

export function WorkspaceManagement({ data }: ManagementProps) {
  if (data.kind === "ready") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>PostgreSQL is ready</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Migration {data.info.migration}. Open a protected view using your
            organization’s access gateway.
          </p>
          <div className="flex flex-wrap gap-2">
            <LinkButton href="/dashboard/rules">Contracts and rules</LinkButton>
            <LinkButton variant="outline" href="/dashboard/integrations">
              Integration endpoints
            </LinkButton>
          </div>
        </CardContent>
      </Card>
    );
  }
  const sections =
    data.kind === "rules"
      ? [
          {
            title: "Contracts",
            rows: data.contracts.map((contract) => ({
              id: contract.id,
              name: contract.id,
              status: contract.state,
            })),
          },
          {
            title: "Outcome rules",
            rows: data.rules.map((rule) => ({ ...rule, status: rule.id })),
          },
        ]
      : [
          {
            title: "Integration endpoints",
            rows: data.items.map((item) => ({
              ...item,
              status: `${item.provider} · ${item.status}`,
            })),
          },
        ];
  return (
    <>
      {sections.map((section) => (
        <Card key={section.title}>
          <CardHeader>
            <CardTitle>{section.title}</CardTitle>
          </CardHeader>
          <CardContent>
            {section.rows.length === 0 ? <p>No records found.</p> : null}
            <ul className="divide-y divide-border">
              {section.rows.map((row) => (
                <li
                  key={row.id}
                  className="flex flex-wrap justify-between gap-2 py-3 wrap-anywhere"
                >
                  <strong>{row.name}</strong>
                  <span>{row.status}</span>
                </li>
              ))}
            </ul>
            {data.kind === "rules" && section.rows.length === 50 ? (
              <p>Showing the first 50 records.</p>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </>
  );
}
