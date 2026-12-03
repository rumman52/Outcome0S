# 08 — State Management

## State Hierarchy

Choose the simplest mechanism that works:

1. **Local component state** (`useState`, `useReducer`) — default for UI state.
2. **Composition and props** — lift state to the nearest common parent when siblings share it.
3. **Zustand (`src/stores/<name>.store.ts`)** — optional dependency; install and use **only** when state genuinely needs to be shared across multiple decoupled components/routes.

## Rules

- Store state and action types live in `src/types/<name>.type.ts`, never inline inside store files.
- One focused store per client domain (e.g., `src/stores/dashboard-filter.store.ts`).
- Never use Zustand as a replacement for a future database, backend cache, or server-state manager.
- Avoid unnecessary `useEffect` synchronization between props and state.
