# Frontend recovery

This additive recovery preserves the existing OutcomeOS monorepo and both pre-migration frontend snapshots. No files from the imported application are replaced.

- `apps/frontend/`: exact snapshot of the existing full Vinext/Cloudflare frontend from `development` (commit `0941ee0a239609f04c69df8ec6f43012548a5324`). It includes landing, auth, onboarding and dashboard UI, assets, project rules and its original npm lockfile.
- `apps/legacy-frontend/`: exact snapshot of the pre-migration main frontend scaffold (commit `e8339df7a5ae994fd25e136d7ccb35d6c3e52600`). Retained for recovery and reference.
- `apps/web/`, `apps/api/`, `packages/` and the root pnpm workspace: existing imported code, unchanged.

To develop the full recovered frontend independently, use Node/npm versions in its README and run:

```sh
cd apps/frontend
npm ci
npm run dev
```

Its existing validation commands are `npm run typecheck`, `npm run lint` and `npm run build`. Do not deploy the legacy scaffold over the full frontend: the two original Cloudflare configurations may target the same worker. The frontend remains a static prototype as described in its own project instructions; backend wiring, CI validation and deployment configuration are separate tasks. If a hosting project previously built from the repository root, review its root-directory setting before a deployment (full frontend: `apps/frontend`).
