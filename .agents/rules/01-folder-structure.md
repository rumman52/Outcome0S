# 01 — Folder Structure

Group application source files by **type** under `src/`. Do not create a duplicate root-level `app/` directory or empty placeholder folders.

```text
src/
├── app/                        # vinext App Router pages, layouts, and globals.css
│   ├── (marketing)/
│   ├── (auth)/
│   ├── (dashboard)/
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/                     # shadcn/ui primitives (generated)
│   └── shared/                 # Feature/section components — one component per file
│       ├── common/
│       ├── marketing/
│       ├── auth/
│       ├── onboarding/
│       └── dashboard/
│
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
- Backend `services/` or backend `actions/`
- Functional `app/api/` routes
- Backend authentication, runtime AI agent, queue, or workflow directories

*(Note: `.agents/agents/` is an IDE agent-configuration directory, not application code.)*
