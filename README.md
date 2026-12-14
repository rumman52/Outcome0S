# OutcomeOS

OutcomeOS is an emerging global, multi-tenant outcome verification and performance billing platform. Its goal is to connect customer journeys to trusted business evidence, determine whether contracted outcomes occurred, calculate exact fees, manage disputes and credits, and deliver consent-aware conversion postbacks.

The repository is being incrementally transformed from a country-specific deterministic demo. The legacy journey remains sandbox-only while global domain and PostgreSQL foundations replace it. No real advertising, messaging, commerce, payment, identity, fulfilment or hosted-AI provider is currently connected, and this repository is not yet production-ready.

## Run the restored frontend and API

Use Node 24, npm 11, pnpm 10.14, Python 3.12, uv and Make. From the repository root, run the following commands.

```sh
make setup
make dev
```

Open [the local sign-in page](http://127.0.0.1:3000/login) and choose **Open sandbox workspace**. Approve the seeded order in Unified Inbox, inspect Orders, then open the Verification Ledger and verify the lead. Delivery and COD settlement still require signed evidence. Reloading reads the saved sandbox. Ctrl+C stops both processes.

| Path | Responsibility |
| --- | --- |
| `apps/frontend` | Primary Vinext UI. Its npm lockfile is independent of the pnpm workspace. |
| `apps/api` | FastAPI, database migrations, domain logic and worker code managed by uv. |
| `apps/web` | Imported Next.js application and shared Playwright installation. Run separately with `make dev-web`. |
| `apps/legacy-frontend` | Preserved original scaffold. It is excluded from the normal build. |
| `packages/contracts` | Shared TypeScript contracts. |

The [connection guide](docs/FRONTEND_CONNECTION.md) covers PostgreSQL, authentication, environment variables and verification. The [historical recovery record](docs/FRONTEND_RECOVERY.md) identifies the original snapshots.

## PostgreSQL development

Use a local database and configure the integration keyring before starting the management API. Copy the example only when no local configuration exists.

```sh
test -f .env || cp .env.example .env
make infra-up
# Wait for PostgreSQL to report healthy.
make migrate
make dev-workspace
# Start the worker separately when needed.
make dev-worker
```

The PostgreSQL workspace requires an authenticated gateway for protected reads. The separate `make seed` command resets the local JSON demo only.

## Commands

`make setup`, `make install`, `make dev`, `make dev-web`, `make dev-api`, `make dev-worker`, `make lint`, `make typecheck`, `make test`, `make test-integration`, `make e2e`, `make build`, `make migrations-check`, `make migrate`, `make seed`, `make verify`, `make infra-up`, and `make infra-down` are the canonical command surface.

Run `make verify` before proposing changes. The browser tests start their own services. The integration tests require disposable PostgreSQL and S3 infrastructure.

See the execution plan in `docs/superpowers/plans/2026-08-08-outcomeos-global-platform.md` and the evidence-based status in `docs/IMPLEMENTATION_STATUS.md`. The genuine pnpm lockfile passes frozen installation. The Python lockfile is checked in under `apps/api`.

## Secure provider-neutral ingress

Milestone 2 Part 2 defines tenant-managed integration endpoints and signed public event ingestion. It is not a live-provider integration or production certification.
