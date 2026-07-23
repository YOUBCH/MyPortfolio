---
name: code-review
description: This skill should be used when the user asks to "review this code", "review the diff", "fai una code review", "controlla le modifiche", or before opening a PR on the MyPortfolio repo. Checks changes against this project's specific architecture and conventions (see CLAUDE.md).
version: 1.0.0
---

# Code Review (MyPortfolio)

Review the diff (`git diff`, or `git diff master...HEAD` for a full branch) against this project's actual conventions — this is a small CRA + TypeScript personal portfolio site, not a large app, so flag over-engineering as readily as bugs.

## Correctness checks

1. **Build passes**: `npm run build` must succeed with no TypeScript errors (`tsconfig.json` has `"strict": true`).
2. **No unused new dependencies**: this repo already carries unused deps (`react-redux`, `redux`, `react-router-dom` are installed but not used anywhere in `src`) — don't add another dependency for something a plain component/CSS/hook can already do, and don't quietly start using one of those unused deps without flagging it to the user first (routing/state-management is an architectural decision, not a drive-by addition).
3. **Anchor navigation still works**: the page has no router — sections are plain anchors (`#hero`, `#experience`, etc., wired in `Header.tsx` and section `id`s in `Main.tsx`). Verify id/href pairs still match if a section was renamed or reordered.

## Convention checks

4. **Component pairing**: each component lives in `src/components/<name>/` with a co-located `<Name>.tsx` + `<Name>.css`. New components should follow this, not stray `.tsx` files loose in `src/components/`.
5. **Imperative DOM style is intentional in some places**: `Header.tsx` (entrance animation, hamburger menu) and `Experience.tsx` (active-tab switching) use direct `document.querySelector`/class-toggling instead of React state. This is existing, accepted style in those two files — don't rewrite it to hooks/state as a side effect of an unrelated change; if converting it is the point of the change, call that out explicitly since it's a deliberate refactor, not a fix.
6. **Content is inline**: job history, links, and copy are hardcoded in JSX (mainly `Experience.tsx`, `Header.tsx`). Adding a data file/config layer is a real architectural change — treat it as one, don't do it incidentally.
7. **No test suite exists**: don't ask for "add a test for this" as a blocking comment; if the user is deliberately introducing testing, that's a separate, larger decision.

## UI/visual checks

8. For any change touching `.css` files or layout (`Header.tsx`, `Main.tsx`, `Hero`, `Experience`): confirm mobile/responsive behavior was actually checked (`npm start` + resize / device toolbar), not just desktop. Mention this in the review if it wasn't verified — the header's hamburger menu is the most likely regression point.
9. Check that any new external links use `target="_blank"` consistent with existing ones (e.g. `WorkCard.tsx`, `Header.tsx` socials).

## Output

Report findings ranked by severity (correctness/build-breaking first, then convention drift, then nit-level). If nothing survives review, say so plainly instead of inventing nitpicks.
