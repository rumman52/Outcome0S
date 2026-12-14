import { z } from "zod";

const count = z.int().nonnegative();
const currency = z.literal("BDT");

export const dashboardSchema = z.object({
  tenant: z.string().min(1),
  campaigns: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      spend_minor: count,
      currency,
    }),
  ),
  profit: z.object({
    contribution_profit_minor: z.int(),
    performance_fee_minor: z.int(),
    currency,
  }),
  funnel: z.object({
    conversations: count,
    leads: count,
    orders: count,
    outcomes: count,
    disputes: count,
  }),
});

export const conversationsSchema = z.array(
  z.object({
    id: z.uuid(),
    provider: z.string(),
    messages: z.array(z.object({ text: z.string(), direction: z.string() })),
  }),
);

export const evidenceSchema = z.object({
  ai_runs: z.array(z.object({ id: z.string(), answer: z.string() })),
  orders: z.array(
    z.object({
      id: z.uuid(),
      status: z.string(),
      currency,
      items: z.array(
        z.object({
          sku: z.string(),
          quantity: count,
          unit_price_minor: count,
          currency,
        }),
      ),
    }),
  ),
  outcomes: z.array(
    z.object({
      id: z.uuid(),
      order_id: z.uuid(),
      state: z.string(),
      readiness: z.object({ customer_verified: z.boolean() }),
      missing_reasons: z.array(z.string()),
    }),
  ),
  contract_versions: z.array(
    z.object({
      id: z.uuid(),
      result_type: z.string(),
      status: z.string(),
      fee_minor: count,
      currency,
    }),
  ),
  ledger_entries: z.array(
    z.object({
      id: z.uuid(),
      direction: z.enum(["debit", "credit"]),
      amount_minor: z.int(),
      currency,
    }),
  ),
});

export const contractsSchema = z.array(
  z.object({ id: z.uuid(), state: z.string() }),
);
export const rulesSchema = z.array(
  z.object({ id: z.uuid(), name: z.string() }),
);
export const integrationsSchema = z.array(
  z.object({
    id: z.uuid(),
    name: z.string(),
    provider: z.string(),
    status: z.string(),
  }),
);
export const readySchema = z.object({
  status: z.literal("ready"),
  database: z.literal("postgresql"),
  migration: z.string(),
});
export const signInSchema = z.object({ tenant: z.object({ id: z.uuid() }) });
