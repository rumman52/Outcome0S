# AGENTS.md — OutcomeOS Frontend Entry Point

Authoritative AI development entry point for the **OutcomeOS** frontend repository.

**Load order on every task:**

1. Read this file fully.
2. Read every file in `.agents/rules/` — these are non-negotiable project standards.
3. Read the persistent context docs in `docs/` (`PROJECT_CONTEXT.md`, `DESIGN_SYSTEM.md`, `DEVELOPMENT_PROGRESS.md`, `ROUTE_MAP.md`) to recover visual tokens, completed routes, and remaining roadmap.
4. Check the Skill Routing Table below. If a skill matches the task, read its `SKILL.md` before acting; inspect relevant agent configurations in `.agents/agents/` as appropriate.
5. Inspect existing components and design tokens, the current Git branch and working tree; follow the branch workflow below before implementation.
6. Implement only the requested scope, verify code and rendered layouts as appropriate, update progress and route docs, and provide a final implementation report.

If a rule and a skill conflict, **`.agents/rules/` win**.

---

## 1. Project Context

- **Product:** **OutcomeOS** — AI-powered Marketing Intelligence, Business Analytics, Outcome Verification, and Growth Optimization SaaS.
- **Positioning:** *"Stop chasing orders. Start growing real profit."*
- **Target Users:** International e-commerce brands, SMBs, performance marketing agencies, service/lead-gen teams, and COD/social-commerce merchants (including Bangladesh/BDT demos).
- **Problem:** Ad platforms report conversions even when orders are cancelled, returned, or unpaid. OutcomeOS centralizes verified outcomes, collected revenue, operational costs, contribution profit, and evidence-driven recommendations.
- **Not in Scope:** Not an e-commerce site builder, payment gateway, social network, courier platform, or ad network.

---

## 2. Current Phase & Hackathon Restrictions (CRITICAL)

- **Event & Phase:** AetherMind 2026 Hackathon (3-member team) — **Preliminary Static Frontend Prototype**.
- **Restriction Window:** Until **December 11, 2026, 12:00 PM Bangladesh Time (UTC+6)**, and continuing until explicit project-phase authorization is given after that date.
- **Allowed:** Static frontend pages, landing/auth/onboarding/dashboard UI, client-side prototype interactions, navigation/routing, clearly labeled mock business data (`BDT` currency for Bangladeshi demos), static charts/tables, responsive WCAG 2.2 AA layouts, and frontend-only Cloudflare deployment.
- **Prohibited:** Functional backend code, real backend business logic, functional API routes, DB schemas/migrations/connections (Neon/Drizzle/Hyperdrive), Better Auth or real auth, external provider APIs, webhooks, Workers AI / LLM calls, runtime AI agents, Durable Objects, Queues, Workflows, Cron automation, R2/KV business data, API calls (including fake fetches), or reusing code from previous projects.
- **Planned Production Architecture (future only — do NOT install or scaffold):** Cloudflare Workers, Hono, Neon PostgreSQL, Drizzle ORM, Hyperdrive, Better Auth, Cloudflare Agents SDK, Workers AI, Vercel AI SDK, Cloudflare AI Gateway, Durable Objects, Workflows, Queues, Cron Triggers, R2, KV, and external platform integrations (Meta Ads, Messenger, Instagram, WhatsApp Business, Google Ads, GA, Shopify, WooCommerce, Steadfast, Pathao, RedX, payment providers, CSV/spreadsheets).

---

## 3. Technology Stack & Package Manager

- **Core:** `vinext` (Next.js-compatible App Router on Vite), React, TypeScript (`strict`), Tailwind CSS v4, `shadcn/ui` (`base-nova` / `@base-ui/react`), Lucide React, Cloudflare Workers-compatible frontend deployment (`@vinext/cloudflare`).
- **Optional (install only when needed):** Zustand, Zod, React Hook Form, Recharts, Sonner.
- **Package Manager:** `npm` (`package-lock.json`). Do not switch to `pnpm`, `yarn`, or `bun`.

---

## 4. Folder Architecture & Rules Index

Source lives under `src/` (`app/(main|auth|dashboard)/`, `components/ui/`, `components/shared/common/`, `components/{main,auth,dashboard}/`, `hooks/`, `stores/`, `types/`, `validators/`, `constants/`, `mocks/`, `lib/`, `actions/`). `src/actions/` may contain prototype-only form flow and validation, including the existing simulated Server Actions. Do not add API calls, real authentication, persistence, or backend business logic there. Never create `db/`, backend `services/`, functional `app/api/`, or duplicate root `app/`.

| Rule File | Governs |
| --- | --- |
| `.agents/rules/00 overview.md` | Project scope, phase restrictions, stack, build order |
| `.agents/rules/01-folder-structure.md` | Approved `src/` tree and forbidden directories |
| `.agents/rules/02-naming-conventions.md` | `kebab-case` files, suffixes, PascalCase components, `use-*` hooks |
| `.agents/rules/03-typescript-types.md` | `function` keyword, `type` over `interface`, `src/types/`, `is` guards, strict TS |
| `.agents/rules/04-validation-zod.md` | Optional client-side Zod `.pipe()` validation in `src/validators/` |
| `.agents/rules/08-state-management.md` | Local state -> props -> optional Zustand in `src/stores/` |
| `.agents/rules/09-components.md` | 250-line max, 1 component/file, `"use client"` on leaf, WCAG 2.2 AA, BDT mocks |
| `.agents/rules/10-imports-exports.md` | Named exports (App Router default exception), `@/` alias only |
| `.agents/rules/11-error-formatting-env.md` | Error states, formatting, comments ("why"), public-repo hygiene |
| `.agents/rules/12-git-workflow.md` | Branch safety and manual Git workflow |

### Project Memory & Context Docs (`docs/`)

| Document | Purpose |
| --- | --- |
| `docs/PROJECT_CONTEXT.md` | Product scope, hackathon phase restrictions, stack, `src/` architecture |
| `docs/DESIGN_SYSTEM.md` | Exact CSS variables (`globals.css`), typography, layout, reusable components |
| `docs/DEVELOPMENT_PROGRESS.md` | Completed pages (`/`, `/platform`, `/solutions`), decisions, roadmap |
| `docs/ROUTE_MAP.md` | Completed and planned `(main)`, `(auth)`, onboarding, and `(dashboard)` routes |

---

## 5. Mandatory Coding Standards (Quick Checklist)

- Max **250 physical lines** per hand-written file.
- **One React component per file** in `src/components/` feature and `shared/` folders; no nested components.
- All prop/domain types live in `src/types/<domain>.type.ts` — never inline in components.
- Always use `@/` imports in `src/` — never `../` or `../../` traversal.
- Always use `next/image` (`Image`) and `next/link` (`Link`) instead of raw `<img>` or `<a>` elements (`vinext` shims both via `vinext-env.d.ts`, `@vinext/types/next`, and `tsconfig.json` `paths`, and `next.config.ts` keeps `images: { unoptimized: true }`; never import `vinext/shims/*` directly or reference `/public/...` in `src`).
- Use the shared `.container` utility in `src/app/globals.css` instead of repeating `max-w-*` wrappers, and use `rem` units (or Tailwind scales) instead of hardcoded `px` values.
- Named `function` declarations everywhere; `export default` only on App Router special files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`).
- Strict TypeScript: no `any`, no `@ts-ignore`, prefer `unknown` + `is` type guards.
- Design tokens live in `src/app/globals.css` (light-mode active: `#17251E` ink/primary button color, `#101F19` forest hover/dark surface, `#F6F9F5` light background, `#52645A` muted, `#DCE8DE` border, `#20B981` green, `#BDF3D8` mint, `#8CE383` lime/accent; `Geist, -apple-system, Helvetica, Noto Sans Bengali, sans-serif`). Never hardcode repeated colors in components.

---

## 6. Agents & Skills

### Subagents (`.agents/agents/`)

| Agent | Role |
| --- | --- |
| `architect` | Read-only frontend boundaries, `src/types/` contracts, routing, static Cloudflare deployment |
| `ui-ux` | Scoped UI implementation, shadcn/ui composition, responsive layout, WCAG 2.2 AA |
| `debugger` | Root-cause investigation for build, runtime, TypeScript, or Vite/vinext issues |
| `reviewer` | Read-only code/diff review against OutcomeOS rules and phase restrictions |
| `verifier` | Runs `typecheck`, `lint`, `build`, and formatting checks |

### Registered & Project Skills (`.agents/skills/`)

**Mandatory Skill Loading Rule:**
- **New pages or substantial UI feature sections:** Read `frontend-design` and `vercel-react-best-practices` (`SKILL.md`) before writing components. Add `figma-to-outcomeos` if a Figma URL is provided, and `shadcn` if adding or customizing `src/components/ui/` primitives.
- **Small bug fixes, copy edits, or config updates:** Skip heavy UI skills unless directly relevant to keep context fast.

| Trigger / Task | Skill | Source |
| --- | --- | --- |
| Implementing screens/components from Figma links | `figma-to-outcomeos` | Project-local |
| New page or major UI layout/typography/visual craft | `frontend-design` | `skills-lock.json` |
| React / Next.js rendering, client boundaries, bundle optimization | `vercel-react-best-practices` | `skills-lock.json` |
| Adding or customizing `shadcn/ui` components or presets | `shadcn` | `skills-lock.json` |
| Designing or refactoring module interfaces, seams, testability | `codebase-design` | `skills-lock.json` |
| Auditing/optimizing Core Web Vitals, LCP, or page performance | `web-perf` | `skills-lock.json` |
| Concise response style (`/caveman`, "be brief") | `caveman` | `skills-lock.json` |
| Terse diff / PR review (`/caveman-review`, "review this PR") | `caveman-review` | `skills-lock.json` |
| Staging and committing changes when user explicitly asks to commit | `git-commit` | Project-local |

---

## 7. Git Workflow & Verification

- **Branches:** `main` is stable production; `development` is shared integration. Use `feat/*` for pages and features, `fix/*` for fixes, `refactor/*` for refactoring, `chore/*` for maintenance, and `docs/*` for documentation.
- **Before a new feature:** inspect the current branch and working tree, check for an appropriate existing branch, fetch the remote state, and ensure the branch is based on current `development`. Create or reuse a descriptive feature branch; never implement new features on `main` or `development` or branch from an unrelated feature. Reuse the same branch for related follow-up work; do not branch for every small component.
- **Safety:** do not switch if uncommitted work would be mixed or overwritten. Stop and report unrelated changes, or a missing, divergent, or unsynchronizable `development`. Never discard work, force-push, rewrite history, or alter authors or timestamps.
- **Final report:** include current branch, base branch, changes and files created/modified/deleted, actual verification, a suggested conventional commit, and a suggested PR title and description targeting `development`.
- **Manual Git Policy:** Do not automatically commit, push, merge, open PRs, rewrite history, or reset.
- **Required Checks:**

```bash
npm run format:check # prettier --check . (use npm run format to write)
npm run typecheck    # tsc --noEmit
npm run lint         # vinext lint (ESLint via eslint.config.js)
npm run build        # vite build (vinext + Cloudflare Workers bundle)
```
