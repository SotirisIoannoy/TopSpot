# Top Spot — project instructions

University assignment (AUEB): an **interactive mockup** of a novel mobile app with a recommender system. It looks and behaves like a real app but has no backend. All data is mock, and the recommender runs for real in the browser.

**Start with `docs/HANDOFF.md`.** The design source of truth is the prototype in `docs/prototype/` and the design system in `docs/design-system/`. `docs/core.md` is the first spec; where it disagrees with the handoff or the prototype, follow the handoff and the prototype. If something is in none of them, ask before adding it.

## Stack
- Vite + React + TypeScript (strict), installed as a PWA (`vite-plugin-pwa`)
- Tailwind CSS, with colours from the CSS variables in `src/styles/tokens.css`
- Framer Motion (swipe cards, sheets, screen transitions)
- React Router
- Phosphor icons (`@phosphor-icons/react`)
- Fonts self-hosted: Commissioner (UI, Greek), Outfit 500 (logo only)
- State: React context + localStorage (always wrapped in try/catch)
- No backend, no auth, no paid APIs

## Rules
- Mobile-first. On desktop the app sits in a centered 390 × 844 column; never draw a fake phone frame, notch or status bar.
- UI text in English and lowercase-led, spot names in Greek with a Latin subtitle.
- Distance from the user comes first and largest wherever a spot is shown, the regional unit under it.
- Recommender and leaderboard logic live in pure, framework-free functions in `src/lib/` and have unit tests (Vitest).
- Mock data lives in `src/data/`, separate from UI, so it can later be replaced by an API.
- A first-time user must understand the app without explanation: onboarding, visible gestures, buttons as an alternative to swiping.
- Sample data is labelled as sample in the UI. No invented claims.
- No em dashes in UI text.
- Keep components small. No unused dependencies.
- Before saying a feature is done: run `npm run build` and `npx vitest run`, then fix any errors.

## Repo
- Private GitHub repo, collaborator: `tedaueb`
- `README.md`: what the app is, where the ML is, the live link, how to run it (`npm install && npm run dev`), screenshots
- `docs/ai-usage.md`: log of the AI tools and main prompts used to build the mockup
