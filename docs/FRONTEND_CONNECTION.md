# Frontend and API connection

Use `make setup` once from the repository root. It installs the pnpm workspace, the uv project and the restored frontend from their separate lockfiles. Run one of these modes at a time.

| Command | Data and access |
| --- | --- |
| `make dev` or `pnpm dev` | Starts FastAPI and the restored Vinext UI on loopback. Sign in at [the sandbox](http://127.0.0.1:3000/login). No external accounts are needed. |
| `make dev-workspace` | Starts the same pair with PostgreSQL and demo authentication disabled. The database must be migrated. Management routes require the integration keyring and authorized requests. |
| `npm --prefix apps/frontend run dev` | Standalone Cloudflare prototype with the original login, onboarding and layouts. |
| `make dev-web` or `pnpm dev:imported` | The imported Next.js UI. Its sandbox expects a separately started API at `NEXT_PUBLIC_API_ORIGIN`. |

The launcher reads the API settings, rejects staging and production, and starts children with isolated mode flags. Export `FRONTEND_PORT` and `API_PORT` to change the defaults of 3000 and 8000. Both must be free and distinct. The frontend calls relative URLs. Its local Vite proxy forwards `/api/v1/` and `/ready` to FastAPI. Do not expose the development server externally.

## Route matrix

| UI path | Local sandbox | PostgreSQL workspace |
| --- | --- | --- |
| `/login` | Explicit demo sign-in with an HTTP-only cookie | Opens the workspace behind an identity gateway |
| `/dashboard` | Server-calculated contribution profit and fees, campaign spend and funnel counts | API and migration readiness |
| `/dashboard/analytics`, `/dashboard/campaigns` | Dashboard figures and spend | Preview |
| `/dashboard/inbox`, `/dashboard/copilot` | Conversation, proposed reply and human order approval | Preview |
| `/dashboard/orders`, `/dashboard/outcomes` | Orders, verification, missing evidence and ledger | Preview |
| `/dashboard/rules` | Contract versions | Contracts and outcome rules, first 50 of each |
| `/dashboard/integrations` | Preview | Authorized endpoint names, providers and status |

Other screens retain their original prototype behavior. **View sample layout** opens the preserved design. **Return to API data** fetches a fresh response. A failed request never automatically substitutes sample metrics.

## Session and data boundaries

- Sandbox sign-in and sign-out use `POST /api/v1/demo/sign-in` and `POST /api/v1/demo/sign-out`. The latter expires the browser cookie. The fixed local demo identity is unsuitable for deployed environments.
- Sandbox reads use `/api/v1/dashboard`, `/api/v1/conversations` and `/api/v1/evidence`. Approving the one seeded proposal posts to `/api/v1/ai/proposals/{id}/approve` with a stable per-conversation idempotency key. Verification posts to `/api/v1/leads/verify`. No reply is sent. Only signed provider evidence can move the journey through delivery and settlement.
- Export `OUTCOMEOS_DEMO_DB` to select a separate local JSON file. The store initializes it only if missing. Starting the UI never invokes reset or seed.
- A managed build uses `OUTCOMEOS_MODE=workspace npm --prefix apps/frontend run build`. Serve it behind an authenticated same-origin reverse proxy. Route `/ready` and the required API paths to FastAPI before serving UI assets. Exclude private responses from CDN caches. The deployable configuration cannot enable the local sandbox.
- Configure `DATABASE_URL`, `INTEGRATION_KEYRING` and `INTEGRATION_ACTIVE_KEY_ID` in the API environment. The gateway must authenticate each user, authorize their tenant and supply the existing server-side credentials for each request. The contracts and outcome-rules lists require the existing verified human administrator flow or a scoped `data:write` credential. The integration-endpoints list requires `integration:manage`. Never inject a shared administrator credential for anonymous requests. Keep keys out of browser variables, URLs and storage.
- An unconfigured management router returns 404. An unauthorized request returns 403. An unavailable or unmigrated database returns 503 at `/ready`. The gateway owns managed login and logout. Production identity, provider onboarding and deployment are separate work.

## Verification

Install Chromium once with `pnpm --filter @outcomeos/web exec playwright install chromium`. Run `make e2e-frontend` to launch an isolated sandbox on 5181 and 8181 using a unique temporary JSON path. The browser tests cover desktop and mobile, the Bangla conversation, approval, reload, evidence, sign-out, invalid responses and recovery.

Run `make verify` with the disposable test services used by CI. Integration tests migrate their test database down to base and back. Never use a shared database. The S3 tests require a test-only, encryption-enabled object store. CI pins the MinIO image by digest in the Compose file and supplies an isolated encryption key.
