# Top Spot — project instructions

University assignment (AUEB): an **interactive mockup** of a novel mobile app with a recommender system. It looks and behaves like a real app but has no backend. All data is mock, and the recommender runs for real in the browser.

**The full spec is in `docs/core.md`. Follow it exactly. If something is not in the spec, ask before adding it.**

## Stack
- Vite + React + TypeScript (strict)
- Tailwind CSS
- Framer Motion (swipe cards)
- React Router
- State: React context + localStorage (always wrapped in try/catch)
- No backend, no auth, no paid APIs

## Rules
- Mobile-first. On desktop, render the app inside a centered phone frame (~390×844).
- UI text in English, spot names in Greek with a Latin transliteration.
- Recommender logic lives in pure, framework-free functions in `src/lib/` (recommender.ts, season.ts, geo.ts, leaderboard.ts) and has unit tests (Vitest).
- Mock data lives in `src/data/`, separate from UI, so it can later be replaced by an API.
- A first-time user must understand the app without explanation: clear onboarding, visible gestures, buttons as an alternative to swiping.
- Keep components small. No unused dependencies.
- Before saying a feature is done: run `npm run build` and the tests, then fix any errors.

## Repo
- Private GitHub repo, collaborator: `tedaueb`
- `README.md`: what the app is, where the ML is, the live link, how to run it (`npm install && npm run dev`), screenshots
- `docs/ai-usage.md`: log of the AI tools and main prompts used to build the mockup
