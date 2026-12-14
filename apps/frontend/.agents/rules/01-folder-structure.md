# 01 — Folder Structure

Group application source files by **type** under `src/`. Do not create a duplicate root-level `app/` directory or empty placeholder folders.

```text
src/
├── app/                        # vinext App Router pages, layouts, and globals.css
│   ├── (main)/                 # Public landing and main pages
│   ├── (auth)/                 # Authentication pages (create when implementing)
│   ├── (onboarding)/           # Guided workspace onboarding wizard
│   ├── (dashboard)/            # Dashboard pages (create when implementing)
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/                     # shadcn/ui primitives (generated)
│   ├── shared/                 # Truly cross-route shared components only
│   │   └── common/             # Navbar, BrandLogo, DesktopNavLinks, MobileNavLinks
│   ├── main/                   # Public/main page components grouped by page (e.g., main/home/)
│   ├── auth/                   # Auth feature components (create when implementing)
│   ├── onboarding/             # Guided onboarding wizard components
│   └── dashboard/              # Dashboard feature components (create when implementing)
│
├── actions/                    # Prototype-only form flow and validation; no API calls or persistence
├── hooks/                      # Reusable React hooks (use-*.ts)
├── stores/                     # Client-side Zustand stores (<name>.store.ts), only when needed
├── types/                      # Centralized types & component prop types (<name>.type.ts)
├── validators/                 # Client-side Zod form schemas (<name>.validator.ts), when needed
├── constants/                  # Static config, navigation, shared constants (<name>.constant.ts)
├── mocks/                      # Clearly labeled mock demo data (<name>.mock.ts)
└── lib/                        # Generic frontend utilities (utils.ts, currency.util.ts)
```

## Forbidden Directories (Current Frontend-Only Phase)

Do **not** create or scaffold:

- `db/`, `database/`, `schema/`, `migrations/`, `repositories/`
- Backend `services/` or backend business logic
- Functional `app/api/` routes
- Backend authentication, runtime AI agent, queue, or workflow directories

*(Note: `.agents/agents/` is an IDE agent-configuration directory, not application code.)*

`src/actions/` may contain prototype-only form flow and validation, including existing simulated Server Actions. Do not make API calls, implement real authentication or persistence, or add backend business logic.
