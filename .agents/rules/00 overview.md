# 00 — Overview

## Project Identity

- **Project:** OutcomeOS — AI-powered Marketing Intelligence, Business Analytics, Outcome Verification, and Growth Optimization SaaS.
- **Positioning:** *"Stop chasing orders. Start growing real profit."*
- **Target Users:** International e-commerce brands, SMBs, performance marketing agencies, service/lead-gen teams, and COD/social-commerce merchants (including Bangladesh/BDT demos).

## Current Phase & Hackathon Restrictions

**Current Phase:** AetherMind 2026 Preliminary Static Frontend Prototype (until **December 11, 2026, 12:00 PM UTC+6**). Wait for explicit authorization after that date before starting functional/backend development.

- **Allowed:** Static frontend pages, landing/auth/onboarding/dashboard UI, client-side prototype interactions, navigation/routing, clearly labeled mock data (`BDT` for Bangladeshi demos), static charts/tables, responsive WCAG 2.2 AA layouts, and frontend-only Cloudflare deployment.
- **Prohibited:** Backend services, real backend business logic, functional API routes, database schemas/migrations/connections (Neon/Drizzle/Hyperdrive), Better Auth or real auth, external provider APIs, webhooks, Workers AI / LLM calls, runtime AI agents, Durable Objects, Queues, Workflows, Cron automation, R2/KV business data, or reusing previous application code.

## Current Frontend Stack

- **Core:** `vinext` (Next.js-compatible App Router), React, TypeScript (`strict`), Tailwind CSS, `shadcn/ui`, Lucide React, Cloudflare Workers-compatible frontend deployment.
- **Optional (install only when needed):** Zustand, Zod, React Hook Form, Recharts, Sonner.
- **Package Manager:** `npm` (per `package-lock.json`; do not switch without authorization).
- **Planned Production Architecture (future only — do not install or scaffold):** Cloudflare Workers, Hono, Neon PostgreSQL, Drizzle ORM, Hyperdrive, Better Auth, Cloudflare Agents SDK, Workers AI, Vercel AI SDK, AI Gateway, Durable Objects, Workflows, Queues, Cron Triggers, R2, KV.

## Active Rule Files

- `01-folder-structure.md`
- `02-naming-conventions.md`
- `03-typescript-types.md`
- `04-validation-zod.md`
- `08-state-management.md`
- `09-components.md`
- `10-imports-exports.md`
- `11-error-formatting-env.md`

## Frontend Feature Build Order

1. `src/types/<name>.type.ts` — domain models, mock shapes, prop types, `is` type guards
2. `src/validators/<name>.validator.ts` / `src/constants/<name>.constant.ts` / `src/mocks/<name>.mock.ts` — only as needed
3. `src/hooks/use-<name>.ts` / `src/stores/<name>.store.ts` — only when shared client logic/state is genuinely needed
4. `src/components/{main,auth,dashboard}/<page>/<name>.tsx` (or `src/components/shared/common/<name>.tsx`) — single-responsibility components, `"use client"` on deepest leaf
5. `src/app/.../page.tsx` — thin route entry composing components

`src/actions/` may contain prototype-only form flow and validation, including existing simulated Server Actions. Do not make API calls, implement real authentication or persistence, or add backend business logic.
