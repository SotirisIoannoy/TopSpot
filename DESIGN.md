---
name: top spot
description: Swipe through Greece, one exact spot at a time. Black frame, real photographs, two bold hues.
colors:
  # Dark theme (default, the app ships with data-theme="dark")
  ink-black: "#0a0a0a"
  surface-dark: "#161616"
  surface-sunk-dark: "#222222"
  line-dark: "#2c2c2c"
  bone: "#f4f4f2"
  ink-muted-dark: "#a3a39e"
  primary-dark: "#f4f4f2"
  primary-hover-dark: "#d9d9d4"
  aegean-blue: "#1f45ff"
  aegean-ink-dark: "#8aa0ff"
  aegean-tint-dark: "#18204a"
  aegean-deep-dark: "#c7d1ff"
  sun-yellow: "#ffc21a"
  on-sun: "#1a1300"
  on-photo: "#ffffff"
  on-photo-muted: "#d4d4cf"
  on-accent-muted: "#e3e8ff"
  scrim-dark: "rgba(0, 0, 0, 0.82)"
  # Light theme (exists, not switchable in the UI today)
  paper: "#f4f4f2"
  surface-light: "#ffffff"
  surface-sunk-light: "#e9e9e6"
  line-light: "#d9d9d4"
  ink-muted-light: "#5c5c58"
  aegean-tint-light: "#e2e7ff"
  aegean-deep-light: "#17259e"
  scrim-light: "rgba(0, 0, 0, 0.78)"
typography:
  wordmark:
    fontFamily: "Outfit, Commissioner, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  numeral-xl:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 800
    lineHeight: "60px"
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  distance-hero:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 800
    lineHeight: "52px"
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  distance-detail:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: "46px"
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  display:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: "42px"
    letterSpacing: "-0.02em"
  screen-title:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: "36px"
    letterSpacing: "-0.02em"
  name-detail:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: "30px"
    letterSpacing: "-0.01em"
  distance-tile:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: "26px"
    fontFeature: "tnum"
  name-card:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: "26px"
    letterSpacing: "-0.01em"
  section-title:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: "24px"
  distance-row:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: "22px"
    fontFeature: "tnum"
  body-reading:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "22px"
  label:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "-0.01em"
  label-sm:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "-0.01em"
  meta:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: "18px"
  caption:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
  credit:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "14px"
    letterSpacing: "0.01em"
  tab-label:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: "14px"
  stamp:
    fontFamily: "Commissioner, Segoe UI, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: "30px"
    letterSpacing: "0.06em"
rounded:
  stamp-label: "10px"
  field: "12px"
  card: "24px"
  shell: "40px"
  pill: "999px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "20px"
  space-6: "24px"
  space-8: "32px"
  space-10: "40px"
components:
  button-primary:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    padding: "0 6px"
    height: "46px"
  button-sm:
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "34px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
  chip-selected:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.pill}"
  swipe-like:
    backgroundColor: "{colors.aegean-blue}"
    textColor: "{colors.on-photo}"
    rounded: "{rounded.pill}"
    size: "64px"
  swipe-must:
    backgroundColor: "{colors.sun-yellow}"
    textColor: "{colors.on-sun}"
    rounded: "{rounded.pill}"
    size: "52px"
  swipe-nope:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.on-photo}"
    rounded: "{rounded.pill}"
    size: "52px"
  swipe-undo:
    backgroundColor: "rgba(10, 10, 10, 0.55)"
    textColor: "{colors.on-photo}"
    rounded: "{rounded.pill}"
    size: "44px"
  input:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.bone}"
    rounded: "{rounded.field}"
    padding: "0 14px"
    height: "48px"
  sheet:
    backgroundColor: "{colors.surface-dark}"
    rounded: "{rounded.card}"
    padding: "24px 20px 28px"
  match-panel:
    backgroundColor: "{colors.aegean-tint-dark}"
    textColor: "{colors.aegean-deep-dark}"
    rounded: "{rounded.card}"
    padding: "20px"
  passport-card:
    backgroundColor: "{colors.aegean-blue}"
    textColor: "{colors.on-photo}"
    rounded: "{rounded.card}"
    padding: "20px"
  tab-bar:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.ink-muted-dark}"
    typography: "{typography.tab-label}"
    height: "72px"
  photo-credit:
    textColor: "{colors.on-photo}"
    typography: "{typography.credit}"
    height: "44px"
---

# Design System: top spot

## Overview

**Creative North Star: "The Black Frame"**

top spot is a black frame around one photograph at a time. Black is the main colour because the product is the place: a black ground makes every spot photo the brightest thing on the screen, and everything the interface adds (type, buttons, the tab bar) is either black, off-white, or one of two hues that each mean exactly one thing. Blue is like. Yellow is must. Black is nope. There is no third hue, no green for success, no red for error.

The app works in two registers. **Discover and calibration are Experience surfaces**: a real photograph fills the screen edge to edge, and the interface recedes to a distance numeral, a Greek name and a column of round buttons on the right edge. **Every other screen is an Operate surface** (top, saved, you, add a spot, filters, details): flat black, hairlines instead of boxes, one primary button, generous vertical rhythm and heavy Commissioner numerals that do the hierarchy. The world lends type, palette and one signature move to those screens; navigation and controls stay ordinary mobile patterns.

The signature move is **distance first**: wherever a spot appears, the kilometres from the user's home city are the largest thing about it, the regional unit (νομός) sits directly under the number in muted type, and only then the Greek name and its Latin subtitle. A distance numeral in 800 weight with tight tracking is the brand as much as the wordmark is.

**Key Characteristics:**
- Black first (dark is the default and the only theme the UI exposes); light theme tokens exist and keep black as the heaviest element.
- Photographs full-bleed on Discover, soft-cornered everywhere else; real places in real light, no filters, no text baked in.
- Two hues, one meaning each. Hue is never decoration.
- One family for the interface (Commissioner, Greek and Latin), one for the logo only (Outfit 500, lowercase).
- Every control is a pill. Content is soft-cornered. Only a dragged card casts a shadow.
- Lowercase-led English UI; Greek spot names with a Latin subtitle; no emoji; no em dashes in UI text.
- Motion explains the swipe and confirms touches. Nothing loops except the camera viewfinder and the GPS search pulse.
- Sample data is labelled as sample wherever it appears. Photos carry their author and licence.

## Colors

A near-black ground, a bone-white ink, Aegean blue for like and sun yellow for must.

### Primary
- **Aegean Blue** (`aegean-blue`): the brand hue and the meaning "like". The heart disc, the LIKE stamp, liked pins, the active underline on tabs, progress fills (match bar, taste bars, splash bar), the active add-a-spot pill and the spot passport card. On dark, its text version is **Aegean Ink** (`aegean-ink-dark`), used for links, the first-explorer flag and inline state text, because the pure hue is too dark to read as text on black.
- **Aegean Tint / Aegean Deep** (`aegean-tint-dark`, `aegean-deep-dark`): the match panel on spot details, and nowhere else.

### Secondary
- **Sun Yellow** (`sun-yellow`) with **On Sun** (`on-sun`) for text on it: only the meaning "must". The star disc, the MUST stamp, must-visit pins, the golden ring of a passport stamp and of a "been" pin, the stamped confirmation, star ratings. Yellow never marks a warning that is not about a must; the one exception in use is the warning icon in the camera's no-signal state, which reads as "attention" next to black.

### Neutral
- **Ink Black** (`ink-black`): page ground on dark, the nope disc, the tab bar, back buttons and badges laid on photos. Also the body background outside the app column on desktop (slightly deeper, `#050505`).
- **Surface** (`surface-dark`): sheets, the rating panel, the coach-mark bubble, the selected segment of the list/map toggle, the map selection card, inputs.
- **Surface Sunk** (`surface-sunk-dark`): tracks of bars, the list/map toggle track, the "checking" status panel.
- **Line** (`line-dark`): every hairline: tab bar top edge, tab underline track, stat grid rules, secondary button and chip borders, the map card border.
- **Bone** (`bone`): ink on dark, and the primary button (an off-white pill with black text). Primary means "the one thing to do here", not a hue.
- **Ink Muted** (`ink-muted-dark`, 7.9:1 on black): the regional unit, Latin names, captions, inactive tabs, hints.
- **On Photo** (`on-photo`, `on-photo-muted`): white and a warm grey for text that sits on a photograph, always over a scrim.
- **Scrim** (`scrim-dark`): the darkest stop of every gradient that sits under text on a photo.

### Named Rules
**The One Meaning Rule.** Blue means like, yellow means must, black means nope. A hue that appears on screen must be explainable by that sentence. Hue is never used for emphasis, decoration or section colour.

**The No Third Hue Rule.** No green, no red, no orange, no teal. Success is the colour of whatever succeeded (a stamp is yellow because it is a must you visited). Errors are black panels with plain words.

**The Scrim Rule.** White text never sits directly on a photograph. Every text block on a photo has a gradient to the scrim under it, sized so the text's own line box sits on at least 55% black. Buttons on photos are solid discs, never outlines (except the shutter).

## Typography

**Display and UI Font:** Commissioner (self-hosted, weights 400, 500, 600, 700, 800; Greek and Latin), fallback Segoe UI, system-ui
**Logo Font:** Outfit 500 (self-hosted), used for the wordmark and nothing else

**Character:** Commissioner at 800 is wide-shouldered and confident for numerals and Greek names, and calm at 400 for sentences, so Greek spot names and English UI share one voice. Outfit's quiet geometry keeps the lowercase wordmark from shouting.

### Hierarchy
Hierarchy is built from weight and size together. 800 carries distances, names, titles and stamps; 700 carries tab labels and inline emphasis; 600 carries buttons and chips; 400 to 500 carry text. All numerals that count or measure use tabular figures (`tnum`).

- **Numeral XL** (800, 64/60, -0.03em): the stamp count on the passport card. One per app.
- **Distance Hero** (800, 56/52, -0.03em): the km on a swipe card. The largest type on Discover, always.
- **Distance Detail** (800, 48/46, -0.03em): the km at the top of spot details.
- **Display** (800, 40/42, -0.02em): one onboarding or confirmation headline per screen ("Greece, one exact spot at a time.", "this is your taste so far.", "it's live."). Wrap balanced.
- **Screen Title** (800, 32/36, -0.02em): tab screen titles ("top spots", "saved", "you") and the empty deck headline.
- **Name Detail** (800, 26/30, -0.01em): the Greek name on spot details.
- **Distance Tile** (800, 24/26): km on a saved grid tile; also the rating figure on details.
- **Name Card** (800, 22/26, -0.01em): the Greek name on a swipe card.
- **Section Title** (800, 20/24): "your taste", "home city", "first explorer", empty-state titles, the coach mark title. Sheet titles use 24/28.
- **Distance Row** (800, 20/22): km in a list row with a 72px thumbnail (top list, map selection card).
- **Body Reading** (400, 16/24): the spot description on details. Measure stays under 40ch on a phone by construction.
- **Body** (400, 15/22): sentences everywhere else; max 34ch on onboarding.
- **Label** (600, 15/20, -0.01em) and **Label Small** (600, 14/20): buttons, chips, field labels (those use 700).
- **Meta** (500, 13/18): regional unit, counts, hints under fields.
- **Caption** (500, 12/16): sample-data notes, the regional unit in compact rows.
- **Credit** (500, 11/14, +0.01em): the photo credit line. The only type below 12px besides tab labels.
- **Stamp** (800, 26/30, +0.06em, uppercase): LIKE, NOPE, MUST while dragging. The only uppercase in the app.

### Named Rules
**The Distance First Rule.** In any element that shows a spot, the distance is set in the largest, heaviest style of that element, the regional unit follows directly under it in Meta or Caption muted, then the Greek name, then the Latin name. Never reorder, never put the name above the number.

**The Lowercase Rule.** Buttons, chips, tabs, titles and the wordmark are lowercase. Sentences (descriptions, hints, disclaimers) are sentence case. Greek names keep their native case. Only the drag stamps are uppercase.

**The Tracking Ladder Rule.** Tracking tightens as size grows: -0.03em at 48px and above, -0.02em at 32 to 40px, -0.01em at 22 to 26px and on labels, 0 on body, +0.01em on the 11px credit, +0.06em on the uppercase stamps. Never one value for all sizes.

## Layout

The app is a single 390-wide mobile column. On a phone it fills `100dvh`; at 520px viewport width and above it sits centred in a 390 × min(844, 100dvh − 32) column with a 40px radius and a 1px `#262626` outline, on `#050505`. There is never a fake notch, status bar or device frame. Safe-area insets pad the shell top and bottom.

**Structure.** Onboarding screens (splash, welcome, calibration, ready) are full-screen with no tab bar. In the app, a routed screen fills the space above a 72px tab bar; spot details and filters are layers above both. Tab screens scroll inside their own region (`.scroll`), the tab bar never scrolls.

**Gutters and rhythm.** Tab screens and details use a 20px side gutter (`space-5`), onboarding uses 24px (`space-6`), photo overlays on Discover use 20px left and 16px right (the swipe rail). Vertical rhythm on tab screens: 24px between a title block and its controls, 32px between sections (profile), 24px between blocks on spot details, 16px between list rows, 10px between grid tiles. Off-scale values (14, 18, 22px) are snapped to the 4px scale (12 or 16 for 14; 16 or 20 for 18; 24 for 22); `space-5` (20px) and `space-10` (40px) are named tokens.

**Discover composition.** Photo fills the area above the tab bar. Header row (64px): wordmark left at 20px, filter text button right ("all greece ▾"). Info block bottom-left: inset 20px left, 28px bottom, 100px right so it never runs under the swipe rail. Swipe rail bottom-right: 16px from the right edge, 24px from the bottom, 14px gaps, top to bottom: undo, nope, must, like.

**Density.** One primary action per screen. Lists are text and thumbnails on the ground with no card boxes; boxed panels are reserved for state (match panel, rating panel, stamped confirmation, passport card).

### Named Rules
**The Right Thumb Rule.** All swipe actions live in one column at the right edge, within thumb reach, with the biggest (like) lowest. Nothing else interactive sits in that column.

## Elevation & Depth

The system is flat. Depth comes from the photograph, from scrims and from black against bone, not from shadows. Exactly one element ever casts a shadow: the swipe card while it is lifted (dragged, flying out or flying back in on undo).

### Shadow Vocabulary
- **Lifted card** (`box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6)` dark, `0 18px 40px rgba(0, 0, 0, 0.3)` light): only while the top card is lifted. Appears with the 24px corner radius.

Non-shadow depth:
- **Next card**: sits under the top card at scale 0.92 with 24px corners and a black dim at 45% opacity; both relax to 1 and 0 as the top card travels (progress = (|x| + |y|) / 160, capped at 1).
- **Backdrops**: sheets dim the app with black at 60%. The coach mark dims with black at 78% via a spotlight ring around the real control.
- **Scrims**: gradients from transparent to black under any text on a photo (see Components, Photo).

### Named Rules
**The One Shadow Rule.** If it is not a card in the air, it has no shadow. Separate with hairlines (`line`), spacing and the ground colour.

## Shapes

**Controls are pills, content is soft-cornered.** Every interactive control uses `rounded.pill`: buttons, chips, swipe discs, the add-a-spot tab pill, the list/map segmented toggle, badges on photos. Content containers use `rounded.card` (24px): sheets (top corners), saved tiles, the match panel, the passport card, the rating panel, the map, the map selection card, the published-spot photo. Inputs and small square thumbnails (72px and 64px) use `rounded.field` (12px). The drag stamps use 10px.

The Discover card is the exception: full-bleed with no radius at rest, and it takes 24px corners only while lifted (radius animates 0 → 24 in 150 ms ease-out on drag start, back to 0 in 200 ms when it springs home).

Circles carry the passport: a stamp is a 96px postmark (1.5px dashed `ink-muted` ring, 4px inset, a photo circle with a 3px inset sun-yellow ring), tilted by a seeded −7° to +7° per spot so the same stamp always sits the same way. Empty slots are the same circle in a 1.5px dashed `line` ring.

## Components

### Buttons
Minimal at rest, playful when touched.
- **Shape:** pill (`rounded.pill`), 46px tall (34px small), label 15/20 600 lowercase, 6px icon gap, no arrows.
- **Primary:** bone fill, black text. One per screen.
- **Secondary:** transparent, 1px `line` border, ink text; border goes to ink on hover (fine pointers only).
- **Ghost:** text with a 1.5px Aegean Ink underline at 5px offset (3px on hover). Used for low-stakes exits ("got it").
- **Press:** scale 0.94 instantly (80 ms) on press, springs back over 350 ms on `cubic-bezier(.34, 1.56, .64, 1)`. Disabled: 35% opacity, no press.
- **Focus:** 2px Aegean Ink outline at 3px offset, instant.

### Swipe actions (signature component)
Solid discs laid on the photo: like 64px blue with a 28px filled heart, must 52px yellow with a 22px filled star, nope 52px black with a 1.5px inset white ring (70%) and a 22px bold X, undo a 44px disc on `rgba(10,10,10,.55)` with a 22px bold counter-clockwise arrow (visible on bright photos, 44px to hit). The rail has 12px between the verdict discs and 16px under undo, which is not a verdict. Press scales to 0.86 (80 ms) and springs back over 400 ms on the overshoot curve. On fine pointers only: the X turns 90°, the heart beats (700 ms), the star wiggles (500 ms), undo winds back 70°.

### Swipe card and deck
The card follows the finger 1:1 (Framer Motion drag, no momentum). Physics, as implemented in `src/components/SwipeDeck.tsx`:
- **Commit threshold:** 110px horizontally (like right, nope left) or 110px up for must (only while |x| < 130).
- **Flick:** a release faster than 500 px/s (measured over the last 100 ms of samples) commits even below the threshold, as long as the card travelled at least 30px in that direction. A pause before lifting reads as "deciding" and springs back.
- **Rotation:** x / 16 degrees while dragging, clamped to ±12° (reduced motion: none); a like or nope fly-out turns on to ±18°.
- **Drag stamps:** LIKE (blue, −10°, top-left at 132px), NOPE (black with white border, +10°, top-right), MUST (yellow, −4°, centred at 34% height); opacity = distance / 110, MUST only while the drag is mostly upward.
- **Fly out:** 420 ms to the exit point (like x +520 y +80, nope x −520 y +80, must x × 0.5 y −900) on `cubic-bezier(.4, 0, .6, 1)` for a button swipe (starts from rest) and `cubic-bezier(.2, .7, .4, 1)` for a released drag (starts at finger speed, no seam); opacity holds at 1 for the first half and falls to 0 linearly in the second, so a photo never ghosts over the next one; radius to 24px in 150 ms. The swipe commits only when the card is fully gone.
- **Lock:** no new swipe until 140 ms after commit; the next card is promoted before paint so it never jumps.
- **Spring home:** below threshold, x and y return on a spring (stiffness 300, damping 25) seeded with the finger's release velocity.
- **Undo:** the last card flies back in from the side it left on the same spring, opacity 0 → 1 in 200 ms on `cubic-bezier(.23, 1, .32, 1)`; input is locked only for the first 200 ms.
- **Card face:** photo, top scrim, bottom scrim, info block (distance hero, unit, Greek name, Latin name), stamps. Tapping (no drag) opens spot details.

### Photo
Every image of a spot is one `Photo` primitive: a box with a fixed size and the spot's dominant colour as background, the photograph laid on top with `object-fit: cover` and a per-photo focal point (`object-position`), fading in once decoded. If the photo fails or the spot has none, the postcard illustration (`Scene`) is drawn instead. Photographs are portrait masters at 240, 640 and 1080 px wide in WebP, chosen with `srcset`/`sizes`. Text on a photo always sits over a scrim gradient. Credits for CC-licensed photos appear on spot details, on the welcome screen, and on screens that show a sample upload photo, never on swipe cards or thumbnails.

### Photo credit
A single quiet line, "sample photo {author} · {licence} · cropped" with a small up-right arrow, in Credit type (11/14 500): white at 85% over a short scrim at the bottom-right of a hero photo (top-right when the bottom carries a badge), or `ink-muted` below the button on the welcome screen. "sample photo" doubles as the sample-data label, since the first explorer shown on a spot did not take its photo. The whole line is one link to the Wikimedia Commons file page, with a 44px tall hit area. It is the only element in the app below 12px besides tab labels.

### Chips
- **Style:** pill, 1px `line` border, transparent, Label Small (14px 600). 36px tall with 8px gaps; an invisible `::before` extends the hit area to 44px.
- **Selected:** bone fill, black text, bone border (`aria-pressed="true"`). Press scales to 0.92.

### Tabs (underline)
Leaderboards and saved lists: 44px tall text tabs (15px 700, tabular numbers for counts), 20px apart, on a 1px `line` baseline; the selected tab is ink with a 3px Aegean Blue underline, others are `ink-muted`.

### Segmented toggle
List / map on Saved: a `surface-sunk` pill track with 3px padding holding two 44px icon buttons; the selected one is a `surface` pill with an ink icon. Segments are 44 × 44px, the track 50px tall. The coach mark measures the real toggle (`data-coach-target`) for its ring.

### Inputs
48px tall, `surface` fill, 1px `line` border, `rounded.field`, 16px text (prevents iOS zoom), muted placeholder, Aegean Ink caret, focus ring as buttons. Help text in Meta muted under the field.

### Sheets and dialogs
Bottom sheets (filters) slide up from 100% in 340 ms on the iOS drawer curve `cubic-bezier(.32, .72, 0, 1)` and leave in 240 ms on the same curve, over a black 60% backdrop that fades in 240 ms and out 200 ms on `cubic-bezier(.23, 1, .32, 1)`. `surface` fill, 24px top corners, 24px top / 20px side / 28px bottom padding, 24px title row with a 44px close button. Spot details is a full-height layer using the same motion. Escape and outside tap close; focus is trapped.

### Navigation (tab bar)
72px tall, `ink-black` ground, 1px `line` top edge, five equal columns: discover (compass), top (trophy), add a spot (camera, as a 52 × 36 pill), saved (bookmark), you (user). Icons 24px, Fill when active and Bold otherwise; labels 11px 700; active is ink, inactive is `ink-muted`. The add pill is bone with a black icon, and Aegean Blue with a white icon while on the add screen. Press scales to 0.92. The prototype keeps the tab bar opaque below the photo on Discover (the design-system README describes it on top of the photo; the prototype wins).

### Match panel
`aegean-tint` fill, `aegean-deep` text, 24px corners, 20px padding: "76% match" in 800 tabular, an 8px Aegean Blue bar on a black track filling from the left after 200 ms, and one plain sentence about the user's taste.

### Spot passport
The Aegean Blue card on "you": stamp count in Numeral XL, regional units covered "n / 74" right-aligned, a 6px white progress bar on 28% white, and one sentence in `on-accent-muted`. Below it, the stamps grid (three columns, 10px column gap, 24px row gap) with an empty "your first stamp" / "next stamp" slot. A new stamp lands with a 420 ms scale 1.35 → 0.96 → 1 settle.

### Map
Greece in `#2a2a2a` land on `#111318` sea with `#3a3a3a` coasts, 350:420 aspect, 24px corners. Pins: must yellow, liked blue, been black with a yellow ring, home city a ring. 18px pins, 26px when selected, with a 2px ground-coloured border. Each pin has an invisible 44px hit area; "been" is `ink-black` with a sun-yellow ring in both themes.

### Coach mark
First visit to Saved: the real list/map toggle is ringed in 2px white with a 2000px black 78% spread around it; a 264px `surface` bubble with a 16px rotated-square pointer sits below with a title, one sentence and two small buttons ("got it" ghost, "show the map" primary). Fades in for 260 ms after a 320 ms delay so it lands on the settled page.

### Camera (add a spot)
Full-screen viewfinder with a slow 9 s drift (scale 1.05 → 1.1, ±8px, alternate) so it reads as live, a top and bottom black gradient, a 220px reticle of four 28px white corner brackets, a status pill top-left (searching: black with a pulsing crosshair; locked: Aegean Blue with the place and ±6 m; no signal: a black panel with a yellow warning icon, one sentence and "try again"), the hint line, and a 76px white ring shutter that only works once GPS locks. Shutter fires a 380 ms white flash.

### Motion summary
- **Easings:** `--ease-out` `cubic-bezier(.23, 1, .32, 1)` (entrances, bars, backdrops), `--ease-drawer` `cubic-bezier(.32, .72, 0, 1)` (sheets), `--ease-spring` `cubic-bezier(.34, 1.56, .64, 1)` (press release only), screen enter `cubic-bezier(.2, .8, .2, 1)`.
- **Screen change:** new screen rises 14px and fades in over 280 ms; Discover, Welcome and the camera fade in over 240 ms.
- **Splash:** wordmark settles in (520 ms, from 10px below and 0.96 scale) while a 72 × 3 px blue bar fills over 1100 ms; the splash ends at 1350 ms.
- **Bars:** fill with `scaleX` over 600 ms on `--ease-out`, staggered 70 ms on the ready screen.
- **Press:** 80 ms in, 300 to 400 ms spring out; rows and cards 0.97, small icons 0.92, buttons 0.94, swipe discs 0.86.
- **Loops:** only the viewfinder drift and the GPS search pulse (1.2 s, opacity 1 → 0.45).
- **Reduced motion:** cards slide off without rotation; drift, pulse, splash animations, screen rises and sheet slides are removed; fades shorten to 120 ms; hover animations never run on touch.

## Do's and Don'ts

### Do:
- **Do** put the distance first and largest on every spot: Distance Hero 56px on the card, 48px on details, 24px on a tile, 20px in a row, with the regional unit directly under it.
- **Do** keep every photo inside the `Photo` primitive: fixed box, dominant-colour fill, `object-fit: cover`, focal point, fade-in on decode, postcard on error.
- **Do** lay a scrim under every piece of text on a photograph, and use solid discs for buttons on photos.
- **Do** credit CC-licensed photos with author, licence and a link to the Commons file page on spot details and on the welcome screen.
- **Do** label sample data as sample (ratings, explorers, engagement, simulated location, sample upload photos).
- **Do** use one primary (bone) button per screen, lowercase, saying what happens ("teach it my taste", "apply filters", "publish this spot").
- **Do** respond on press: scale down within 80 ms, spring back on release.
- **Do** keep touch targets at least 44 × 44px, using an invisible hit area when the visual is smaller (pins, chips, credit line).
- **Do** use tabular figures for every distance, count and rating.

### Don't:
- **Don't** introduce a third hue. No green for success, no red for nope or errors.
- **Don't** use blue or yellow for anything that does not mean like or must.
- **Don't** put a shadow on anything but a lifted swipe card.
- **Don't** put the photo credit, a match percentage or any stat on the swipe card.
- **Don't** draw a phone frame, notch, status bar or fake camera chrome (no REC dot, no battery).
- **Don't** apply filters, tints or blur to photographs as style. The viewfinder's focus blur while GPS searches is the one state-driven exception.
- **Don't** use Outfit for anything but the wordmark, or capital letters in the wordmark.
- **Don't** use em dashes, emoji or arrows in UI text or button labels.
- **Don't** animate layout properties; move with `transform` and `opacity` only, and never loop anything but the viewfinder and the GPS pulse.
- **Don't** claim something the mockup does not do (for example that the sample photos were taken in the app).
