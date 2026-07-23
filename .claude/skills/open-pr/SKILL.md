---
name: open-pr
description: This skill should be used when the user asks to "open a PR", "apri una PR", "create a pull request", "crea una pull request", or wants to push a feature branch for review on the MyPortfolio repo (github.com/YOUBCH/MyPortfolio). Guides branch naming, pushing, and PR creation for this repo.
version: 1.0.0
---

# Opening a Pull Request (MyPortfolio)

## Context specific to this repo

- Remote: `github.com/YOUBCH/MyPortfolio`. Base branch for PRs is **`master`**.
- **Never** open a PR against or push feature work to `gh-pages` — that branch is a generated deploy artifact managed exclusively by `npm run deploy` (the `gh-pages` npm package publishes the `build/` output there). Treat it as read-only from a source-code perspective.
- History so far is almost entirely direct commits to `master` (no prior PR workflow), so there's no existing branch-naming convention to match — use a short, descriptive kebab-case name prefixed by intent, e.g. `fix/mobile-header-menu`, `feat/contact-form-validation`.

## Steps

1. Confirm the working tree is clean or that all intended changes are committed (`git status`, `git log`). If there are uncommitted changes, use the [[commit]] skill first.
2. Check the current branch and whether it tracks a remote:
   - `git branch --show-current`
   - `git status -sb`
3. If still on `master`, create a feature branch off the latest `master` before pushing: `git checkout -b <branch-name>`.
4. Push with upstream tracking: `git push -u origin <branch-name>`.
5. Review the full diff against `master` (not just the latest commit) to write an accurate PR description: `git diff master...HEAD` and `git log master..HEAD --oneline`.
6. Create the PR with `gh pr create`, matching this repo's terse commit style for the title (short, lowercase-ish, descriptive) and using a HEREDOC for the body:

```bash
gh pr create --title "short description of the change" --body "$(cat <<'EOF'
## Summary
- bullet point(s) of what changed and why

## Test plan
- npm run build succeeds
- [manual check in browser, if UI-affecting]
EOF
)"
```

7. Since this project has no automated test suite, the test plan should call out manual verification: `npm start` and check the affected page section in the browser (especially responsive/mobile behavior for anything touching `Header.tsx`, `Main.css`, or other layout CSS).
8. Return the PR URL to the user. Do not merge or push to `master`/`gh-pages` unless explicitly asked.
