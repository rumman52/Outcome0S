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

---

## 2. Planned Routes (Static Prototype Phase)

All routes below are **not yet implemented** and must use client-side prototype interactions and `BDT` mock data only.

### Public `(main)`
- `/request-access` — Dedicated early-access & demo request form (replaces self-anchor `/#access` CTA).

### Authentication `(auth)`
*(Minimal centered `Card` layout with `BrandLogo`, no marketing navbar/footer)*
- `/login` — Sign-in form + "Enter Demo Workspace" shortcut to `/dashboard` *(currently linked from `Navbar` and `Footer`)*.
- `/signup` — Merchant/agency registration -> redirects to `/onboarding`.
- `/forgot-password` — Static reset request & confirmation state.

### Onboarding `(auth)` or `(onboarding)`
- `/onboarding` — 4-step client wizard: Business & `BDT` setup -> Outcome template -> Mock channel/courier connectors (`Meta Ads`, `Steadfast`, `Pathao`, `RedX`, `bKash`) -> Launch `/dashboard`.

### Workspace `(dashboard)`
*(Dedicated `DashboardLayout` with sidebar, workspace header, date-range filter, and `Demo Data · BDT` indicator)*
- `/dashboard` — Executive Profit & Outcome Overview (net contribution, verified vs. reported vs. returned, recent outcome records).
- `/dashboard/outcomes` — Outcome Verification Ledger (searchable/filterable table + `Sheet` evidence audit drawer).
- `/dashboard/campaigns` — Campaign & Attribution Performance (ad spend, reported vs. verified ROAS, true CPA).
- `/dashboard/growth-studio` — Growth Studio Prototype (Plan -> Approve spending limit -> Measure).
- `/dashboard/rules` — Contracts & Verification Rules (versioned rule criteria & exclusion windows).
- `/dashboard/integrations` — Connected Channels & Couriers (mock status cards for Meta, Shopify/WooCommerce, Steadfast, Pathao, RedX, payment gateways).
- `/dashboard/settings` — Workspace, Team Roles, and Performance Billing summary.

