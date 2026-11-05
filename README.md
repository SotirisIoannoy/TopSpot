# top spot

A mobile app for discovering exact spots in Greece (a chapel, a viewpoint, a cove) by swiping through full-screen photos. Every swipe updates a taste profile, and a content-based recommender re-ranks the next cards. Spots can only be added with the in-app camera while standing at them, and star ratings can only be given on site.

University assignment (AUEB): interactive mockup with a recommender system. Work in progress on branch `feat/pwa-app`; see `docs/HANDOFF.md`.

## Run it

```bash
npm install
npm run dev
```

Open the local URL on your phone (same Wi-Fi) or in a desktop browser. On a phone, "Add to Home Screen" installs it as an app.

## Where the ML is

- `src/lib/recommender.ts` (in progress): taste vector over 8 vibe axes, centered-cosine match, learning from like / nope / must / stamps / stars, deck ranking with season, freshness, proximity and an exploration card every 10 swipes.
- `src/lib/leaderboard.ts` (in progress): Bayesian average of on-site star ratings.

## Design

- Prototype: `docs/prototype/`
- Design system: `docs/design-system/`
