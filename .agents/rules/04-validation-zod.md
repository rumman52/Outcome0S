# 04 — Client-Side Validation (Zod)

- During the static frontend prototype phase, Zod is **optional** and should only be installed/used when complex client-side form validation requires it.
- Keep client validation schemas in `src/validators/<name>.validator.ts`.
- Use `.pipe()` to chain transformations and refinements cleanly instead of packing multiple checks into one `.refine()`.
- Keep validation error messages short, specific, and user-friendly (never generic `"Invalid input"`).
- Infer form input types with `z.infer<typeof schema>` or align them with `src/types/<name>.type.ts`.
- Surface the first flattened field/form error cleanly in the UI.
- Do not write server-side validation, API route param parsing, or Server Action validation during the current phase.
