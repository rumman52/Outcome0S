# 10 — Imports & Exports

## Exports

- Use **named exports** everywhere (`export function DashboardHeader() { ... }`).
- **Framework exception:** App Router special files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`) use `export default` as required by `vinext` / Next.js.
- Never mix default and named exports in ordinary non-framework files.

## Imports & Path Aliases

- Always use the `@/` path alias (configured to `./src/*`) for imports between application source files.
- **Never** use `../` or `../../` traversal imports in `src/` source files.
- External packages use normal package imports (`import { Button } from "@/components/ui/button"`, `import { ArrowRight } from "lucide-react"`).
- Tooling configuration files at the repository root (`vite.config.ts`, `cloudflare.config.ts`, etc.) may use relative imports where aliases are unsupported.

```ts
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/components/dashboard/overview/dashboard-header";

import type { DashboardHeaderProps } from "@/types/dashboard.type";
```

## Import Order

1. External packages
2. `@/` internal value imports
3. `import type` imports
