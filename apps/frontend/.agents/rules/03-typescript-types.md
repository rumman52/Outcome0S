# 03 — TypeScript & Types

## Strict TypeScript Quality

- Preserve `strict: true` in `tsconfig.json`.
- Never use explicit `any`; use `unknown` and narrow with type guards.
- Avoid unsafe type assertions (`as Foo`, `as unknown as Foo`) and unnecessary non-null assertions (`!`).
- Never use `@ts-ignore` to suppress errors.
- Use discriminated unions for UI states (e.g., `loading` | `empty` | `error` | `ready`) and prefer immutable data where practical.
- Remove unused imports and variables.

## Functions

- Always use the `function` keyword for named functions, React components, hooks, and utilities.
- Only use arrow functions for short inline callbacks (e.g., `items.map((item) => item.id)`).

```ts
export function formatBdt(amount: number): string { ... }
export function DashboardHeader({ title }: DashboardHeaderProps) { ... }
```

## `type` over `interface`

- Default to `type` everywhere. Use `interface` only when a shape is genuinely extended (`extends`).

## Centralized `/src/types` (Single Source of Truth)

- Do **not** define component prop interfaces or explicit domain types inside component files.
- Group related types logically in `src/types/<domain>.type.ts` (e.g., `dashboard.type.ts`, `business.type.ts`, `campaign.type.ts`, `order.type.ts`, `outcome.type.ts`, `integration.type.ts`, `button.type.ts`).
- Do not create one massive global `types.ts` file or duplicate existing types.
- Use `import type` for type-only imports:
  `import type { DashboardHeaderProps } from "@/types/dashboard.type";`
- Use TypeScript inference where explicit annotations are unnecessary.

## Type Guards (`is`)

- Colocate `is<Type>` guards in `src/types/<domain>.type.ts` to validate untrusted inputs (form payloads, local storage, imported demo fixtures).

```ts
export function isCampaignSummary(value: unknown): value is CampaignSummary {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.id === "string" && typeof record.spendBdt === "number";
}
```
