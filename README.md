# top spot

**Live app: [mellifluous-sunflower-c5b79f.netlify.app](https://mellifluous-sunflower-c5b79f.netlify.app)**

A mobile app for discovering exact spots in Greece (a chapel, a viewpoint, a cove) by swiping through full-screen photo cards. Every swipe teaches top spot what you like, and a content-based recommender re-ranks the next cards straight away.

University assignment (AUEB): an interactive mockup with a recommender system. It looks and behaves like a real app, installs on a phone as a PWA and has no backend. All data is sample data and is labelled as such in the app. The recommender runs for real in the browser.

<p>
  <img src="docs/screenshots/discover.png" alt="Discover: a full-screen spot card with the distance, regional unit and Greek name, and the swipe buttons on the right" width="200">
  <img src="docs/screenshots/top.png" alt="Top: the top rated leaderboard with distance, regional unit, name and star rating per spot" width="200">
  <img src="docs/screenshots/saved-map.png" alt="Saved: a map of Greece with pins for must-visit, liked and visited spots and the home city" width="200">
  <img src="docs/screenshots/you.png" alt="You: the spot passport with stamps and regional units, and the taste bars" width="200">
</p>

## Authors

- @sotirisI
- @GeorgosT
- @BasilisB
- @DimitrisG

## How it works

- **Swipe right** to like a spot, **left** for nope, **up** for must-visit. The buttons on the right do the same, and undo takes back the last swipe.
- **Onboarding:** 10 calibration cards that cover every vibe, then "this is your taste so far".
- **Distance first:** every card and list shows the km from your home city first and largest, then the regional unit, then the name.
- **Spot passport:** on a liked or must-visit spot, "i'm here" checks your location and stamps it into your passport. After a stamp you can rate the spot 1 to 5 stars, once.
- **Add a spot:** only with the in-app camera, only once GPS locks. The coordinates come from GPS and can't be edited. You become the spot's first explorer.
- **Leaderboards** come from the on-site star ratings: top rated, hidden gems and rising.
- **Saved** lists must-visit, liked and been, as a list or on a map of Greece.

Location checks are simulated in the mockup.

## Where the ML is

Content-based recommender, in pure functions with unit tests:

- **`src/lib/recommender.ts`**
  - **Vibe vectors:** every spot and the user share 8 vibe axes (sea, nature, city, view, sunset, calm, adventure, romantic), each 0 to 1. The user's taste starts neutral at 0.5.
  - **Learning:** each signal moves the taste toward the spot's vibes, t += rate × (v − t). The rates are like 0.25, must 0.5, nope −0.15 (pushes away), stamp 0.6, and stars (stars − 3) × 0.15.
  - **Match:** centered cosine similarity between taste and spot (both shifted by −0.5, so neutral means no opinion), shown as "87% match" with a "why we picked this" line on the spot details.
  - **Ranking:** score = match × season × freshness × proximity. Beaches rank lower in winter, less-viewed spots get a small boost, closer spots win close ties.
  - **Exploration:** every 10th card comes from the bottom half of the ranking, so the feed doesn't turn into a bubble.
- **`src/lib/leaderboard.ts`:** Bayesian average of the star ratings (20 ratings at the overall mean), so one 5-star rating can't beat 900 ratings at 4.8.

## Run it

```bash
npm install && npm run dev
```

Open the local URL in a desktop browser, or on your phone on the same Wi-Fi with `npm run dev -- --host`. On a phone, "Add to Home Screen" installs it as an app.

```bash
npx vitest run
```

```bash
npm run build
```

## Tech

Vite, React, TypeScript (strict), Tailwind CSS, Framer Motion, React Router, Phosphor icons, vite-plugin-pwa, Vitest. Fonts are self-hosted: Commissioner for the UI (it has Greek), Outfit for the logo. State lives in the browser (React context and localStorage). Hosted on Netlify (`netlify.toml`).

## Project docs

- `docs/core.md`: the first spec. `docs/HANDOFF.md`: the decisions made since.
- `DESIGN.md`, `docs/design-system/`, `docs/prototype/`: the design system and the interactive prototype.
- `docs/ai-usage.md`: the AI tools and prompts used to build the mockup.

## Photo credits

The spot photos are being added from Wikimedia Commons under open licences (CC0, public domain, CC BY, CC BY-SA). The full credits table (photo, author, licence, link) goes here with them. Until then the app draws an illustrated postcard for each spot.
