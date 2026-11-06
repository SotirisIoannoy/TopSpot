# AI usage log

AI tools used to build the top spot mockup and the main prompts given to them.

| Step | Tool | What it was asked to do |
|---|---|---|
| Idea | Claude (chat) + 6 research agents | Find app ideas with a recommender system from Reddit discussions, debate them and pick the best. The final idea (top spot) came from the student. |
| Core spec | Claude (chat) | Define the core of top spot step by step: swipe gestures, vibe axes, learning rates, exploration, onboarding, tabs (see `docs/core.md`). |
| Brand | Claude (taste skill) | Logo, button styles and colour palette. Later: black-first palette, lowercase "top spot" wordmark in Outfit. |
| Prototype | Claude Design (hallmark, taste, minimalist, antislop skills) | Interactive mockup of every screen: full-screen swipe card, distance first, camera-only upload with GPS lock, star ratings only on site, leaderboards from ratings, map of saved spots, spot passport with stamps, coach mark, loading screen, swipe and screen animations (see `docs/prototype/`). |
| Design system | Claude Design | Tokens, components and rules (see `docs/design-system/`). |
| App | Claude Code | Port the prototype to a React + Vite PWA with a tested recommender in `src/lib/` (in progress, see `docs/HANDOFF.md`). |
| Polish | Claude Code (impeccable, emil-kowalski skills) | "Use the impeccable skill and the Emil Kowalski skill to polish and upgrade the app": hover gated to real pointers, flick-to-swipe by release velocity, spring release, undo flies the card back in, sheets slide out on close, bars fill with transforms, dialogs with Escape and focus handling, themed selection and scrollbars. |
