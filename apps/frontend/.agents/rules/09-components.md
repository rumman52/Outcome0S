# 09 — Components, UI & Accessibility

## Component Organization

- **`src/components/ui/`**: Generated `shadcn/ui` primitives (`button.tsx`, `card.tsx`, etc.). Compound primitive exports in one file are expected here.
- **`src/components/shared/`**: Cross-route shared components only (such as `common/` containing `Navbar`, `BrandLogo`, `DesktopNavLinks`, `MobileNavLinks`).
- **`src/components/{main,auth,dashboard}/`**: Feature/page components grouped cleanly by route group and page (e.g., `src/components/main/home/hero-section.tsx`) — never nested inside `shared/`.
- **One Component Per File**: Each hand-written component file must contain exactly **one** React component. Never define nested React components inside a parent component or multiple independent components in one file.
- **User-Friendly Naming**: Use natural, intuitive names (`HeroSection`, `Navbar`, `DesktopNavLinks`, `MobileNavLinks`) rather than verbose AI-sounding prefixes.
- **Maximum 250 Lines**: No hand-written component or source file may exceed **250 physical lines**. Split large sections into smaller single-responsibility files.
- **No Local Prop Types**: Import all component prop types from `@/types/<domain>.type`.
- **Named Function Exports**: Export hand-written components as `export function ComponentName(...) { ... }` (App Router special files like `page.tsx` and `layout.tsx` keep required `export default`).

## Server vs Client Boundaries

- Prefer server-compatible components by default.
- Place `"use client"` only on the deepest leaf component that requires hooks, event handlers, or browser APIs.
- Keep `page.tsx` route entries thin by composing components from `src/components/main/`, `src/components/auth/`, `src/components/dashboard/`, and `src/components/shared/common/`.
- Always use `next/image` (`Image`) and `next/link` (`Link`) instead of raw `<img>` or `<a>` elements. `vinext` provides built-in runtime shims, `vinext-env.d.ts` / `@vinext/types/next` declarations, and `tsconfig.json` `paths` mappings for `next/*` (do not install `next`, and do not import internal `vinext/shims/*` paths directly); keep `images: { unoptimized: true }` in `next.config.ts` during the static prototype phase so local assets in `public/` serve directly from `/` (e.g. `/logo/logo.png`, never `/public/logo/logo.png`).

## Mock Data & Prototype Rules

- Keep UI rendering separate from mock definitions in `src/mocks/`.
- Clearly label mock/demonstration data; use **BDT** formatting consistently for Bangladeshi business demos.
- Never make fake `fetch` calls to nonexistent API endpoints or pretend prototype actions perform real backend persistence.

## Design System & Accessibility (WCAG 2.2 AA)

- Use `shadcn/ui` primitives, Lucide icons, and centralized semantic CSS variables (`bg-background`, `text-foreground`, `bg-primary` `#17251E` for primary buttons, `border-border`) — never hardcode repeated design tokens across components.
- Use the shared `.container` utility in `src/app/globals.css` (`max-width: 70rem`) instead of repeating `max-w-*` wrappers across sections, and use `rem` units (or Tailwind scales) instead of hardcoded `px` values.
- Enforce semantic HTML, explicit form labels, keyboard navigation, visible focus indicators, accessible dialogs/menus, proper ARIA attributes, responsive layouts, and explicit loading/empty/error/disabled states.
- Keep static option lists, mode configs, and mock datasets in `src/constants/` or `src/mocks/`, and extract reusable pure helpers into `src/lib/` instead of defining them inside component files.
