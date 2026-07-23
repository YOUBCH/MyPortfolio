---
name: commit
description: This skill should be used when the user asks to "commit", "fai un commit", "committa le modifiche", or when changes in this repository (MyPortfolio) are ready to be saved to git history. Guides how to stage, verify, and write commit messages consistent with this project's history.
version: 1.0.0
---

# Commit (MyPortfolio)

## Before committing

1. Run `git status` to see everything that changed, staged or not.
2. Run `git diff` (and `git diff --staged` if something is already staged) to review the actual changes.
3. Sanity-check the build compiles: `npm run build`. This is the only safety net in this repo — there is no separate lint script and no test files currently exist, so a clean build is the bar to clear before committing TypeScript/JSX changes.
4. Stage only the files relevant to the change by name (`git add path/to/file`). Never use `git add -A` / `git add .` blindly — double-check `git status` first, especially since `build/`, `node_modules/`, and `.env*.local` are gitignored but stray local files can still show up as untracked.

## Commit message style

This repo's history (`git log`) uses short, lowercase, no-prefix messages — no Conventional Commits (`feat:`, `fix:`) prefixes are used here. Match that style:

- Lowercase, imperative or short noun-phrase, no trailing period.
- One line, no body, unless the change genuinely needs more explanation.
- Describes *what changed* at a glance, not implementation detail.

Examples straight from this project's history: `experiences update`, `bug fixing`, `update icon`, `code cleaning`, `restyling complete`, `fixed header style on mobile view`, `added new experience`.

## Creating the commit

- Only commit when the user explicitly asks for it.
- Create a new commit — do not amend existing commits unless the user explicitly asks for `--amend`.
- Never use `--no-verify` or skip hooks.
- After committing, run `git status` to confirm a clean tree and report the resulting commit hash/message back to the user.
