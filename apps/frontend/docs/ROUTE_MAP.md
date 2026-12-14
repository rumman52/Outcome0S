# OutcomeOS — Route Map

## 1. Completed Routes

| Route | Route Group | File | Status |
| --- | --- | --- | --- |
| `/` | `(main)` | `src/app/(main)/page.tsx` | **Completed** — Landing page (7 sections) |
| `/platform` | `(main)` | `src/app/(main)/platform/page.tsx` | **Completed** — Platform overview & verification preview |
| `/solutions` | `(main)` | `src/app/(main)/solutions/page.tsx` | **Completed** — Solutions by business model (`#ecommerce`, `#f-commerce`, `#agencies`, `#services`) |
| `/how-it-works` | `(main)` | `src/app/(main)/how-it-works/page.tsx` | **Completed** — 7-stage product walkthrough (`#stage-1` through `#stage-7`) |
| `/security` | `(main)` | `src/app/(main)/security/page.tsx` | **Completed** — Security & trust architecture (`#ownership`, `#isolation`, `#evidence`, `#providers`, `#ai-approval`, `#retention`) |
| `/pricing` | `(main)` | `src/app/(main)/pricing/page.tsx` | **Completed** — Illustrative BDT pricing plans, comparison table, workspace/AI usage, and FAQ (`#plans`, `#comparison`, `#usage`, `#faq`) |
| `/login` | `(auth)` | `src/app/(auth)/login/page.tsx` | **Completed** — Split-screen sign-in with simulated Google login & email/password |
| `/signup` | `(auth)` | `src/app/(auth)/signup/page.tsx` | **Completed** — Invited workspace registration with Google login & Request Access notice |
| `/request-access` | `(auth)` | `src/app/(auth)/request-access/page.tsx` | **Completed** — Early-access & demo request form (business model & BDT volume) |
| `/request-received` | `(auth)` | `src/app/(auth)/request-received/page.tsx` | **Completed** — Early-access request confirmation & next-steps summary |
| `/forgot-password` | `(auth)` | `src/app/(auth)/forgot-password/page.tsx` | **Completed** — Password reset code request |
| `/forgot-password/verify` | `(auth)` | `src/app/(auth)/forgot-password/verify/page.tsx` | **Completed** — 6-digit OTP verification for password reset |
| `/reset-password` | `(auth)` | `src/app/(auth)/reset-password/page.tsx` | **Completed** — New password form with live requirements checklist |
| `/verify-email` | `(auth)` | `src/app/(auth)/verify-email/page.tsx` | **Completed** — 6-digit email verification OTP |
| `/auth-error` | `(auth)` | `src/app/(auth)/auth-error/page.tsx` | **Completed** — Recoverable authentication error states (`?reason=...`) |
| `/onboarding` | `(onboarding)` | `src/app/(onboarding)/onboarding/page.tsx` | **Completed** — 7-step guided business onboarding wizard with live workspace preview |
| `/dashboard` | `(dashboard)` | `src/app/(dashboard)/dashboard/page.tsx` | **Completed** — Executive Profit & Outcome Overview inside `DashboardShell` |
| `/dashboard/copilot` | `(dashboard)` | `src/app/(dashboard)/dashboard/copilot/page.tsx` | **Completed** — Evidence-cited AI Copilot, briefing history, and approval gate prototype |
| `/dashboard/rules` | `(dashboard)` | `src/app/(dashboard)/dashboard/rules/page.tsx` | **Completed** — Illustrative contracts, verification templates, and rule builder |
| `/dashboard/outcomes` | `(dashboard)` | `src/app/(dashboard)/dashboard/outcomes/page.tsx` | **Completed** — Verification ledger and evidence inspection prototype |
| `/dashboard/orders` | `(dashboard)` | `src/app/(dashboard)/dashboard/orders/page.tsx` | **Completed** — Fictional order ledger, fulfillment and COD settlement filters, and detail sheet |
| `/dashboard/products` | `(dashboard)` | `src/app/(dashboard)/dashboard/products/page.tsx` | **Completed** — Storefront-synced Products catalog, BDT unit economics, COGS simulation, and detail drawer |
| `/dashboard/analytics` | `(dashboard)` | `src/app/(dashboard)/dashboard/analytics/page.tsx` | **Completed** — Illustrative contribution report, filters, simulator and CSV export |
| `/dashboard/campaigns` | `(dashboard)` | `src/app/(dashboard)/dashboard/campaigns/page.tsx` | **In progress** — Initial campaign comparison and session-only draft flow |
| `/dashboard/growth-studio` | `(dashboard)` | `src/app/(dashboard)/dashboard/growth-studio/page.tsx` | **Completed** — Fictional research, strategy, creative and experiment planning workspace |
| `/dashboard/inbox` | `(dashboard)` | `src/app/(dashboard)/dashboard/inbox/page.tsx` | **Completed** — Session-only unified conversation workspace and customer context |
| `/dashboard/settings` | `(dashboard)` | `src/app/(dashboard)/dashboard/settings/page.tsx` | **Completed prototype** — Session-only settings and planned account controls |
| `/dashboard/integrations` | `(dashboard)` | `src/app/(dashboard)/dashboard/integrations/page.tsx` | **Completed prototype** — Illustrative marketplace, simulated connection flows and CSV preview |

---

## 2. Planned Routes (Static Prototype Phase)

The routes below are **not yet implemented**; planned dashboard destinations show an availability message. Future implementations must use client-side prototype interactions and `BDT` mock data only.

### Workspace `(dashboard)`
*(Uses `DashboardLayout` -> `DashboardShell` with collapsible sidebar, workspace switcher, dynamic breadcrumbs, `⌘K` command search, notifications, user menu, and `Demo Data · BDT` indicator)*
- `/dashboard` — Executive Profit & Outcome Overview (completed).
- `/dashboard/rules` — Contracts & Verification Rules (completed prototype).
- `/dashboard/orders` — Orders & COD Reconciliation (completed prototype).
- `/dashboard/products` — Products & Margin Catalog (completed).
- `/dashboard/campaigns` — Campaign & Attribution Performance (initial view in progress; trend, filters, detail and draft work remain).
- `/dashboard/analytics` — Profit Analytics & Contribution Waterfall (completed prototype).
- `/dashboard/growth-studio` — Growth Studio planning workspace (completed prototype).
- `/dashboard/integrations` — Integration marketplace and simulated connection and CSV preview (completed prototype).
- `/dashboard/settings` — Personal, workspace, team, AI, security, and billing settings (completed prototype).


## API-backed modes

The route inventory above describes the original previews. The [connection guide](../../../docs/FRONTEND_CONNECTION.md) maps these paths to the local sandbox and protected PostgreSQL endpoints. In connected mode the same routes show a labeled preview when a backend feature is unavailable by design. An API error stays visible until a retry or explicit preview selection.
