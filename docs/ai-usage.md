# AI usage log

AI tools used to build the top spot mockup and the main prompts given to them.

| Step | Tool | What it was asked to do |
|---|---|---|
| Idea | Claude (chat) + 6 research agents | Find app ideas with a recommender system from Reddit discussions, debate them and pick the best. The final idea (top spot) came from the student. |
| Core spec | Claude (chat) | Define the core of top spot step by step: swipe gestures, vibe axes, learning rates, exploration, onboarding, tabs (see `docs/core.md`). |
| Brand | Claude (taste skill) | Logo, button styles and colour palette. Later: black-first palette, lowercase "top spot" wordmark in Outfit. |
| Prototype | Claude Design (hallmark, taste, minimalist, antislop skills) | Interactive mockup of every screen: full-screen swipe card, distance first, camera-only upload with GPS lock, star ratings only on site, leaderboards from ratings, map of saved spots, spot passport with stamps, coach mark, loading screen, swipe and screen animations (see `docs/prototype/`). |
| Design system | Claude Design | Tokens, components and rules (see `docs/design-system/`). |
| App | Claude Code | Port the prototype to a React + Vite PWA with a tested recommender and leaderboards in `src/lib/`, one reducer for the app state, every screen from the prototype (see `docs/HANDOFF.md`). |
| Polish | Claude Code (impeccable, emil-kowalski skills) | "Use the impeccable skill and the Emil Kowalski skill to polish and upgrade the app": hover gated to real pointers, flick-to-swipe by release velocity, spring release, undo flies the card back in, sheets slide out on close, bars fill with transforms, dialogs with Escape and focus handling, themed selection and scrollbars. |
| Spots | Claude Code (research agent) | "One agent finds real spots in Greece": checked the 24 spots against Wikipedia and Wikidata (names, regional units, coordinates, facts), fixed the errors and grew the list to 60 exact spots, each with freely licensed photos on Wikimedia Commons. |
| Design | Claude Code (design agent: impeccable, hallmark, taste, emil-kowalski skills) | "One designs everything": wrote `DESIGN.md` and a photo-first spec (photo sizes and crops, focal points, scrims, photo credits, screen-by-screen fixes). |
| UI | Claude Code (UI agent: impeccable, taste, hallmark, emil-kowalski skills) | "One agent uses skills to make the UI perfect": built the Photo component (responsive sizes, focal point, colour placeholder, fade-in, offline cache) and applied the design spec to every screen. |
| Photos | Claude Code (photo agent) | "One agent finds photos from every spot. Real photos that match the exact spot": picks and crops one CC0, public domain, CC BY or CC BY-SA photo per spot from Wikimedia Commons, with author and licence (in progress). |
| README | Claude Code | README with the live link, screenshots, how it works and where the ML is. |
