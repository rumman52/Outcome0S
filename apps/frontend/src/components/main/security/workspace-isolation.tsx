import { Lock, ShieldAlert, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SECURITY_SECTION_HEADERS } from "@/constants/security.constant";
import {
  ROLE_PERMISSION_MATRIX,
  WORKSPACE_BOUNDARY_NODES,
} from "@/mocks/security.mock";

export function WorkspaceIsolation() {
  const header = SECURITY_SECTION_HEADERS.isolation;

  return (
    <section
      id="isolation"
      aria-labelledby="isolation-heading"
      className="w-full bg-background py-16 lg:py-20"
    >
      <div className="container flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-2.5">
            <p className="text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase text-emerald">
              {header.eyebrow}
            </p>
            <h2
              id="isolation-heading"
              className="font-heading text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              {header.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              {header.description}
            </p>
          </div>
          <Badge variant="neutral">Planned Production Architecture</Badge>
        </div>

        <figure
          aria-label="Planned workspace tenant isolation diagram"
          className="rounded-[1.125rem] border border-border bg-card p-5 sm:p-6"
        >
          <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <span className="text-sm font-semibold text-foreground">
              Workspace Isolation Boundary Diagram
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              Zero cross-tenant joins · Scoped tokens per workspace
            </span>
          </figcaption>

          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-11">
            {WORKSPACE_BOUNDARY_NODES.map((node, index) => (
              <div key={node.id} className="contents">
                <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-background p-4 lg:col-span-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {node.workspaceName}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {node.tenantId} · {node.currency}
                      </p>
                    </div>
                    <Badge variant="verified">Isolated</Badge>
                  </div>

                  <div className="flex flex-col gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2 text-foreground">
                      <Users
                        className="size-3.5 text-emerald"
                        aria-hidden="true"
                      />
                      <span>{node.members}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Lock
                        className="size-3.5 text-emerald"
                        aria-hidden="true"
                      />
                      <span>{node.ledgerScope}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-border pt-3">
                    {node.connectors.map((connector) => (
                      <Badge key={connector} variant="outline">
                        {connector}
                      </Badge>
                    ))}
                  </div>
                </div>

                {index === 0 ? (
                  <div className="flex flex-row items-center justify-center gap-2 rounded-xl border border-dashed border-emerald/40 bg-mint-soft/50 px-3 py-3 text-center lg:col-span-1 lg:flex-col">
                    <ShieldAlert
                      className="size-4 shrink-0 text-emerald"
                      aria-hidden="true"
                    />
                    <span className="text-[0.6875rem] font-bold tracking-[0.06em] uppercase text-emerald">
                      Tenant Wall
                    </span>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </figure>

        <Card className="bg-card">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
            <CardTitle>
              <h3 className="text-lg font-semibold text-foreground">
                Planned Role-Based Access Matrix
              </h3>
            </CardTitle>
            <Badge variant="neutral">RBAC · Planned</Badge>
          </CardHeader>
          <CardContent className="overflow-x-auto pt-4">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                  <th className="py-2.5 pr-4">Role</th>
                  <th className="py-2.5 px-4">Outcome Ledger</th>
                  <th className="py-2.5 px-4">Contract Rules</th>
                  <th className="py-2.5 px-4">Spend / AI Actions</th>
                  <th className="py-2.5 pl-4">Data Export</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ROLE_PERMISSION_MATRIX.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 pr-4 font-semibold text-foreground">
                      {row.role}
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {row.viewLedger}
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {row.editRules}
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {row.approveSpend}
                    </td>
                    <td className="py-3 pl-4 text-muted-foreground">
                      {row.exportData}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
