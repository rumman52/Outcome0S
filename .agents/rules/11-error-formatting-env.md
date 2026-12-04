# 11 — Code Quality, Formatting & Security

## File Size & Maintainability

- **250-Line Maximum:** Every hand-written file (components, hooks, stores, types, validators, utils, mocks, pages, stylesheets) must stay at or under **250 physical lines**. Do not compress formatting to evade the limit; split cohesive modules instead.
- Avoid magic numbers when a shared constant in `src/constants/` makes intent clear.
- Prefer `rem` units (or Tailwind scale utilities) instead of hardcoded `px` values in styles and component classes (except `1px` hairlines or `next/image` intrinsic numeric `width`/`height` attributes).
- Avoid unnecessary `useEffect`, excessive prop drilling, duplicate implementations, and premature optimization.
- Comments explain **why**, not **what**. Never leave dead code, commented-out blocks, or broken imports.

## Error States & Resilience

- Never swallow errors silently (`catch {}`).
- Provide clear UI loading, empty, error, and disabled states for client-side prototype interactions.

## Formatting & Linting

- Follow `.prettierrc` (`2-space` indentation, double quotes, semicolons, trailing commas on multiline structures, `80`-column print width) and `eslint.config.js` (`@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-config-prettier`).
- `.vscode/settings.json` enables Prettier format-on-save and `source.fixAll.eslint`.
- Remove all unused imports and variables; verify with `npm run format:check` (or `npm run format`), `npm run lint`, `npm run typecheck`, and `npm run build` before finishing work.

## Public Repository & Security Hygiene

- This repository is public. Never commit or expose `.env*`, `.dev.vars`, API keys, Cloudflare tokens, MCP credentials, or private keys.
- Never embed secrets or private tokens in client-side source files.
