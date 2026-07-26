# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

This is Youssef Bachaoui's personal portfolio website: a single-page React + TypeScript app bootstrapped with Create React App (`react-scripts`). It is deployed to GitHub Pages at https://www.youssefbachaoui.com/. The site is bilingual (English/Italian) and features a light, glassy visual style (frosted sticky header, soft shadows, a subtle dotted-grid canvas and a deep-red accent), framer-motion animations, and dedicated Experience and Skills sections.

## Commands

- `npm start` — run the dev server (http://localhost:3000), hot reloads on change.
- `npm run build` — production build into `build/`.
- `npm test` — run CRA's Jest test runner in interactive watch mode (no test files currently exist in the repo).
- `npm run deploy` — builds and publishes `build/` to GitHub Pages via `gh-pages` (runs `predeploy` → `build` automatically).

There is no separate lint command; ESLint runs as part of `react-scripts start`/`build` using the `react-app` / `react-app/jest` config in `package.json`.

### Toolchain version pinning (read before touching dependencies)

`package.json` pins several versions deliberately to keep `react-scripts@5.0.1` (unmaintained since 2022) working with modern packages:
- `typescript@^5.9.3`, forced via an `overrides` entry — `react-scripts`' own peer metadata only allows TS `^3.2.1 || ^4`, but the codebase and its dependencies' type declarations rely on TS5 syntax. The `overrides` field is what lets `npm install` succeed without `--legacy-peer-deps`.
- `@types/react`/`@types/react-dom` are pinned to `^18.x` to match `react@^18.2.0` (not the React 19 types that come installed by default) — a mismatch here breaks peer resolution and TSX prop typing.
- `react-i18next@^14` / `i18next@^23` are intentionally NOT the latest majors — later versions declare a `typescript: "^5"` (react-i18next 15+) or similarly newer peer floor that reintroduces resolution friction; the 14.x/23.x lines have no such constraint and work fine here.

If `npm install` ever fails with an `ERESOLVE` peer-dependency conflict after bumping a dependency, check whether it's fighting one of the above constraints before reaching for `--legacy-peer-deps`.

## Architecture

- Entry point: `src/index.tsx` imports `./i18n/i18n` (side-effect init) before mounting `<App />` (wrapped in `React.StrictMode`) into `#root`.
- `App.tsx` renders a single `Main` component — there is no router; this is a single scrolling page, not a multi-route app. `react-redux`/`redux`/`react-router-dom` were removed as unused dependencies during the 2026 redesign — don't re-add them without a real routing/global-state need.
- `components/main/Main.tsx` composes the page top-to-bottom in this order: `Header`, `Hero`, `Experience`, `Skills`, `Contact`, `Footer`. Sections are anchor-linked (`#hero`, `#experience`, `#skills`, `#contact`) rather than routed; `Header.tsx`'s nav links must stay in sync with section `id`s.
- Each component lives in its own folder under `src/components/<name>/` with a co-located `.tsx` and `.css` file (e.g. `components/header/Header.tsx` + `Header.css`). Follow this pairing when adding new components. Components are plain typed function components (`function Foo(props: FooProps)`), not `React.FC`.

### Content/data layer

- `src/data/experience.ts` and `src/data/skills.ts` hold typed content arrays (`ExperienceEntry[]`, `SkillEntry[]`) — no hardcoded job history or skill copy in JSX. Both intentionally omit long-form copy fields (`description`/`blurb`): those are looked up from i18n at render time via `t(\`experience.${entry.id}.description\`)` / `t(\`skills.${entry.id}.blurb\`)`, so the same entry drives both languages.
- `src/data/skillIcons.tsx` maps a `SkillEntry`'s `iconName` to an actual icon component from `react-icons/si` (Simple Icons brand logos), via a lookup table; `getSkillIcon` returns `undefined` for an unknown name and `Skills.tsx` renders no icon in that case. **Always import icons by explicit named import here** (`import { SiReact } from "react-icons/si"`) — never `import * as SimpleIcons from "react-icons/si"`, which bundles the entire icon library (thousands of SVGs) into the main chunk and previously blew the bundle from ~150kB to ~2.3MB gzip.

### Internationalization

- Stack: `i18next` + `react-i18next` + `i18next-browser-languagedetector`, configured in `src/i18n/i18n.ts`. Resource files: `src/locales/en/translation.json` and `src/locales/it/translation.json`.
- Default language is browser-detected (Italian if the browser reports it, English otherwise), overridable via the `LanguageSwitcher` component (`src/components/language-switcher/`), with the manual choice persisted in `localStorage` and always winning on later visits.
- `document.documentElement.lang` is kept in sync with the active language via an `i18next` `languageChanged` listener in `i18n.ts` — don't hardcode `lang` in `public/index.html` beyond the initial default.
- When adding user-facing copy anywhere in `src/components/`, add the key to **both** locale JSON files, not just one.
- For labels in a fixed horizontal layout where a length difference between EN/IT would reflow neighbours on language switch (the header nav/CV button "flicker"), render them through `src/components/swap-text/SwapText.tsx` instead of a bare `t()`. It stacks every language in one CSS grid cell (`inline-grid`, `grid-area: stack`) so the box is always sized to the widest language — zero layout shift — and crossfades opacity between them. Reduced motion is handled by the global transition-duration override, so the swap just becomes instant.

### Animation

- `framer-motion` drives all entrance/interaction animation; there is no direct DOM manipulation (`querySelector` + inline `style` mutation) anywhere in `src/components/` — that imperative pattern was fully removed during the 2026 redesign. Keep new animated UI declarative (`motion.*` + `variants`), not imperative.
- Shared variants live in `src/animations/variants.ts` (`fadeUpItem`, `dropInItem`, `staggerContainer()`) — reuse these instead of redefining ad-hoc fade/stagger objects per component.
- `src/hooks/usePrefersReducedMotion.ts` is the hook every animated component checks to collapse its entrance/interaction motion (see `Hero.tsx`, `Skills.tsx`, `Experience.tsx`, `Contact.tsx`, `Header.tsx`). `src/hooks/useMediaQuery.ts` is a generic viewport hook (used in `Header.tsx` to collapse the mobile menu once the viewport grows past the breakpoint) — reuse it for viewport-conditional logic rather than reinventing a `matchMedia` listener.

### Testing changes manually

- Headless-browser diagnostics (`--headless=new --screenshot`, `--virtual-time-budget`) are **unreliable for verifying framer-motion output** — Chrome's virtual-time mode feeds erratic frame deltas to spring/tween physics, making animated elements appear permanently stuck at their `initial` (hidden) state even though real browsers render them correctly. Verify animated UI with a real wall-clock wait (plain `--screenshot` with no `--virtual-time-budget`, or a real `sleep`/CDP wait) instead of trusting a virtual-time screenshot that shows blank/invisible content.
