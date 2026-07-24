---
name: code-review
description: This skill should be used when the user asks to "review this code", "review the diff", "fai una code review", "controlla le modifiche", or before opening a PR on the MyPortfolio repo. Checks changes against this project's specific architecture and conventions (see CLAUDE.md).
version: 1.1.0
---

# Code Review (MyPortfolio)

Review the diff (`git diff`, or `git diff master...HEAD` for a full branch) against this project's actual conventions — this is a small CRA + TypeScript personal portfolio site, not a large app, so flag over-engineering as readily as bugs.

## Correctness checks

1. **Build passes**: `npm run build` must succeed with no TypeScript errors (`tsconfig.json` has `"strict": true`).
2. **No unused new dependencies**: the 2026 redesign removed the previously-unused `react-redux`/`redux`/`react-router-dom` (and `three`/`@react-three/*`/fortawesome) — don't add a dependency for something a plain component/CSS/hook can already do, and treat re-adding routing/state-management as an architectural decision, not a drive-by addition. Toolchain versions are pinned deliberately (see CLAUDE.md "Toolchain version pinning") — flag any dependency bump that fights those pins.
3. **Anchor navigation still works**: the page has no router — sections are plain anchors (`#hero`, `#experience`, etc., wired in `Header.tsx` and section `id`s in `Main.tsx`). Verify id/href pairs still match if a section was renamed or reordered.

## Convention checks

4. **Component pairing**: each component lives in `src/components/<name>/` with a co-located `<Name>.tsx` + `<Name>.css`. New components should follow this, not stray `.tsx` files loose in `src/components/`.
5. **Animation is declarative**: the redesign removed all imperative DOM manipulation — flag any new `document.querySelector` + inline `style`/class mutation as a regression. Entrance/interaction animation should use `motion.*` + the shared variants in `src/animations/variants.ts`, and every animated component should gate its motion on `usePrefersReducedMotion`.
6. **Content lives in the data + i18n layers**: job history and skill copy come from `src/data/experience.ts` / `src/data/skills.ts` plus the `src/locales/{en,it}/translation.json` files, not hardcoded JSX. Flag new user-facing strings hardcoded in components, and confirm any new key was added to **both** locale files (a key present in only one language is a bug). Icons in `src/data/skillIcons.tsx` must be explicit named imports, never `import * as` (see CLAUDE.md — it blows up the bundle).
7. **No test suite exists**: don't ask for "add a test for this" as a blocking comment; if the user is deliberately introducing testing, that's a separate, larger decision.

## UI/visual checks

8. For any change touching `.css` files or layout (`Header.tsx`, `Main.tsx`, `Hero`, `Experience`, `Skills`): confirm mobile/responsive behavior was actually checked (`npm start` + resize / device toolbar), not just desktop. Mention this in the review if it wasn't verified — the header's hamburger menu is the most likely regression point, and a language switch must not reflow the header (labels in fixed layouts go through `SwapText`).
9. Check that any new external links use `target="_blank"` consistent with existing ones (e.g. `WorkCard.tsx`, `Footer.tsx` socials).

## Output

Report findings ranked by severity (correctness/build-breaking first, then convention drift, then nit-level). If nothing survives review, say so plainly instead of inventing nitpicks.
