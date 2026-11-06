# Handoff: turning the top spot prototype into the app

This branch (`feat/pwa-app`) is where the real app is being built. This file says what is done, where the design lives, and what is left. **Where this file or the prototype disagrees with `docs/core.md`, this file and the prototype win** (`core.md` is the first spec and is out of date in places, listed below).

## Source of truth for the design

| What | Where |
|---|---|
| The interactive prototype (every screen, all logic) | `docs/prototype/Main.dc.html` (markup at the top, logic in the `<script type="text/x-dc">` at the bottom) |
| Postcard illustration for each spot | `docs/prototype/Scene.dc.html` |
| Map of Greece (outline path + projection numbers) | `docs/prototype/GreeceMap.dc.html` |
| Design system: tokens, rules, components | `docs/design-system/README.md`, `tokens.json`, `bundle.css`, `bundle.js` |
| Logo files | `docs/design-system/logos/` |

The `.dc.html` files use a small template language: `{{value}}` holes, `<sc-if value>` for conditionals, `<sc-for list as>` for loops, `<x-import component-from-global-scope="TopSpot.Button">` for design-system components, `<dc-import name="Scene">` for the postcard. Port them to React components 1:1; the class `Component.renderVals()` holds all the logic.

## Decisions made since core.md (these override it)

- **Look:** black first. Dark theme is the default (photo-first app); light theme also works. Two bold hues only: **blue `#1f45ff` = like**, **yellow `#ffc21a` = must**, **black = nope**. No green or red.
- **Logo:** the lowercase wordmark `top spot` in **Outfit 500**. No symbol. UI text in **Commissioner** (has Greek).
- **Icons:** Phosphor (`@phosphor-icons/react`), Fill for swipe actions and the active tab, Bold elsewhere.
- **Buttons:** lowercase labels that say what happens ("teach it my taste", "apply filters", "publish this spot"), no arrows, press squashes to ~0.94 and springs back.
- **Spots are exact places** (a chapel, a viewpoint, a cove), never a town or island.
- **Distance first:** every card and list row shows the km from the user's home city first and largest, the regional unit (νομός) under it, then the name.
- **Discover:** full-screen photo card. Swipe buttons in a column on the right edge, top to bottom: undo, nope (black), must (yellow), like (blue, biggest). Filter is a text button at the top right ("all greece ▾"). Tab bar: discover, top, add (camera), saved, you.
- **Swipe animation:** the card flies out in 420 ms with rotation and fade while the next card scales up from 0.92. A lock blocks any new swipe until the next card has settled (no spamming). Released below the threshold, the card springs back.
- **Onboarding:** splash (~1.3 s, wordmark + filling bar) → welcome → 10-card calibration with progress segments → "this is your taste so far" → app. No separate how-it-works screen.
- **Add a spot = in-app camera only.** The shutter only works once GPS locks; coordinates are filled from GPS and can't be edited. Error state when there is no signal. Then: name ("what exactly is it?"), category, up to 3 vibes, publish. The person who adds a spot is its **first explorer**.
- **Spot passport:** on a liked or must-visit spot, "i'm here" checks location and stamps it. Stamps count more than likes in the recommender (rate 0.6).
- **Star ratings only on site:** after a stamp you can rate 1 to 5 stars, once, no text. Ratings move the taste vector ((stars - 3) × 0.15).
- **Leaderboards come from the star ratings:** top rated (Bayesian average, C = 20 at the overall mean), hidden gems (few ratings, high average), rising (more ratings this week than last).
- **Saved:** lists must-visit / liked / been, plus a **map view** of Greece with pins (yellow must, blue liked, black with yellow ring = been, ring = home city). First visit shows a coach mark that spotlights the list/map toggle.
- **Profile ("you"):** blue passport card (stamps count, regional units covered out of 74, progress bar), stamps as slightly rotated postmark circles with name and date, an empty "next stamp" slot, the taste bars, home city, spots you added, reset.
- **Motion:** new screens rise 14 px and fade in; detail and filter sheets slide up; everything respects `prefers-reduced-motion`.
- **Honesty labels:** engagement numbers, ratings and first explorers are sample data and the UI says so; location checks are simulated.
- **Desktop:** the app sits in a centered 390 × 844 column with rounded corners. No fake notch, status bar or device frame.

## Done on this branch

- Vite + React + TypeScript + Tailwind + Framer Motion + React Router + Phosphor, PWA (`vite-plugin-pwa`, manifest, icons in `public/icons/`, standalone, portrait, black theme colour), self-hosted fonts (`@fontsource/commissioner`, `@fontsource/outfit`), Vitest.
- `src/styles/tokens.css`: all design tokens, light and dark. `tailwind.config.js` maps them to Tailwind colours (`bg`, `surface`, `sunk`, `ink`, `muted`, `line`, `primary`, `accent`, `accent-ink`, `golden`, ...).
- `src/index.css`: the mobile shell (`.shell`), safe-area helpers, keyframes.
- `src/data/types.ts`, `src/data/spots.ts` (24 exact spots with Greek names, units, coordinates, vibes, sample stats, sample ratings, sample explorers; calibration list; cities; distance presets; simulated GPS fixes), `src/data/photos.ts` (map of real photos, empty for now).
- `src/lib/geo.ts` (haversine, km label, map projection, coordinate format), `src/lib/season.ts`.
- `src/lib/recommender.ts` and `src/lib/leaderboard.ts`: pure functions with Vitest tests (ported from `Main.dc.html`).
- `src/state/store.ts` (one reducer, tested) and `src/state/AppState.tsx` (context, saved to `localStorage` in try/catch). A reload shows the splash and goes back to where the user was.
- `src/components/`: `Scene`, `SwipeDeck` (Framer Motion drag), `SwipeRail`, `TabBar`, `Logo`, `Button`, `Chip`, `Sheet`, `CoachMark`, `GreeceMap`, `Stamp`, `TasteBars`, `Tabs`, `Page`.
- `src/screens/`: Splash, Welcome, Calibration, Ready, Discover, SpotDetail, Filters, Top, AddSpot (camera, details, done), Saved (list + map), Profile. Tabs are routes (`/`, `/top`, `/add`, `/saved`, `/you`), so the host needs an SPA fallback to `index.html`.
- The GPS is simulated; set `GPS_SIMULATION` in `src/data/spots.ts` to `'no signal'` to see the camera's error state.

## Still to do

6. Light theme: the tokens exist, but the app always runs dark and there is no way to switch yet.
7. Real photos from Wikimedia Commons for every spot, with the credits table in the README (in progress).
8. Repo: make it private and add `tedaueb` as a collaborator.

Done since: README with screenshots and the live link (Netlify, https://mellifluous-sunflower-c5b79f.netlify.app, settings in `netlify.toml`); build, tests and every screen checked at 390 × 844, 360 × 740 and desktop in the dark theme.
