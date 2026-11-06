// App state: one reducer, no React, so it can be unit-tested. The provider in AppState.tsx
// wraps it in a context and saves the persistent part to localStorage.
// Ported from initialState(), commit(), undo(), stamp(), rate() and publish() in
// docs/prototype/Main.dc.html.

import { AXES, type Category, type Spot, type SwipeAction, type Vibe } from '../data/types';
import { BY_ID, CALIBRATION, CITIES, type DistanceId } from '../data/spots';
import { learnFromStamp, learnFromStars, learnFromSwipe, neutralTaste } from '../lib/recommender';
import type { BoardId } from '../lib/leaderboard';

export type Screen = 'splash' | 'welcome' | 'calib' | 'ready' | 'app';
export type City = keyof typeof CITIES;
export type SavedTab = 'must' | 'liked' | 'been';

export interface HistoryEntry {
  id: string;
  action: SwipeAction;
  before: Vibe;
  calib: boolean;
}

export interface UploadDraft {
  step: 'camera' | 'details';
  name: string;
  cat: Category;
  vibes: (typeof AXES)[number][];
  shotAt: string;
}

export interface State {
  screen: Screen;
  /** Where the user was before the splash, so a reload goes back there. */
  resume: Screen;
  taste: Vibe;
  swiped: Record<string, SwipeAction>;
  history: HistoryEntry[];
  liked: string[];
  must: string[];
  been: string[];
  beenAt: Record<string, string>;
  ratings: Record<string, number>;
  dist: DistanceId;
  cats: Category[];
  city: City;
  board: BoardId;
  savedTab: SavedTab;
  savedView: 'list' | 'map';
  savedGuide: 'unseen' | 'show' | 'done';
  mapSel: string | null;
  detailId: string | null;
  filtersOpen: boolean;
  up: UploadDraft;
  published: boolean;
  uploads: Spot[];
}

export const ALL_CATS: Category[] = ['view', 'beach', 'nature', 'city'];
export const emptyDraft = (): UploadDraft => ({ step: 'camera', name: '', cat: 'beach', vibes: [], shotAt: '' });

export function initialState(): State {
  return {
    screen: 'splash', resume: 'welcome', taste: neutralTaste(), swiped: {}, history: [], liked: [], must: [], been: [],
    beenAt: {}, ratings: {}, dist: 'all', cats: [...ALL_CATS], city: 'Athens', board: 'top', savedTab: 'must',
    savedView: 'list', savedGuide: 'unseen', mapSel: null, detailId: null, filtersOpen: false, up: emptyDraft(),
    published: false, uploads: [],
  };
}

export type Action =
  | { type: 'splashDone' }
  | { type: 'go'; screen: Screen }
  | { type: 'swipe'; action: SwipeAction; id: string }
  | { type: 'undo' }
  | { type: 'stamp'; id: string; at: string }
  | { type: 'rate'; id: string; stars: number }
  | { type: 'openDetail'; id: string | null }
  | { type: 'filters'; open: boolean }
  | { type: 'applyFilters'; dist: DistanceId; cats: Category[] }
  | { type: 'set'; patch: Partial<Pick<State, 'board' | 'savedTab' | 'savedView' | 'savedGuide' | 'mapSel' | 'city'>> }
  | { type: 'draft'; patch: Partial<UploadDraft> }
  | { type: 'publish'; spot: Spot; at: string }
  | { type: 'newUpload' }
  | { type: 'reset' };

export function findSpot(s: Pick<State, 'uploads'>, id: string): Spot | undefined {
  return BY_ID[id] ?? s.uploads.find((u) => u.id === id);
}

export function allSpots(s: Pick<State, 'uploads'>): Spot[] {
  return [...Object.values(BY_ID), ...s.uploads];
}

/** Swipes after onboarding. Picks the exploration slot and enables undo. */
export function swipeCount(s: Pick<State, 'history'>): number {
  return s.history.filter((h) => !h.calib).length;
}

const without = (list: string[], id: string) => list.filter((x) => x !== id);

export function reducer(st: State, a: Action): State {
  switch (a.type) {
    case 'splashDone':
      return st.screen === 'splash' ? { ...st, screen: st.resume } : st;

    case 'go':
      return { ...st, screen: a.screen, resume: a.screen === 'splash' ? st.resume : a.screen };

    case 'swipe': {
      const s = findSpot(st, a.id);
      if (!s) return st;
      const calib = st.screen === 'calib';
      const swiped = { ...st.swiped, [a.id]: a.action };
      let liked = without(st.liked, a.id);
      let must = without(st.must, a.id);
      if (a.action === 'like') liked = [a.id, ...liked];
      if (a.action === 'must') must = [a.id, ...must];
      const next: State = {
        ...st, taste: learnFromSwipe(st.taste, s.vibe, a.action), swiped, liked, must,
        history: [...st.history, { id: a.id, action: a.action, before: { ...st.taste }, calib }],
      };
      if (calib && CALIBRATION.every((c) => swiped[c])) return { ...next, screen: 'ready', resume: 'ready' };
      return next;
    }

    case 'undo': {
      const h = st.history.filter((x) => !x.calib);
      if (!h.length) return st;
      const last = h[h.length - 1];
      const swiped = { ...st.swiped };
      delete swiped[last.id];
      return {
        ...st, taste: last.before, swiped, history: st.history.slice(0, -1),
        liked: without(st.liked, last.id), must: without(st.must, last.id),
      };
    }

    case 'stamp': {
      const s = findSpot(st, a.id);
      if (!s) return st;
      return {
        ...st, taste: learnFromStamp(st.taste, s.vibe), swiped: { ...st.swiped, [a.id]: st.swiped[a.id] ?? 'must' },
        beenAt: { ...st.beenAt, [a.id]: a.at }, been: [a.id, ...without(st.been, a.id)],
      };
    }

    case 'rate': {
      const s = findSpot(st, a.id);
      if (!s || st.ratings[a.id]) return st;
      return { ...st, ratings: { ...st.ratings, [a.id]: a.stars }, taste: learnFromStars(st.taste, s.vibe, a.stars) };
    }

    case 'openDetail':
      return { ...st, detailId: a.id };

    case 'filters':
      return { ...st, filtersOpen: a.open };

    case 'applyFilters':
      return { ...st, dist: a.dist, cats: [...a.cats], filtersOpen: false };

    case 'set':
      return { ...st, ...a.patch };

    case 'draft':
      return { ...st, up: { ...st.up, ...a.patch } };

    case 'publish':
      return {
        ...st, uploads: [...st.uploads, a.spot], been: [a.spot.id, ...st.been],
        beenAt: { ...st.beenAt, [a.spot.id]: a.at }, published: true,
      };

    case 'newUpload':
      return { ...st, published: false, up: emptyDraft() };

    case 'reset':
      return { ...initialState(), screen: 'splash', resume: 'welcome' };
  }
}

/** Builds the spot for a new upload. Chosen vibes are set to 0.9, the rest to 0.2. */
export function makeUpload(
  n: number,
  draft: UploadDraft,
  fix: { place: string; unit: string; lat: number; lng: number },
  view: Pick<Spot, 'time' | 'ruin' | 'water'>,
  /** The viewfinder photo the upload was "taken" with, so every screen shows the same one. */
  photo?: string,
): Spot {
  const vibe = {} as Vibe;
  AXES.forEach((a) => { vibe[a] = draft.vibes.includes(a) ? 0.9 : 0.2; });
  return {
    id: 'u' + (n + 1), name: draft.name.trim(), latin: fix.place, unit: fix.unit, lat: fix.lat, lng: fix.lng, cat: draft.cat,
    time: view.time, ruin: view.ruin, water: view.water, vibe, desc: 'Added by you, on site.',
    stats: { views: 1, likes: 0, musts: 0, nopes: 0 }, rating: { n: 0, sum: 0, thisWeek: 0, lastWeek: 0 },
    explorer: { handle: 'you', when: 'today' }, mine: true, ...(photo ? { photo } : {}),
  };
}

/** "5 Nov" */
export function todayLabel(d: Date = new Date()): string {
  return d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
}

// ---- persistence -------------------------------------------------------------------------

const KEY = 'topspot:v1';

/** Only the user's data and preferences are saved; open sheets and drafts are not. */
const PERSISTED = [
  'resume', 'taste', 'swiped', 'history', 'liked', 'must', 'been', 'beenAt', 'ratings', 'dist', 'cats', 'city',
  'board', 'savedTab', 'savedView', 'savedGuide', 'uploads',
] as const satisfies readonly (keyof State)[];

export function serialize(st: State): string {
  const out: Partial<State> = {};
  PERSISTED.forEach((k) => { (out as Record<string, unknown>)[k] = st[k]; });
  return JSON.stringify(out);
}

/** Merges saved data over a fresh state. Anything missing or broken falls back to the default. */
export function hydrate(raw: string | null): State {
  const base = initialState();
  if (!raw) return base;
  try {
    const saved = JSON.parse(raw) as Partial<State>;
    if (!saved || typeof saved !== 'object') return base;
    const merged = { ...base };
    PERSISTED.forEach((k) => {
      if (saved[k] !== undefined) (merged as Record<string, unknown>)[k] = saved[k];
    });
    // A "show" coach mark that was never dismissed comes back as unseen.
    if (merged.savedGuide === 'show') merged.savedGuide = 'unseen';
    if (merged.resume === 'splash') merged.resume = 'welcome';
    return { ...merged, screen: 'splash' };
  } catch {
    return base;
  }
}

export function load(): State {
  try {
    return hydrate(window.localStorage.getItem(KEY));
  } catch {
    return initialState();
  }
}

export function save(st: State): void {
  try {
    window.localStorage.setItem(KEY, serialize(st));
  } catch {
    // Private mode or storage full: the app keeps working, it just will not remember.
  }
}
