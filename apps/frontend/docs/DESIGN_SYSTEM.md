# OutcomeOS — Design System

The implemented **Landing (`/`)**, **Platform (`/platform`)**, and **Solutions (`/solutions`)** pages are the visual source of truth. Old Figma files are used only for information architecture and user journeys, never as a visual template.

---

## 1. Color Palette & CSS Variables (`src/app/globals.css`)

Light-mode `:root` is active (`color-scheme: light`). Never hardcode repeated hex values in components; use Tailwind semantic utilities mapped in `@theme inline`.

### Core Brand & Surface Tokens

| Token | Value | Utility / Usage |
| --- | --- | --- |
| `--forest` | `#101f19` | `bg-forest` — Hero & dark editorial sections, navbar backdrop (`bg-forest/95`) |
| `--forest-deep` | `#0d1a15` | `bg-forest-deep` — Footer background |
| `--forest-surface` | `#142820` | `bg-forest-surface` — Dark cards, ledger frames, challenge/solution blocks |
| `--forest-elevated` | `#193328` | `bg-forest-elevated` — Elevated dark badges & hover states |
| `--pine` | `#335344` | `border-pine` — Borders & dividers on dark surfaces |
| `--light` | `#f6f9f5` | `bg-light` / `--background` — Page background & text on dark surfaces |
| `--ink` | `#17251e` | `text-ink` / `--foreground` / `--primary` — Body text & primary dark buttons |
| `--emerald` | `#087650` | `text-emerald` / `--ring` — Eyebrows on light, verified text, focus rings |
| `--green` | `#20b981` | `bg-green` / `--chart-3` — Positive chart accents |
| `--mint` | `#bdf3d8` | `text-mint` / `bg-mint` — Hero accent headline, dark-surface eyebrows, CTA band, `::selection` |
| `--mint-soft` | `#e1f6e8` | `bg-mint-soft` — Verified badge & step sequence chip background |
| `--lime` | `#8ce383` | `bg-lime` / `--accent` — Primary CTA button on dark (`variant="accent"`) |
| `--sage-border` | `#aec3b5` | `text-sage-border` — Secondary/muted copy on dark surfaces |

### Semantic & Status Tokens

- `--card`: `#ffffff`, `--secondary` / `--muted`: `#edf3ec`, `--muted-foreground`: `#52645a`, `--border` / `--input`: `#dce8de`, `--destructive`: `#9c3b38`.
- **Status Badges (`src/components/ui/badge.tsx`):**
  - `verified`: `#e1f6e8` bg / `#087650` fg
  - `pending`: `#fef3c7` bg / `#92400e` fg
  - `rejected`: `#fee2e2` bg / `#991b1b` fg
  - `neutral`: `#edf3ec` bg / `#52645a` fg
  - `sandbox`: `bg-forest text-light`
  - `elevated`: `bg-forest-elevated text-mint`

---

## 2. Typography (`src/app/layout.tsx`)

- **Fonts loaded via `next/font/google`:**
  - `Geist` (`--font-geist-sans`) -> `--font-sans` & `--font-heading`
  - `Geist_Mono` (`--font-geist-mono`) -> `--font-mono`
  - `Noto_Sans_Bengali` (`--font-bengali`) -> Bengali script fallback
- **Type Conventions:**
  - Hero `h1`: `font-heading font-semibold tracking-[-0.045em]` (or `-0.052em`), `text-4xl` to `lg:text-[4.5rem]` / `lg:text-[3.75rem]`.
  - Section `h2`: `font-heading font-semibold tracking-[-0.03em]`, `text-3xl` to `lg:text-[3.25rem]` (or `lg:text-[2.75rem]`).
  - Eyebrows: `text-[0.6875rem] leading-4 font-bold tracking-[0.1em] uppercase` (`text-mint` on dark, `text-emerald` on light).
  - Numeric KPIs, tables, and timestamps: `tabular-nums`.

---

## 3. Layout, Spacing & Component Conventions

- **Container:** Use the shared `.container` utility in `src/app/globals.css` (`max-width: 80rem`, `padding-inline: 1rem` -> `1.5rem` at `40rem` -> `2rem` at `64rem`).
- **Section Rhythm:** Alternating full-bleed bands (`bg-forest`, `bg-background`, `bg-card border-y border-border`, `bg-secondary`, `bg-mint` closing CTA, `bg-forest-deep` footer) with `py-16 lg:py-20`.
- **Radii & Borders:** `--radius: 0.75rem`; `Card` uses `rounded-[14px]` (`0.875rem`) with `border-border` and `shadow-none`; dark ledger frames use `rounded-[1.1875rem] border border-pine bg-forest-surface`; `Button` uses `rounded-lg` (`h-10` default, `h-12` `lg`).
- **Button Variants (`src/components/ui/button.tsx`):** `default` (ink), `accent` (lime), `outline`, `outline-dark` (pine border on forest), `secondary`, `ghost`, `destructive`, `link`.
- **Coding Guardrails:** Max 250 physical lines per hand-written file; 1 React component per file; named `function` exports (App Router `export default` exception); `@/` imports only; `next/link` and `next/image`; `"use client"` only on interactive leaf components.

---

## 4. Reusable Components Inventory

- **Shared Chrome (`src/components/shared/common/`):** `BrandLogo` (`tone="dark" | "light"`, renders `/logo/logo.png`), `Navbar`, `DesktopNavLinks`, `MobileNavLinks` (responsive `Sheet` drawer at `< 64rem`), `Footer`.
- **UI Primitives (`src/components/ui/`):** `badge`, `button`, `card`, `checkbox`, `dialog`, `dropdown-menu`, `dropdown-menu-items`, `field`, `input`, `label`, `select`, `separator`, `sheet`, `skeleton`, `switch`, `tabs`, `textarea`, `tooltip`.
- **Reusable Domain Patterns:**
  - `EvidenceLedger` (`src/components/main/home/evidence-ledger.tsx`) & `EvidenceStepRow` (`src/components/main/home/evidence-step-row.tsx`) — timeline/audit-trail card pattern.
  - `RequestAccessSection` (`src/components/main/home/request-access-section.tsx`) — reusable closing `bg-mint` CTA band accepting custom `copy`.
  - `IndustryPanel` (`src/components/main/solutions/industry-panel.tsx`) — KPI strip + evidence timeline + stacked outcome breakdown bar.



Dashboard pages use `DashboardContent` and `DashboardPageHeader` in `src/components/dashboard/shell/`; Overview, Copilot and Products in `src/components/dashboard/` provide the current dashboard visual reference. The verification ledger uses compact status summaries and an evidence inspection sheet.

- **Table pagination:** `TablePagination` in `src/components/shared/common/table-pagination.tsx` provides the shared responsive range and previous/next controls used by Products and the Verification Ledger.

- **Filter select:** `FilterSelect` in `src/components/shared/common/filter-select.tsx` composes the shared select primitive for compact dashboard filters.
