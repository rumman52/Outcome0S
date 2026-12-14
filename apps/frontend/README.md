# OutcomeOS Frontend

For the integrated application, use `make setup` and `make dev` at the monorepo root. See the [connection guide](../../docs/FRONTEND_CONNECTION.md). The standalone prototype workflow below remains available.

> **"Stop chasing orders. Start growing real profit."**

OutcomeOS is an AI-powered Marketing Intelligence, Business Analytics, Outcome Verification, and Growth Optimization SaaS built for Bangladeshi e-commerce merchants, Facebook/F-commerce businesses, SMBs, and marketing agencies.

Business owners often rely on disconnected tools for ads, orders, messaging, couriers, and payouts—while ad platforms report conversions on orders that are later cancelled, returned, or unpaid. OutcomeOS provides a unified workspace focused on verified outcomes, collected revenue, operational costs, contribution profit, and evidence-driven recommendations.

---

## Current Project Scope (Hackathon Phase)

This repository is currently in the **AetherMind 2026 Preliminary Static Frontend Prototype** phase.

- **Active Phase Restrictions (until December 11, 2026, 12:00 PM UTC+6, and until explicit authorization):**
  - **Included:** Static frontend foundation, UI routing, design system tokens, component primitives, responsive WCAG 2.2 AA layouts, client-side prototype interactions, and clearly labeled mock business data (`BDT` currency for Bangladeshi demos).
  - **Excluded:** Functional backend services, Server Actions with business logic, functional API routes, database schemas/connections, authentication logic, external provider API calls, webhooks, runtime AI agents/LLM calls, Durable Objects, Queues, Workflows, and R2/KV business persistence.

---

## Installed Technology Stack

- **Framework:** `vinext` (`^1.4.7`, Next.js-compatible App Router on `vite` `^8.3.0`)
- **UI & Styling:** React (`19.x`), TypeScript (`strict`), Tailwind CSS v4 (`@tailwindcss/postcss`), `shadcn/ui` (`base-nova` / `@base-ui/react`), `class-variance-authority`, `tw-animate-css`, `cn`, `lucide-react`
- **Deployment Target:** Cloudflare Workers frontend (`@cloudflare/vite-plugin`, `@vinext/cloudflare`, `cf`)
- **Linting & Typechecking:** `oxlint` (via `vinext lint`) and `tsc --noEmit`
- **Package Manager:** `npm` (`package-lock.json`)

*(Optional frontend libraries such as Zustand, Zod, React Hook Form, Recharts, and Sonner are not pre-installed and should only be added when feature work requires them.)*

---

## Getting Started

### Prerequisites

- Node.js (v22.23+ / v24.x)
- npm (`npm@11.x` per `packageManager`)

### Setup & Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run TypeScript typecheck
npm run typecheck

# Run linter (vinext lint -> oxlint)
npm run lint

# Build production Cloudflare Workers frontend bundle
npm run build

# Preview production build locally
npm run start
```

---

## Folder Structure

```text
src/
├── app/                 # App Router entry points, root layout, globals.css
├── components/
│   ├── ui/              # Generated shadcn/ui primitives
│   └── shared/          # OutcomeOS feature components (one component per file)
├── hooks/               # Reusable frontend hooks (use-*.ts)
├── stores/              # Client-side state stores (only when shared state is needed)
├── types/               # Centralized TypeScript types and component prop types
├── validators/          # Client-side validation schemas (when needed)
├── constants/           # Static configuration and shared constants
├── mocks/               # Clearly labeled mock demonstration data
└── lib/                 # Frontend utilities (e.g., cn helper)
```

---

## Team Git Workflow

- `main` — stable deployment branch (do not develop directly on `main`)
- `development` — shared integration branch
- `feat/*` — feature branches
- `fix/*` — bug fixes
- `refactor/*` — code refactoring
- `chore/*` — setup and maintenance
- `docs/*` — documentation

Commits, merges, and pull requests are managed manually by the team.

---

## Disclosures

### Mock Data Disclosure

Any business figures, orders, campaigns, courier statuses, or profit metrics shown during this preliminary prototype phase use static mock/demonstration data (`BDT`) and do not represent live backend persistence or real external platform integrations.

### AI-Assisted Development Disclosure

Repository setup, configuration refactoring, documentation, and frontend scaffolding are assisted by **Antigravity IDE** and **Gemini** models alongside project-local rules in `.agents/rules/`.

### Third-Party & Open-Source Tooling

Built with open-source tooling including vinext, Vite, React, TypeScript, Tailwind CSS, shadcn/ui, Base UI, Lucide React, oxlint, and Cloudflare Vite/Workers tooling.

---

## Planned Future Architecture (Not Implemented)

The following technologies and integrations are planned for future post-prototype phases only and are **not** currently implemented or installed:

- **Backend & Data:** Cloudflare Workers, Hono, Neon PostgreSQL, Drizzle ORM, Cloudflare Hyperdrive, Better Auth, Cloudflare R2, Cloudflare KV.
- **AI & Orchestration:** Cloudflare Agents SDK, Workers AI, Vercel AI SDK, Cloudflare AI Gateway, Durable Objects, Cloudflare Workflows, Cloudflare Queues, Cron Triggers.
- **External Integrations:** Meta Ads, Facebook Messenger, Instagram, WhatsApp Business, Google Ads, Google Analytics, Shopify, WooCommerce, custom websites, Steadfast Courier, Pathao Courier, RedX, payment providers, and CSV/spreadsheet imports.
