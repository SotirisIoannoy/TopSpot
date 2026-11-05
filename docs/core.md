# Top Spot — Core Spec (v0.1, mockup)

> **Note:** this is the first spec and is out of date in places (palette, logo, card layout, upload flow, ratings, map). Where it disagrees with `docs/HANDOFF.md` or `docs/prototype/`, those win.

> **One-liner:** Swipe through beautiful spots from all over Greece. Top Spot learns your taste from every swipe and keeps showing you the places you'll actually love.

This document defines the **core** of the app: the data model, the recommender, the context rules and the screens of the first interactive mockup. It is the contract the code follows. Anything not listed here is out of scope for v0.1.

---

## 1. Product decisions (locked)

| Decision | Choice |
|---|---|
| Platform | Mobile-first web app (React), shown full-screen on phones, inside a phone frame on desktop |
| UI language | English UI, spot names in Greek (with Latin transliteration) |
| Coverage | Spots from all of Greece, filtered by distance from the user's home city |
| Spot types | Views / viewpoints · Beaches / sea · Nature / hiking · City spots with character |
| Spot source | User-generated (photo + location upload). In the mockup the catalogue is pre-loaded as if uploaded by users |
| Swipe right | **Like** — "I like this" (saved to *Liked*, updates taste) |
| Swipe left | **Nope** — "Not for me" (updates taste) |
| Swipe up | **Must** — "I must go here" (saved to *Must-visit*, strong taste update) |
| Recommender type | Content-based (no collaborative filtering in v0.1) |
| Context used | Distance (filter) and **season** (re-ranking). No weather, no sunset |
| Card design | Clean photo card, **no** match % on the card |
| Where the ML is visible | **Spot details** screen: match % + a "why we picked this" line |
| Exploration | 1 in 10 cards is an exploration card, **no badge** |

---

## 2. Data model

### 2.1 Vibe axes

Every spot and every user is described by the same 8 axes, each a number in `[0, 1]`:

| Key | Label | Meaning |
|---|---|---|
| `sea` | Sea | Water, beaches, coastline |
| `nature` | Nature | Mountains, forests, gorges, lakes |
| `city` | City | Urban, streets, architecture |
| `view` | View | Height, panorama, wide vistas |
| `sunset` | Sunset | Great at golden hour / sunset |
| `calm` | Calm | Quiet, few people, peaceful |
| `adventure` | Adventure | Effort, hiking, exploring, off the beaten path |
| `romantic` | Romantic | Date-worthy, atmospheric |

```ts
type Axis = 'sea' | 'nature' | 'city' | 'view' | 'sunset' | 'calm' | 'adventure' | 'romantic';
type Vibe = Record<Axis, number>; // each value 0..1
```

### 2.2 Spot

```ts
type Category = 'view' | 'beach' | 'nature' | 'city';

interface Spot {
  id: string;
  name: string;          // Greek, e.g. "Ναός του Ποσειδώνα"
  nameLatin: string;     // "Temple of Poseidon, Sounio"
  region: string;        // "Attica", "Cyclades", ...
  lat: number;
  lng: number;
  category: Category;
  photos: string[];      // first photo is the card image
  description: string;   // 1–2 sentences
  vibe: Vibe;            // hand-tagged in the mockup
  uploadedBy: string;    // fake username
  createdAt: string;     // ISO date
  stats: {
    views: number;
    likes: number;
    musts: number;
    nopes: number;
    likesThisWeek: number;
    likesLastWeek: number;
  };
}
```

### 2.3 User and swipes

```ts
type Action = 'like' | 'nope' | 'must';

interface Swipe {
  spotId: string;
  action: Action;
  at: string;            // ISO date
  tasteBefore: Vibe;     // kept so Undo can restore it exactly
}

interface UserState {
  name: string;
  homeCity: 'Athens' | 'Thessaloniki' | 'Patras' | 'Heraklion';
  taste: Vibe;           // the user's taste vector
  swipes: Swipe[];
  liked: string[];       // spot ids
  must: string[];        // spot ids
  uploads: string[];     // spot ids
  onboarded: boolean;
}
```

All state lives in the browser (React state, persisted to `localStorage` inside try/catch). There is no backend in v0.1.

---

## 3. The recommender

### 3.1 Starting taste (cold start)

1. The taste starts neutral: every axis = `0.5`.
2. Onboarding shows **10 calibration cards**, a fixed, hand-picked set that covers all 8 axes (e.g. a beach, a mountain, a city street, a sunset view…).
3. Each calibration swipe applies the same update rule as normal swipes (3.2), so after 10 cards the taste already reflects the user.

### 3.2 Learning from swipes (fast learning)

For a swiped spot with vibe `v` and current taste `t`, per axis:

| Swipe | Update | Rate |
|---|---|---|
| Like 👉 | `t = t + α · (v − t)` | `α = 0.25` |
| Must 👆 | `t = t + α · (v − t)` | `α = 0.50` |
| Nope 👈 | `t = t − β · (v − t)` | `β = 0.15` |

Results are clamped to `[0, 1]`. This is a Rocchio-style update: likes pull the taste toward the spot, nopes push it away. The rates are deliberately high so the change is noticeable after 3–5 swipes.

### 3.3 Match

Match uses **centered cosine similarity**. Both vectors are shifted by `−0.5` first, so "neutral" means 0 and the result spreads over the full range instead of always being 80–100%.

```
t' = t − 0.5,  v' = v − 0.5
cos = (t' · v') / (|t'| · |v'|)      // −1 .. 1  (0 if either vector is all-neutral)
match = (cos + 1) / 2                 //  0 .. 1
match% = round(match × 100)           // shown only on the details screen
```

### 3.4 Ranking score

```
score = match × season × freshness × proximity
```

| Factor | Formula | Range |
|---|---|---|
| `match` | 3.3 | 0 – 1 |
| `season` | table in 4.2, by category and current month | 0.6 – 1.0 |
| `freshness` | `1 + 0.10 × (1 − viewsPercentile)` (small boost for less-known spots) | 1.00 – 1.10 |
| `proximity` | `1 + 0.05 × (1 − distance / maxDistance)` (closer wins small ties) | 1.00 – 1.05 |

### 3.5 Building the deck

1. Keep spots that are within the distance filter, match the category filter, and have not been swiped yet.
2. Sort by `score`, descending.
3. **Exploration:** every 10th card (positions 10, 20, 30…) is replaced by a random spot from the **bottom half** of the ranking. It looks like any other card, with no badge. This stops the feed from becoming a bubble and gives the model signal on axes the user hasn't shown interest in.
4. The deck is **recomputed after every swipe**, so the next cards immediately reflect the new taste.
5. **Undo** restores `tasteBefore`, removes the swipe and removes the spot from Liked/Must, then recomputes the deck.
6. If the deck is empty, show "You've seen everything nearby. Widen the distance?" with a button that opens the filters.

### 3.6 "Why we picked this" (details screen)

Take the axes where both the user and the spot are strong (`t_i ≥ 0.6` and `v_i ≥ 0.6`), sorted by `t_i × v_i`, and use the top 1–2:

> **87% match** · You're into *calm* spots by the *sea*.

If no axis qualifies (e.g. an exploration card): "Something different from your usual. Give it a try."

### 3.7 Leaderboards (global, not personalised)

```
approval      = (likes + musts) / (likes + musts + nopes)
approvalBayes = (likes + musts + C × m) / (likes + musts + nopes + C)
                C = 50,  m = mean approval across all spots
```

| Tab | Rule |
|---|---|
| **Top** | Sort by `approvalBayes`. The Bayesian correction stops a spot with 3/3 likes from beating one with 900/1000 |
| **Hidden gems** | `views` in the lowest 30% and at least 10 votes, sorted by `approvalBayes` |
| **Rising** | `likesThisWeek ≥ 5`, sorted by `(likesThisWeek + 1) / (likesLastWeek + 1)` |

Leaderboards respect the distance filter.

---

## 4. Context

### 4.1 Distance

- The user's home city is fixed to **Athens** by default and can be changed in Profile (Athens / Thessaloniki / Patras / Heraklion).
- Distance is straight-line (haversine) from the home city to the spot.
- Presets:

| Preset | Max distance |
|---|---|
| Nearby | 20 km |
| Day trip | 150 km |
| Weekend | 400 km |
| All Greece | no limit (default) |

### 4.2 Season

The season comes from the current date: Winter = Dec–Feb, Spring = Mar–May, Summer = Jun–Aug, Autumn = Sep–Nov.

| Category | Winter | Spring | Summer | Autumn |
|---|---|---|---|---|
| Beach | 0.60 | 0.80 | 1.00 | 0.75 |
| Nature | 0.80 | 1.00 | 0.85 | 1.00 |
| View | 1.00 | 1.00 | 1.00 | 1.00 |
| City | 1.00 | 0.95 | 0.90 | 1.00 |

Season only re-ranks; it never hides a spot. The details screen shows a "Best in: Summer" note for beaches and similar cases.

---

## 5. Screens and flow

```
Onboarding (2 intro screens) → Calibration (10 cards) → "Your feed is ready" → Discover
```

### Bottom navigation (5 tabs)

| Tab | Screen | Contents |
|---|---|---|
| 🔥 Discover | Swipe deck | Card stack, filter button, ✕ ★ ♥ buttons, ↺ Undo |
| 🏆 Top | Leaderboards | Tabs: Top / Hidden gems / Rising |
| ＋ Upload | Add a spot | Photo, location, name, category, vibes |
| 🔖 Saved | Your lists | Tabs: Must-visit / Liked |
| 👤 Profile | You | Name, home city, your uploads, swipe count, reset taste |

### 5.1 Onboarding

1. **Welcome:** "Find Greece's best spots, picked for you."
2. **How it works:** the 3 gestures with icons (← Nope · → Like · ↑ Must) and one line: "Every swipe teaches Top Spot what you love."
3. **Calibration:** 10 cards with a progress bar (3/10), then "Your feed is ready."

### 5.2 Discover (core screen)

- **Card:** full-bleed photo, Greek name, Latin name, region · distance (e.g. "Attica · 69 km"), category icon. Nothing else.
- **Gestures:** drag with rotation; a LIKE / NOPE / MUST stamp fades in as you drag. Releasing past a threshold flies the card away; otherwise it springs back.
- **Buttons under the card:** ✕ (nope) · ★ (must) · ♥ (like). Same effect as swiping, for users who don't try gestures.
- **↺ Undo:** reverts the last swipe (one level is enough for the mockup).
- **Filters button (top right):** opens a bottom sheet with **all filters** in one place:
  - Distance: Nearby / Day trip / Weekend / All Greece
  - Categories: Views / Beaches / Nature / City (multi-select)
  - Apply → the deck is rebuilt.
- **Tap on a card** → Spot details.

### 5.3 Spot details (where the ML is visible)

- Photo gallery, Greek and Latin name, region, distance, category
- **Match % + "why we picked this"** (3.6)
- Season note, e.g. "Best in: Summer"
- Description, "Uploaded by @user", stats (likes, musts)
- Actions: ♥ Like · ★ Must · "Open in Maps" (link to Google Maps coordinates)

### 5.4 Top (leaderboards)

- Ranked list with position, photo thumbnail, name, region and the relevant stat: approval % (Top), "only N views" (Hidden gems) or "+N this week" (Rising).
- Tap → Spot details.

### 5.5 Upload

1. Pick a photo (in the mockup: choose from 6 sample photos, or a real file input that only previews locally).
2. Location: pick from a short list of places or tap on a static map (fake).
3. Name and category.
4. Vibes: choose up to 3 vibe chips (Sea, Nature, City, View, Sunset, Calm, Adventure, Romantic). The chosen ones are set to 0.9 and the rest to 0.2.
5. Submit → success screen: "Your spot is live! People will start swiping on it." The spot is added to the catalogue and to Profile → Your uploads.

### 5.6 Saved

- Tabs **Must-visit** and **Liked**, grid or list of cards.
- Each item: open details, remove, or move Liked → Must-visit.

### 5.7 Profile

- Name, home city selector (changes distances everywhere)
- Your uploads, number of swipes
- "Reset my taste" → back to onboarding

---

## 6. Mock data

- **~60 real Greek spots**: ~25 in Attica, the rest spread across Greece (islands, mountains, cities), balanced across the 4 categories.
- Vibe vectors are hand-tagged.
- Stats are generated with a fixed random seed so they are the same on every load, with a mix of famous spots (many views) and hidden gems (few views, high approval) so all three leaderboards look meaningful.
- ~20 fake usernames as uploaders.
- Photos: open-licence images (e.g. Unsplash or Wikimedia Commons), with credits in the README. *(Open item: final photo source.)*

---

## 7. Tech

| Layer | Choice |
|---|---|
| Build | Vite + React + TypeScript |
| Styling | Tailwind CSS |
| Swipe and animation | Framer Motion |
| Routing | React Router |
| State | React context + `localStorage` (try/catch) |
| Hosting | Vercel or Netlify (public link in README) |
| Repo | Private GitHub repo, collaborator `tedaueb` |

### Folder structure

```
top-spot/
├── README.md
├── docs/
│   ├── core.md          ← this file
│   └── ai-usage.md      ← which AI tools/prompts were used
├── public/photos/
└── src/
    ├── data/            spots.ts, users.ts, calibration.ts
    ├── lib/             recommender.ts, season.ts, geo.ts, leaderboard.ts
    ├── state/           UserContext.tsx
    ├── components/      SwipeCard, SwipeDeck, ActionButtons, FilterSheet, BottomNav, PhoneFrame
    └── screens/         Onboarding, Calibration, Discover, SpotDetails, Top, Upload, Saved, Profile
```

The recommender lives in pure functions in `src/lib/recommender.ts` (no React), so it can be unit-tested and later moved to a backend unchanged.

---

## 8. Out of scope for v0.1 (semester roadmap)

1. **Automatic vibe tagging from photos** (CLIP embeddings) instead of hand tags
2. **Collaborative filtering:** "people with your taste loved this"
3. Real backend, accounts and real uploads
4. Weather and sunset context
5. **Predictive model:** crowd level / best time to visit
6. Offline evaluation of the recommender (precision@k on logged swipes)

---

## 9. Open items

- [ ] Final photo source and licences
- [ ] App name / logo (working name: **Top Spot**)
- [ ] Should Profile also show a simple "Your taste" summary? (not selected for v0.1)
