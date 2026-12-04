# Git Branch Workflow

`main` is stable production; `development` is shared integration. Use `feat/*` for new pages and features, `fix/*` for fixes, `refactor/*` for refactoring, `chore/*` for maintenance, and `docs/*` for documentation.

Before implementing a new page or feature, inspect the current branch and working tree, check for the appropriate existing feature branch, fetch the remote state, and ensure the branch is based on current `development`. Create or reuse a descriptive feature branch. Never implement a new feature directly on `main` or `development`, or create its branch from an unrelated feature branch. Reuse the branch for related work; do not create branches for individual small components.

Do not switch branches if work could be overwritten or mixed. Stop and report unrelated uncommitted changes or a missing, divergent, or unsynchronizable `development`. Never discard work, use destructive Git commands, force-push, rewrite history, or change authors or timestamps. The team handles commits, pushes, pull requests, merges, and branch deletion manually in GitHub Desktop.

Report the current and base branches, changes and created/modified/deleted files, actual verification, a suggested conventional commit, and a suggested PR title and description targeting `development`.
