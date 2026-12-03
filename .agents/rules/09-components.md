# 09 — Components, UI & Accessibility

## Component Organization

- **`src/components/ui/`**: Generated `shadcn/ui` primitives (`button.tsx`, `card.tsx`, etc.). Compound primitive exports in one file are expected here.
- **`src/components/shared/`**: Hand-written OutcomeOS components grouped by domain (`common/`, `marketing/`, `auth/`, `onboarding/`, `dashboard/`).
- **One Component Per File**: Each hand-written component file must contain exactly **one** React component. Never define nested React components inside a parent component or multiple independent components in one file.
- **Maximum 250 Lines**: No hand-written component or source file may exceed **250 physical lines**. Split large sections into smaller single-responsibility files.
- **No Local Prop Types**: Import all component prop types from `@/types/<domain>.type`.
- **Named Function Exports**: Export hand-written components as `export function ComponentName(...) { ... }` (App Router special files like `page.tsx` and `layout.tsx` keep required `export default`).

## Server vs Client Boundaries

- Prefer server-compatible components by default.
- Place `"use client"` only on the deepest leaf component that requires hooks, event handlers, or browser APIs.
- Keep `page.tsx` route entries thin by composing components from `src/components/shared/`.

## Mock Data & Prototype Rules

- Keep UI rendering separate from mock definitions in `src/mocks/`.
- Clearly label mock/demonstration data; use **BDT** formatting consistently for Bangladeshi business demos.
- Never make fake `fetch` calls to nonexistent API endpoints or pretend prototype actions perform real backend persistence.

## Design System & Accessibility (WCAG 2.2 AA)

- Use `shadcn/ui` primitives, Lucide icons, and centralized semantic CSS variables (`bg-background`, `text-foreground`, `bg-primary`, `border-border`) — never hardcode repeated design tokens across components.
- Enforce semantic HTML, explicit form labels, keyboard navigation, visible focus indicators, accessible dialogs/menus, proper ARIA attributes, responsive layouts, and explicit loading/empty/error/disabled states.
