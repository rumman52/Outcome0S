# OutcomeOS — Project Context

## 1. Product Overview

- **Product:** **OutcomeOS** — AI-powered Marketing Intelligence, Business Analytics, Outcome Verification, and Growth Optimization SaaS.
- **Positioning:** *"Stop chasing orders. Start growing real profit."*
- **Brand Message:** *"Growth deserves proof."*
- **Core Problem:** Ad platforms report conversions on orders that are later cancelled, returned (RTO), or unpaid. OutcomeOS connects campaign activity with verified business outcomes—delivered and paid orders, attended bookings, accepted leads, and settled financial performance.
- **Target Users:** International e-commerce brands, SMBs, performance marketing agencies, service/lead-generation businesses, and COD/social-commerce merchants (including Bangladesh/BDT demos).
- **Out of Scope:** OutcomeOS is not an e-commerce site builder, payment gateway, social network, courier platform, or ad network.

---

## 2. Current Phase & Hackathon Restrictions

- **Event & Phase:** AetherMind 2026 Hackathon — **Preliminary Static Frontend Prototype**.
- **Restriction Window:** Active until **December 11, 2026, 12:00 PM Bangladesh Time (UTC+6)**, and continuing until explicit authorization is given.
- **Allowed:** Static frontend pages, landing/auth/onboarding/dashboard UI, client-side prototype interactions, navigation/routing, clearly labeled mock business data (`BDT` currency for Bangladeshi demos), static/CSS/SVG charts and tables, responsive WCAG 2.2 AA layouts, and frontend-only Cloudflare deployment.
- **Prohibited:** Functional backend services, real backend business logic, functional API routes, database schemas/migrations/connections (Neon/Drizzle/Hyperdrive), Better Auth or real auth, external provider APIs, webhooks, Workers AI / LLM calls, runtime AI agents, Durable Objects, Queues, Workflows, Cron automation, R2/KV business persistence, or fake `fetch` calls.
- **Planned Post-Prototype Architecture (Do NOT install or scaffold yet):** Cloudflare Workers, Hono, Neon PostgreSQL, Drizzle ORM, Hyperdrive, Better Auth, Cloudflare Agents SDK, Workers AI, Vercel AI SDK, Cloudflare AI Gateway, Durable Objects, Workflows, Queues, Cron Triggers, R2, KV, and external integrations (Meta Ads, Messenger, Instagram, WhatsApp Business, Google Ads, GA, Shopify, WooCommerce, Steadfast, Pathao, RedX, payment providers, CSV/spreadsheets).

---

## 3. Architecture & Technology Stack

- **Framework:** `vinext` (`^1.4.7`, Next.js-compatible App Router on `vite` `^8.3.0`)
- **UI & Styling:** React 19, TypeScript (`strict: true`), Tailwind CSS v4 (`@tailwindcss/postcss`), `shadcn/ui` (`base-nova` / `@base-ui/react`), `class-variance-authority`, `tw-animate-css`, `cn`, `lucide-react`
- **Deployment Target:** Cloudflare Workers frontend (`@cloudflare/vite-plugin`, `@vinext/cloudflare`)
- **Linting & Typechecking:** `oxlint` (via `npm run lint`) and `tsc --noEmit` (via `npm run typecheck`)
- **Package Manager:** `npm` (`package-lock.json` — do not switch)
- **Optional Dependencies (install only when needed):** Zustand, Zod, React Hook Form, Recharts, Sonner.

### Approved `src/` Structure

- `src/app/` — App Router pages, layouts, `globals.css` (`(main)`, `(auth)`, `(onboarding)`, `(dashboard)`)
- `src/components/ui/` — `shadcn/ui` primitives
- `src/components/shared/common/` — Cross-route shared chrome (`Navbar`, `Footer`, `BrandLogo`, `DesktopNavLinks`, `MobileNavLinks`)
- `src/components/{main,auth,dashboard}/` — Feature/page components (one React component per file, max 250 lines)
- `src/hooks/` — Reusable client hooks (`use-*.ts`)
- `src/stores/` — Optional Zustand stores (`<name>.store.ts`)
- `src/types/` — Centralized TypeScript types & `is` type guards (`<domain>.type.ts`)
- `src/validators/` — Optional client-side Zod schemas (`<name>.validator.ts`)
- `src/constants/` — Static UI copy and configuration (`<name>.constant.ts`)
- `src/mocks/` — Clearly labeled mock `BDT` demo data (`<name>.mock.ts`)
- `src/actions/` — Prototype form flow and validation, including existing simulated Server Actions; no API calls, real auth, persistence, or backend business logic.
- `src/lib/` — Frontend utilities (`utils.ts`, `nav.util.ts`)



## Working conventions

Project rules are in `.agents/rules/`, agent configurations in `.agents/agents/`, and task-specific skills are routed by `AGENTS.md`. Follow the branch workflow there. Dashboard demo outcomes illustrate verification against evidence; they do not establish advertising causation.

