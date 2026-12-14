import { Badge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMinor } from "@/lib/workspace-metrics";
import type { EvidenceProps } from "@/types/workspace.type";

export function WorkspaceEvidence({
  path,
  evidence,
  conversations,
  submit,
}: EvidenceProps) {
  const { orders, outcomes, ai_runs, contract_versions, ledger_entries } =
    evidence;
  if (path === "/dashboard/rules") {
    return contract_versions.length ? (
      contract_versions.map((contract) => (
        <Card key={contract.id}>
          <CardHeader>
            <CardTitle>{contract.result_type.replaceAll("_", " ")}</CardTitle>
          </CardHeader>
          <CardContent>
            Performance fee {formatMinor(contract.fee_minor)} ·{" "}
            {contract.status}
          </CardContent>
        </Card>
      ))
    ) : (
      <p>No contract versions yet.</p>
    );
  }
  if (path === "/dashboard/inbox" || path === "/dashboard/copilot") {
    if (!conversations.length) return <p>No conversations yet.</p>;
    // The sandbox has one proposal and no per-conversation association for AI runs.
    const proposal =
      conversations.length === 1 && ai_runs.length === 1 ? ai_runs[0] : null;
    return conversations.map((thread) => (
      <Card key={thread.id}>
        <CardHeader>
          <CardTitle>{thread.provider}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-start gap-4">
          {thread.messages.map((message, index) => (
            <p
              key={index}
              dir="auto"
              className="max-w-full rounded-xl bg-secondary p-4 text-base wrap-anywhere"
            >
              {message.text}
            </p>
          ))}
          {proposal ? (
            <div className="self-end rounded-xl bg-forest p-4 text-light">
              <p className="mb-2 text-xs font-semibold text-mint">
                Proposed reply · unsent
              </p>
              <p dir="auto" className="text-base wrap-anywhere">
                {proposal.answer}
              </p>
            </div>
          ) : null}
          {orders.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="verified">Order confirmed</Badge>
              <LinkButton size="sm" href="/dashboard/orders">
                View order
              </LinkButton>
            </div>
          ) : proposal ? (
            <Button onClick={() => submit("approve", thread.id)}>
              Approve sandbox order
            </Button>
          ) : (
            <p>No matching order proposal.</p>
          )}
        </CardContent>
      </Card>
    ));
  }
  if (path === "/dashboard/orders") {
    if (!orders.length)
      return <p>No orders yet. Review the proposal in your inbox.</p>;
    return orders.map((order) => (
      <Card key={order.id}>
        <CardHeader>
          <CardTitle>Order · {order.status}</CardTitle>
          <p className="break-all text-muted-foreground">{order.id}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {order.items.map((item, index) => (
            <p key={index}>
              {item.sku} · {item.quantity} ×{" "}
              {formatMinor(item.unit_price_minor)}
            </p>
          ))}
          <LinkButton href="/dashboard/outcomes">Review evidence</LinkButton>
        </CardContent>
      </Card>
    ));
  }
  if (!outcomes.length)
    return (
      <p>No outcomes yet. Approve a sandbox order in your inbox to begin.</p>
    );
  return (
    <>
      {outcomes.map((outcome) => (
        <Card key={outcome.id}>
          <CardHeader>
            <CardTitle className="capitalize">
              {outcome.state.replaceAll("_", " ")}
            </CardTitle>
            <p className="break-all text-muted-foreground">
              Order {outcome.order_id}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {outcome.missing_reasons.map((reason) => (
                <li key={reason}>
                  <Badge variant="pending">{reason}</Badge>
                </li>
              ))}
            </ul>
            {outcome.readiness.customer_verified ? (
              <Badge variant="verified">Customer verified</Badge>
            ) : orders.some((order) => order.id === outcome.order_id) ? (
              <Button onClick={() => submit("verify", outcome.id)}>
                Verify sandbox lead
              </Button>
            ) : null}
          </CardContent>
        </Card>
      ))}
      <h2 className="font-semibold">Performance ledger</h2>
      {!ledger_entries.length ? (
        <p>
          No fees recorded. Delivery and COD settlement require signed evidence.
        </p>
      ) : null}
      {ledger_entries.map((entry) => (
        <p key={entry.id}>
          {entry.direction} · {formatMinor(entry.amount_minor)}
        </p>
      ))}
    </>
  );
}
