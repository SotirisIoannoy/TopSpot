# Top Spot

> Swipe through beautiful spots from all over Greece. Top Spot learns your taste from every swipe and keeps showing you the places you'll actually love.

Top Spot is an **interactive mockup** of a mobile app with a recommender system, built as a university assignment (AUEB). It looks and behaves like a real app but has no backend. All data is mock, and the recommender runs for real in the browser.

## How it works

- **Swipe right → Like**, **swipe left → Nope**, **swipe up → Must** ("I must go here").
- Every spot and every user is described by 8 vibe axes: sea, nature, city, view, sunset, calm, adventure, romantic.
- Each swipe updates your taste vector, and the deck is re-ranked straight away.

## Where the ML is

- **Content-based recommender:** Rocchio-style taste updates and centered cosine similarity between your taste and each spot.
- **Context:** a distance filter from your home city, plus seasonal re-ranking.
- **Exploration:** 1 in 10 cards comes from outside your usual taste, so the feed doesn't become a bubble.
- **Visible on the Spot details screen:** match % and a "why we picked this" line.

The full spec is in [`docs/core.md`](docs/core.md).

## Tech

Vite · React · TypeScript · Tailwind CSS · Framer Motion · React Router · Vitest

## Run locally

```bash
npm install && npm run dev
```

## Live demo

_Coming soon._

## Screenshots

_Coming soon._
