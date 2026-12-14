# OutcomeOS — Development Progress

## 1. Completed Pages

### Landing Page (`/`)
- **Entry:** `src/app/(main)/page.tsx` inside `MainLayout` (`Navbar` + `Footer`).
- **Sections (`src/components/main/home/`):** `HeroSection` (with `EvidenceLedger` + `EvidenceStepRow`), `ProblemSection` (`BDT` reconciliation card), `HowItWorksSection`, `OutcomeTemplatesSection`, `GrowthStudioSection`, `TrustSection`, `RequestAccessSection`.

### Platform Page (`/platform`)
- **Entry:** `src/app/(main)/platform/page.tsx` inside `MainLayout`.
- **Sections (`src/components/main/platform/`):** `PlatformHero` (with `EvidenceCard`), `Capabilities` (`CapabilityCard`), and shared `RequestAccessSection`.

### Solutions Page (`/solutions`)
- **Entry:** `src/app/(main)/solutions/page.tsx` inside `MainLayout`.
- **Sections (`src/components/main/solutions/`):**
  - `SolutionsHero` — *"Different businesses. One standard of proof."* + anchor pills + Outcome Standard Matrix.
  - `IndustryTabs` + `IndustryPanel` — interactive `Tabs` switcher (`E-commerce`, `F-commerce & COD`, `Marketing agencies`, `Service & lead-gen`) with KPIs, evidence timeline, and stacked `BDT` outcome breakdown bar.
  - `CommerceSection` (`#ecommerce`, `#f-commerce`) — Steadfast/Pathao/RedX COD reconciliation table + challenge/solution pairs.
  - `AgenciesSection` (`#agencies`) — multi-client Reported vs. Verified ROAS & performance fee eligibility table.
  - `ServicesSection` (`#services`) — dark editorial section with attended consultation evidence record.
  - Shared `RequestAccessSection` with `SOLUTIONS_CTA_COPY`.
- **Navigation Updated:** `NAV_ITEMS` in `src/constants/nav.constant.ts` points `Solutions` to `/solutions`, and footer `Solutions` links point to `/solutions#ecommerce`, `/solutions#f-commerce`, `/solutions#agencies`, `/solutions#services`.

### How It Works Page (`/how-it-works`)
- **Entry:** `src/app/(main)/how-it-works/page.tsx` inside `MainLayout`.
- **Sections (`src/components/main/how-it-works/`):**
  - `HowItWorksHero` — *"From campaign activity to verified outcomes."* + 7-stage anchor pills (`#stage-1`–`#stage-7`) + 3-phase pipeline summary.
  - `SetupSteps` + `DataSourceTabs` (`#stage-1`, `#stage-2`) — interactive `Tabs` (`CSV Import`, `Demo Workspace`, `Platform Connectors`) + Outcome Contract Rule v2.4 card.
  - `VerificationSteps` (`#stage-3`, `#stage-4`) — 3-source evidence collection timeline + Verification & Conflict Queue (`Verified`, `Missing proof`, `Conflicting`).
  - `ProfitBreakdown` (`#stage-5`) — dark editorial section with BDT contribution profit waterfall (`Reported` vs. `Verified True ROAS`).
  - `ActionReview` + `ApprovalQueue` (`#stage-6`, `#stage-7`) — illustrative AI recommendation card with cited evidence + interactive human-in-the-loop approval queue.
  - Shared `RequestAccessSection` with `HOW_IT_WORKS_CTA_COPY`.
- **Navigation Updated:** `NAV_ITEMS` and `FOOTER_COLUMNS` in `src/constants/nav.constant.ts` point `How it works` to `/how-it-works`.

### Security Page (`/security`)
- **Entry:** `src/app/(main)/security/page.tsx` inside `MainLayout`.
- **Sections (`src/components/main/security/`):**
  - `SecurityHero` — *"Trust is built into every outcome."* + anchor pills (`#ownership`, `#isolation`, `#evidence`, `#providers`, `#ai-approval`, `#retention`) + Prototype vs. Planned Architecture transparency card.
  - `DataOwnership` (`#ownership`, `#privacy`) — Business Data Ownership & Privacy-Aware Data Processing cards.
  - `WorkspaceIsolation` (`#isolation`) — Planned Workspace Isolation Boundary Diagram + Planned Role-Based Access Matrix (`Owner`, `Finance / Ops`, `Agency Partner`, `Read-Only Auditor`).
  - `EvidenceFlow` (`#evidence`, `#providers`) — Dark editorial section with 4-stage Evidence Integrity & Audit Trail Flow diagram + Secure Provider Authorization least-privilege scope cards (`Meta Ads`, `Steadfast/Pathao/RedX`, `Shopify/WooCommerce`).
  - `AiControls` (`#ai-approval`, `#retention`) — Human Approval Gates for Sensitive AI Actions + Planned Data Retention & Deletion Controls.
  - Shared `RequestAccessSection` with `SECURITY_CTA_COPY`.
- **Navigation Updated:** `NAV_ITEMS` and `FOOTER_COLUMNS` in `src/constants/nav.constant.ts` plus `TRUST_SECTION_COPY.linkHref` in `src/constants/landing.constant.ts` now point to `/security`.

### Pricing Page (`/pricing`)
- **Entry:** `src/app/(main)/pricing/page.tsx` inside `MainLayout`.
- **Sections (`src/components/main/pricing/`):**
  - `PricingHero` — *"Transparent plans built around verified outcomes."* + illustrative BDT prototype notice + anchor pills (`#plans`, `#comparison`, `#usage`, `#faq`).
  - `BillingPlans` + `PlanCard` (`#plans`) — interactive Monthly / Annual cadence `Tabs` switcher + `Starter`, `Growth` (restrained highlight), and `Agency` illustrative BDT plan cards.
  - `PlanComparison` (`#comparison`) — desktop comparison table + mobile-friendly stacked comparison cards across Verification, Financials & Connectors, and Workspaces & AI Copilot.
  - `UsageMetering` (`#usage`) — dark editorial section explaining Workspace boundaries, Verified Outcome metering, and AI Copilot evidence runs with human approval gates.
  - `PricingFaq` (`#faq`) — accessible expandable FAQ covering illustrative pricing, outcome verification, planned connectors, agency isolation, and AI safety.
  - Shared `RequestAccessSection` with `PRICING_CTA_COPY`.
- **Navigation Updated:** `NAV_ITEMS` and `FOOTER_COLUMNS` in `src/constants/nav.constant.ts` now point `Pricing` to `/pricing`.

### Authentication & Early-Access UI (`(auth)`)
- **Shared Split-Screen Layout (`src/app/(auth)/layout.tsx`):** `AuthShell` (`src/components/auth/auth-shell.tsx`) pairs a dark forest green brand panel (`AuthBrandPanel` + `AuthLedgerPreview` in `BDT`) on desktop with an intentional compact forest top bar on mobile.
- **Routes Implemented:**
  - `/login` — Sign-in form (`LoginForm`) with simulated Google social login (`GoogleAuthButton`), email/password validation, and inline error/success states.
  - `/signup` — Invited workspace registration (`SignupForm`) with Google social login and explicit Request Access positioning notice; routes to `/verify-email`.
  - `/request-access` — Early-access & demo intake (`RequestAccessForm`) with business model & monthly `BDT` volume selectors; routes to `/request-received`.
  - `/request-received` — Confirmation summary (`RequestReceivedCard`) with next-steps checklist.
  - `/forgot-password` — Reset request (`ForgotPasswordForm`); routes to `/forgot-password/verify`.
  - `/forgot-password/verify` — 6-digit OTP verification (`VerifyOtpForm` + `OtpInput`, demo code `123456`, error code `000000`); routes to `/reset-password`.
  - `/reset-password` — New password form (`ResetPasswordForm`) with live requirements checklist.
  - `/verify-email` — 6-digit email verification OTP (`VerifyOtpForm`).
  - `/auth-error` — Recoverable authentication error states (`AuthErrorCard`) supporting `invalid-credentials`, `expired-otp`, `oauth-cancelled`, `access-pending`, and `account-locked`.
- **Navigation Updated:** `NAV_AUTH_LINKS.requestAccess` and `FOOTER_COLUMNS` in `src/constants/nav.constant.ts` now point `Request access` to `/request-access`.

### Business Onboarding (`/onboarding`)
- **Entry:** `src/app/(onboarding)/onboarding/page.tsx` with dedicated forest header (`BrandLogo tone="dark"`) and two-column responsive layout.
- **Wizard (`src/components/onboarding/`):** `OnboardingWizard`, `OnboardingProgress`, `OnboardingPreview` (live dark-forest workspace & profit preview), and 7 modular step components (`WorkspaceSetupStep`, `BusinessProfileStep`, `CategoryGoalsStep`, `CurrencyBudgetStep`, `DataSourcesStep`, `WorkspaceModeStep`, `OnboardingCompleteStep`).
- **Features:** Per-step Zod validation (`src/validators/onboarding.validator.ts`), `BDT`/`USD`/`GBP`/`EUR` currency & budget tiers, non-forced CSV import preview or optional platform toggles (`Meta Ads`, `WhatsApp Business`, `Google Ads`, `Shopify`, `WooCommerce`, `Steadfast`, `Pathao`, `RedX`), demo vs. clean workspace mode, and completion summary routing to `/dashboard`.

### Reusable Dashboard Shell & Executive Overview (`(dashboard)`)
- **Layout & Entry:** `src/app/(dashboard)/layout.tsx` and `src/app/(dashboard)/dashboard/page.tsx`.
- **Shell Components (`src/components/dashboard/shell/`):** `DashboardShell`, `DashboardSidebar`, `WorkspaceSwitcher`, `SidebarNavGroup`, `DashboardHeader`, `DashboardCommandMenu` (`⌘K`), `NotificationsMenu`, `UserMenu`, `DashboardPageHeader`, `DashboardContent`.
- **Overview Components (`src/components/dashboard/overview/`):** `OverviewDashboard`, `OverviewFilterBar`, `OverviewKpiGrid`, `ContributionProfitHeroCard`, `RevenueProfitChart`, `VerificationFunnelCard`, `CampaignComparisonCard`, `AiGrowthInsightCard`, `ProductProfitabilityCard`, `RecentOutcomesCard`, `IntegrationHealthCard`.
- **Features:** Expanded & icon-collapsed sidebar (`⌘B`) + mobile `Sheet` drawer, grouped & nested navigation, `BDT` demo workspace switcher, interactive date-range (`7d` / `30d` / `90d`) and data-source filters, asymmetric V2 KPI layout featuring a dark-forest `ContributionProfitHeroCard` with sparkline + 3 white supporting cards (`Verified Revenue`, `Advertising Spend`, `Verified Outcomes`), Recharts `ComposedChart` (Placed vs. Verified bars + Contribution Profit trend line), 4-stage order verification funnel, campaign & product profitability tables with brand icons, soft-mint `AiGrowthInsightCard` with `"Demo Insight"` badge, recent verified outcomes ledger, and integration freshness + missing evidence warnings.

### AI Copilot (`(dashboard)/dashboard/copilot`)
- **Entry:** `src/app/(dashboard)/dashboard/copilot/page.tsx` inside `DashboardShell`.
- **Components (`src/components/dashboard/copilot/`):** `CopilotWorkspace`, `CopilotHistorySidebar`, `CopilotThreadPanel`, `CopilotMessageCard`, `CopilotComposer`, `CopilotEvidencePanel`, `CopilotActionDraftCard`.
- **Features:** 3-column evidence-cited decision workspace (desktop) with responsive `Sheet` drawers (mobile/tablet), searchable briefing history grouped by timeframe, context scope bar (`Meta Ads`, `Steadfast COD`, `Pathao Courier`, `Shopify Store`, `COGS Rules v2.4`), structured AI briefings with `BDT` metric callouts, clickable source citation chips, explicit confidence & limitation notes, interactive prototype prompt presets & simulated responses, and human-in-the-loop Approval Gate (`Approve Draft (Prototype)` / `Hold` / `Dismiss`).

### Products Catalog (`(dashboard)/dashboard/products`)
- **Entry:** `src/app/(dashboard)/dashboard/products/page.tsx` inside `DashboardShell`.
- **Components (`src/components/dashboard/products/`):** `ProductsWorkspace`, `ProductsSyncBar`, `ProductsKpiStrip`, `ProductsToolbar`, `ProductsTable`, `ProductsMobileList`, `ProductsEmptyState`, `ProductDetailSheet`, `ProductSyncDialog`.
- **Features:** Storefront-synced catalog (`Shopify` / `WooCommerce` primary-source strip + `CSV Import`), 4 BDT KPI cards, search + status tabs + source/category filters, responsive table/mobile cards with pagination (`5` per page) and empty state, interactive `ProductDetailSheet` with live simulated COGS editor, courier delivery/RTO breakdown (`Steadfast`, `Pathao`, `RedX`), and simulated storefront sync / CSV COGS import dialogs.

### Orders (`/dashboard/orders`)
- **Entry:** `src/app/(dashboard)/dashboard/orders/page.tsx`; components in `src/components/dashboard/orders/`, with fictional orders linked to the verification ledger in `src/mocks/orders.mock.ts`.
- **Features:** Compact order summaries, fulfillment tabs, search, channel, courier, payment and date filters, sorting, table density, shared tabs and filters, responsive mobile order cards, pagination, and a responsive detail sheet with COD and evidence history. Import and export are explicitly unavailable in the static demo.

### Verification Ledger (`/dashboard/outcomes`)
- **Entry:** `src/app/(dashboard)/dashboard/outcomes/page.tsx`; components in `src/components/dashboard/outcomes/`, with fictional records in `src/mocks/outcomes.mock.ts`.
- **Features:** status summaries, search and filters, a responsive paginated ledger table, and an evidence inspection sheet with rule version, missing/conflicting evidence, attribution caveat, and audit history. Examples reuse Overview order references and values. Prototype only; no verification engine.

### Contracts & Verification Rules (`/dashboard/rules`)
- **Entry:** `src/app/(dashboard)/dashboard/rules/page.tsx`; focused components in `src/components/dashboard/rules/`, demo data in `src/mocks/rules.mock.ts`, and types in `src/types/rules.type.ts`.
- **Features:** contract and rule summaries, searchable status-filtered lists, illustrative contract details, four evidence templates, and a condition builder with live previews and session-only draft/review actions. No contracts are executed, evidence evaluated, or approvals sent. The rule builder and contract detail panels adapt to small screens; dashboard navigation closes the mobile sidebar after following a link.

---

## 2. Key Decisions Made

1. **Visual Source of Truth:** Approved the implemented Landing and Platform aesthetic (dark forest `#101f19`, lime `#8ce383`, mint `#bdf3d8`, `Geist` + `Noto Sans Bengali`, editorial SaaS rhythm) over old Figma layouts.
2. **Mock Data Modularity:** Split Solutions mocks into `src/mocks/solutions.mock.ts` (195 lines) and `src/mocks/solutions-ledger.mock.ts` (79 lines) to strictly honor the 250-line file cap.
3. **Zero Extra Dependencies for Mini Charts:** Built the Solutions outcome breakdown bar using semantic CSS/Tailwind tokens (`bg-emerald`, `bg-lime`, `bg-destructive/80`) instead of adding a charting library prematurely.
4. **Known Minor Items:**
   - `ProblemSection` (`src/components/main/home/problem-section.tsx`) and `PlatformHeroSection` both use `id="platform"` on their respective pages; left untouched per "do not redesign Landing or Platform" rule.
   - Authentication routes are prototype interfaces only; they do not perform real authentication.

---

## 3. Verification Status

- `npm run typecheck` (`tsc --noEmit`): Passed.
- `npm run lint` (`vinext lint` / `oxlint`): Passed (0 warnings, 0 errors across 69 files).
- `npm run build` (`vite build`): Passed (`/` , `/platform`, `/solutions` bundled for Cloudflare Workers).
- **Note:** Automated Chrome DevTools inspection was not executed in the last session because Chrome remote debugging (`DevToolsActivePort`) was unavailable; visually verify `/solutions` in a live browser when resuming.

---

## 4. Remaining Implementation Roadmap (Static Prototype)

4. **Campaigns & Attribution (`/dashboard/campaigns`):** Ad spend (`BDT`), reported vs. verified ROAS, contribution margin.
5. **Growth Studio (`/dashboard/growth-studio`):** Completed planning prototype; research, strategy, creative, and experiments use fictional content.
6. **Integrations and Settings:** Completed static prototypes; provider connections and account services remain planned.




## Dashboard consistency

Workspace selection is limited to the available Dhaka Thread dataset. Source filters show only matching records. Planned dashboard sections show an availability message.

### Unified Inbox (`/dashboard/inbox`)

The inbox provides a responsive conversation list, message thread, and customer context panel. Search, status and channel filters, assignment, resolution, drafts, local unsent replies, notes, and human takeover use session-only state with fictional data. No messages are transmitted and AI suggestions are prewritten.

### Campaigns (`/dashboard/campaigns`) — work in progress

The campaign route contains an initial 30-day comparison using the Overview's illustrative campaign figures, a searchable platform-filtered table with responsive mobile cards and shared pagination, a detail panel, and a validated draft review flow that resets when its review window closes. The requested trend, complete filtering and sorting, richer evidence and detail views, and the full draft experience remain to be implemented and visually verified. Import and publishing are unavailable.


### Profit Analytics (`/dashboard/analytics`)

The contribution report uses the Overview's 30-day weekly revenue and contribution totals. Its product, campaign, and variable-cost allocations are illustrative, not observed attribution; the sample includes an unprofitable segment. Filters, comparisons, tables, CSV export, and the client-only simulator operate on illustrative data. The cancelled/returned order panel explicitly retains the all-channel 30-day Overview scope. Excluded order value is not treated as a realized loss; contribution excludes fixed overhead, tax, and financing. Components live in `src/components/dashboard/analytics/`, allocations in `src/mocks/profit-analytics.mock.ts`, and calculations in `src/lib/profit-analytics.util.ts`.

### Growth Studio (`/dashboard/growth-studio`)

A responsive planning workspace with fictional market research, an editable strategy and review, creative concept preview, and an experiment draft. Changes are session-only; no research, publishing, generation, or experiments run. Components live in `src/components/dashboard/growth-studio/`, with initial plan data in `src/mocks/growth-studio.mock.ts`.

### Integrations (`/dashboard/integrations`)

The marketplace offers category and status filters, search, illustrative source health, simulated connection and disconnection states, and a seven-step CSV preview using a fixed fictional order sample. No provider access, file upload, synchronization, or import occurs. Components are in `src/components/dashboard/integrations/`, with data in `src/mocks/integrations.mock.ts`. Provider availability is illustrative and does not imply partnerships or approved access.

### Settings (`/dashboard/settings`)

The settings workspace provides personal, business, team, AI, security, and billing sections. Forms validate and retain changes while navigating within the dashboard, until reload or leaving the dashboard; theme customization is planned; account services, invitations, billing, and deletion are planned. Components are in `src/components/dashboard/settings/`, initial illustrative values in `src/mocks/settings.mock.ts`, and types in `src/types/settings.type.ts`.

## Restored frontend integration

The root launcher connects the Vinext UI to FastAPI over a same-origin development proxy. The standalone prototype remains accessible. The connected shell isolates the API view from the original sample layouts, and the sandbox session uses the server cookie. See the [connection guide](../../../docs/FRONTEND_CONNECTION.md) for the route matrix, tests and production prerequisites.
