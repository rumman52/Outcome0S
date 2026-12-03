# 02 — Naming Conventions

## Files & Folders

- Use `kebab-case` for ordinary filenames and folders: `dashboard-header.tsx`, `profit-summary.tsx`, `campaign-table.tsx`, `business-onboarding.tsx`.
- Type-folder files use `<name>.<singular-type>.ts`:
  - `types/business.type.ts`, `types/dashboard.type.ts`, `types/campaign.type.ts`
  - `stores/dashboard.store.ts`
  - `validators/business.validator.ts`
  - `constants/navigation.constant.ts`
  - `mocks/campaign.mock.ts`
  - `lib/currency.util.ts`
- Hooks use the `use-` prefix and descriptive kebab-case filenames: `use-mobile.ts`, `use-sidebar.ts`, `use-date-range.ts`.
- Framework special files keep required App Router names: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`.

## Symbol Naming

| Item | Convention | Example |
|---|---|---|
| React components | PascalCase | `DashboardHeader`, `ProfitSummary` |
| Hooks | camelCase, `use` prefix | `useMobile`, `useDateRange` |
| Variables & functions | camelCase | `formatBdtAmount`, `selectedRange` |
| Types | PascalCase | `CampaignMetric`, `DashboardHeaderProps` |
| Zustand stores | camelCase, `use` prefix + `Store` | `useDashboardStore` |
| Constants | UPPER_SNAKE_CASE | `DEFAULT_CURRENCY`, `NAV_ITEMS` |
| Zod schemas | camelCase, `Schema` suffix | `onboardingFormSchema` |
| Type guards | camelCase, `is` prefix | `isCampaignMetric`, `isOrderRecord` |
