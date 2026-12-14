---
name: figma-to-outcomeos
description: Implement or update OutcomeOS React/vinext UI screens and components from a Figma link while strictly enforcing all OutcomeOS rules, shadcn/ui conventions, semantic tokens, performance/accessibility skills, and verification checks. Use whenever the user shares a Figma URL or asks to build UI from Figma.
---

# Figma to OutcomeOS

Follow every step below in order. If any instruction here conflicts with `.agents/rules/`, **`.agents/rules/` win**.

## 1. Load Project Context & Companion Skills

Before reading Figma or writing code:

1. Read [AGENTS.md](../../../AGENTS.md) and all active files in [`.agents/rules/`](../../rules/).
2. Read [components.json](../../../components.json) (`base: "base"`, `style: "base-nova"`, `iconLibrary: "lucide"`) and [src/app/globals.css](../../../src/app/globals.css).
3. Load companion project skills as needed:
   - [shadcn](../shadcn/SKILL.md) — Base UI primitives (`render`, `Select items`, `FieldGroup` + `Field`, `data-icon`), CLI usage (`npx shadcn@latest add`).
   - [frontend-design](../frontend-design/SKILL.md) — visual hierarchy, spacing, typography craft (never override OutcomeOS semantic tokens).
   - [vercel-react-best-practices](../vercel-react-best-practices/SKILL.md) — server/client boundaries, bundle/render hygiene.
   - [web-perf](../web-perf/SKILL.md) & [codebase-design](../codebase-design/SKILL.md) — responsive asset performance and clean module interfaces.

## 2. Inspect the Figma Design

1. Load the `figma-design-to-code` skill guidance first (pass `skillNames: "figma-design-to-code"` when calling `get_design_context`).
2. Extract the Figma `fileKey` and `nodeId` (`6-6` -> `6:6`) from the user's Figma URL.
3. Inspect the target node with the `figma_figma` MCP tools:
   - `get_metadata` for large frames to identify child section node IDs (`Navigation`, `Hero`, etc.).
   - `get_design_context` (with screenshot enabled) for exact high-fidelity layout, typography, tokens, and assets of each target section.
   - `get_variable_defs` or `get_screenshot` when needed to double-check tokens or visual details.
4. Extract:
   - Layout hierarchy, grid/flex structure, spacing, and mobile/tablet/desktop breakpoints.
   - Typography roles (`font-sans`, `font-mono`, Bangla `Noto Sans Bengali`), border radii, and surfaces.
   - Interactive states (default, hover, focus, active, disabled, loading, empty, error) and design comments.
5. If the Figma node is inaccessible or missing responsive/error states, report the gap instead of guessing.

## 3. Map Tokens & `shadcn/ui` Primitives

- **Semantic tokens, `rem` & `.container`:** Map colors and surfaces to CSS variables in `src/app/globals.css` (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `bg-primary` `#17251E` for primary buttons, `border-border`). Use the global `.container` utility instead of repeating `max-w-*` wrappers, and prefer `rem` units (or Tailwind scale utilities) over hardcoded `px` values. Never hardcode repeated hex values in components. Update `src/app/globals.css` only for genuinely shared semantic tokens.
- **Check `shadcn/ui` first:** Install missing primitives via `npx shadcn@latest add <component>` before writing custom interactive controls.
- **Icons, `Image`, `Link` & layout utilities:** Use `lucide-react` icons only, and always use `next/image` (`Image`) and `next/link` (`Link`) instead of raw `<img>` or `<a>` tags. Use `flex` / `grid` with `gap-*` (no `space-y-*` / `space-x-*`) and `size-*` when width equals height.

## 4. Implement Under Mandatory Clean-Code Rules (A-to-Z)

Enforce these rules on every created or edited file:

- **Phase compliance (AetherMind 2026):** Static frontend only. No backend services, Server Actions with business logic, functional API routes, DB schemas, auth logic, LLM calls, or fake `fetch` requests.
- **Folder placement:**
  - `src/types/<domain>.type.ts` — ALL domain types, mock types, component prop types, and `is` type guards. Never declare component prop types inside component files.
  - `src/mocks/<domain>.mock.ts` — Clearly labeled static demo data (`BDT` currency for Bangladeshi demos). Keep mock data out of UI files.
  - `src/constants/<domain>.constant.ts` — Shared static options, nav items, and thresholds.
  - `src/validators/<domain>.validator.ts` — Client-side Zod `.pipe()` schemas only when complex form validation requires Zod.
  - `src/stores/<domain>.store.ts` — Client state only when shared across decoupled components (prefer local state -> props first).
  - `src/components/shared/common/<kebab-case>.tsx` — Cross-route shared components (`Navbar`, `BrandLogo`, `DesktopNavLinks`, `MobileNavLinks`).
  - `src/components/{main,auth,dashboard}/<page>/<kebab-case>.tsx` — Small, user-friendly page/feature components grouped by domain (`main/home/hero-section.tsx`, etc.).
  - `src/app/(main|auth|dashboard)/.../page.tsx` — Thin route entry composing components.
- **250-line maximum:** No hand-written file may exceed **250 physical lines**. Split large layouts into cohesive child component files.
- **One component per file:** Never define nested React components or multiple independent components in one hand-written file.
- **Named `function` exports:** Use `export function ComponentName(...) { ... }` everywhere (`export default` only on App Router special files like `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`).
- **Strict `@/` imports:** Never use `../` or `../../` traversal imports inside `src/`. Use `import type` for type-only imports.
- **Strict TypeScript:** Use `type` by default (`interface` only for `extends`), no `any`, no `@ts-ignore`, prefer `unknown` + `is` guards.
- **Deepest `"use client"` leaf:** Keep pages and layout wrappers server-compatible; add `"use client"` only on interactive leaf components.
- **WCAG 2.2 AA & responsive:** Semantic HTML landmarks, explicit form labels, keyboard navigation, visible focus rings, accessible dialogs/menus, and mobile-first layouts.

## 5. Verify Before Finishing

1. Run all required checks:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
2. Verify line counts (`<= 250` lines) and confirm zero `../` imports or inline component prop types in `src/`.
3. If a local dev server is running, inspect the rendered UI in Chrome DevTools at desktop and mobile viewports against the Figma frame and fix any visual/contrast/layout discrepancies.
4. Do not create tracking docs referencing Figma URLs inside the repository.
