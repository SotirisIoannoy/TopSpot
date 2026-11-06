// Content-based recommender. Pure functions, no React, so it can be unit-tested and later
// moved to a backend unchanged. Ported from docs/prototype/Main.dc.html.

import { AXES, type Category, type Spot, type SwipeAction, type Vibe } from '../data/types';
import { AXIS_ADJ } from '../data/spots';
import { km } from './geo';
import { SEASON_FACTOR, type Season } from './season';

/** How strongly each signal pulls the taste toward a spot (negative pushes it away). */
export const RATE = { like: 0.25, must: 0.5, nope: -0.15, stamp: 0.6 } as const;

/** Every 10th card is an exploration card from the bottom half of the ranking. */
export const EXPLORE_EVERY = 10;

export function neutralTaste(): Vibe {
  const t = {} as Vibe;
  AXES.forEach((a) => { t[a] = 0.5; });
  return t;
}

function clamp(x: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, x));
}

function axis(v: Partial<Vibe>, a: (typeof AXES)[number]): number {
  return v[a] ?? 0.5;
}

/**
 * Centered cosine similarity mapped to 0..1. Both vectors are shifted by -0.5 so neutral
 * means 0. Returns 0.5 when either vector is (almost) all neutral.
 */
export function matchOf(taste: Vibe, vibe: Partial<Vibe>): number {
  let dot = 0;
  let nt = 0;
  let nv = 0;
  AXES.forEach((a) => {
    const x = taste[a] - 0.5;
    const y = axis(vibe, a) - 0.5;
    dot += x * y;
    nt += x * x;
    nv += y * y;
  });
  if (nt < 1e-6 || nv < 1e-6) return 0.5;
  return (dot / Math.sqrt(nt * nv) + 1) / 2;
}

/** Rocchio-style step: t += rate * (v - t), clamped to [0, 1]. Returns a new vector. */
export function learn(taste: Vibe, vibe: Partial<Vibe>, rate: number): Vibe {
  const t = { ...taste };
  AXES.forEach((a) => { t[a] = clamp(t[a] + rate * (axis(vibe, a) - t[a]), 0, 1); });
  return t;
}

export function learnFromSwipe(taste: Vibe, vibe: Partial<Vibe>, action: SwipeAction): Vibe {
  return learn(taste, vibe, RATE[action]);
}

export function learnFromStamp(taste: Vibe, vibe: Partial<Vibe>): Vibe {
  return learn(taste, vibe, RATE.stamp);
}

/** 1 to 5 stars on site: 3 is neutral, 5 pulls like a strong like, 1 pushes away. */
export function starRate(stars: number): number {
  return (stars - 3) * 0.15;
}

export function learnFromStars(taste: Vibe, vibe: Partial<Vibe>, stars: number): Vibe {
  return learn(taste, vibe, starRate(stars));
}

/**
 * Percentile of a view count among all spots (0 = fewest views, 1 = most).
 * Ties take the position of the first equal value, as in the prototype.
 */
export function viewsPercentile(allViews: number[]): (views: number) => number {
  const sorted = [...allViews].sort((a, b) => a - b);
  return (v) => (sorted.length > 1 ? sorted.indexOf(v) / (sorted.length - 1) : 0.5);
}

export interface DeckOptions {
  taste: Vibe;
  home: [number, number];
  maxKm: number;
  cats: Category[];
  /** Ids already swiped. */
  swiped: Record<string, unknown>;
  /** Number of swipes so far, not counting calibration. Picks the exploration slot. */
  swipeCount: number;
  season: Season;
}

export interface Ranked {
  spot: Spot;
  km: number;
  match: number;
  score: number;
}

/** score = match x season x freshness x proximity */
export function scoreOf(match: number, cat: Category, season: Season, viewsPct: number, distKm: number, maxKm: number): number {
  const fresh = 1 + 0.1 * (1 - viewsPct);
  const prox = 1 + 0.05 * (1 - Math.min(1, distKm / Math.min(maxKm, 1200)));
  return match * SEASON_FACTOR[cat][season] * fresh * prox;
}

/**
 * The Discover deck. Spots the user added are never shown to them. When the next card is
 * an exploration slot (every 10th), a spot from the bottom half moves to the front. The
 * pick is deterministic so the deck does not reshuffle on every render.
 */
export function buildDeck(spots: Spot[], o: DeckOptions): Ranked[] {
  const pct = viewsPercentile(spots.map((s) => s.stats.views));
  let list = spots
    .filter((s) => !o.swiped[s.id] && !s.mine && o.cats.includes(s.cat))
    .map((s) => ({ spot: s, km: km(o.home, [s.lat, s.lng]), match: matchOf(o.taste, s.vibe) }))
    .filter((r) => r.km <= o.maxKm)
    .map((r) => ({ ...r, score: scoreOf(r.match, r.spot.cat, o.season, pct(r.spot.stats.views), r.km, o.maxKm) }))
    .sort((a, b) => b.score - a.score);

  const n = o.swipeCount;
  if ((n + 1) % EXPLORE_EVERY === 0 && list.length > 3) {
    const bottom = list.slice(Math.ceil(list.length / 2));
    const pick = bottom[n % bottom.length];
    list = [pick, ...list.filter((r) => r.spot.id !== pick.spot.id)];
  }
  return list;
}

/** Calibration cards still to swipe, in their fixed order. */
export function calibrationDeck(ids: string[], swiped: Record<string, unknown>): string[] {
  return ids.filter((id) => !swiped[id]);
}

/** The "why we picked this" line on the spot details screen. */
export function whyPicked(taste: Vibe, vibe: Partial<Vibe>): string {
  const axes = AXES.filter((a) => taste[a] >= 0.6 && axis(vibe, a) >= 0.6).sort(
    (a, b) => taste[b] * axis(vibe, b) - taste[a] * axis(vibe, a),
  );
  if (!axes.length) return 'Different from what you usually pick. Swipe on it and top spot learns either way.';
  if (axes.length === 1) return 'You keep choosing ' + AXIS_ADJ[axes[0]] + ' spots.';
  return 'You keep choosing ' + AXIS_ADJ[axes[0]] + ', ' + AXIS_ADJ[axes[1]] + ' spots.';
}

/**
 * Keep the cards already on screen in place. If the top card is still in the deck it stays on
 * top; if it was swiped, the card that was shown under it takes its place. The next card stays
 * the same as long as the top card does. Everything else follows the fresh ranking.
 */
export function keepShown<T extends { spot: { id: string } }>(ranked: T[], shown: { top?: string; next?: string }): T[] {
  const find = (id?: string) => (id ? ranked.find((r) => r.spot.id === id) : undefined);
  const top = find(shown.top);
  const pinned = top ? [top, find(shown.next)] : [find(shown.next)];
  const keep = pinned.filter((r): r is T => !!r);
  if (!keep.length) return ranked;
  return [...keep, ...ranked.filter((r) => !keep.includes(r))];
}
