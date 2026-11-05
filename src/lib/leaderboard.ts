// Leaderboards from on-site star ratings. Pure functions, ported from docs/prototype/Main.dc.html.

import type { Spot } from '../data/types';

export type BoardId = 'top' | 'gems' | 'rising';

/** Ratings needed before a spot's own average outweighs the overall mean. */
export const BAYES_C = 20;
export const BOARD_SIZE = 10;

export interface RatingSummary {
  n: number;
  sum: number;
  thisWeek: number;
  lastWeek: number;
  avg: number;
  /** "4.7", or "" with no ratings. */
  avgLabel: string;
  /** "1 rating", "1,234 ratings". */
  countLabel: string;
}

/** The spot's sample ratings plus the user's own rating, if they gave one. */
export function ratingOf(spot: Pick<Spot, 'rating'>, mine?: number): RatingSummary {
  const base = spot.rating ?? { n: 0, sum: 0, thisWeek: 0, lastWeek: 0 };
  const n = base.n + (mine ? 1 : 0);
  const sum = base.sum + (mine || 0);
  const avg = n ? sum / n : 0;
  return {
    n,
    sum,
    thisWeek: base.thisWeek + (mine ? 1 : 0),
    lastWeek: base.lastWeek,
    avg,
    avgLabel: n ? avg.toFixed(1) : '',
    countLabel: n === 1 ? '1 rating' : n.toLocaleString('en-US') + ' ratings',
  };
}

/** Mean star value over every rating given (not the mean of the averages). */
export function overallMean(rts: RatingSummary[]): number {
  const sum = rts.reduce((a, r) => a + r.sum, 0);
  const n = rts.reduce((a, r) => a + r.n, 0);
  return sum / Math.max(1, n);
}

/**
 * Bayesian average: C ratings at the overall mean are added to every spot, so a spot with
 * one 5-star rating cannot outrank one with 900 ratings at 4.8.
 */
export function bayesian(rt: Pick<RatingSummary, 'sum' | 'n'>, mean: number, c: number = BAYES_C): number {
  return (rt.sum + c * mean) / (rt.n + c);
}

export interface BoardRow<T> {
  item: T;
  rank: number;
  /** Big number on the right, the average stars. */
  stat: string;
  /** Small line under it. */
  sub: string;
}

/**
 * One leaderboard. `items` are the spots in range, each with its rating summary; spots
 * without ratings are left out. Returns the top 10.
 */
export function board<T extends { rt: RatingSummary }>(items: T[], id: BoardId): BoardRow<T>[] {
  const rated = items.filter((s) => s.rt.n > 0);
  const mean = overallMean(rated.map((s) => s.rt));
  const bayes = (s: T) => bayesian(s.rt, mean);
  let list: { item: T; stat: string; sub: string }[];

  if (id === 'top') {
    list = [...rated].sort((a, b) => bayes(b) - bayes(a)).map((s) => ({ item: s, stat: s.rt.avgLabel, sub: s.rt.countLabel }));
  } else if (id === 'gems') {
    // Hidden gems: in the lowest 30% by number of ratings, then by Bayesian average.
    const counts = rated.map((s) => s.rt.n).sort((a, b) => a - b);
    const cut = counts[Math.floor(counts.length * 0.3)] || 0;
    list = rated
      .filter((s) => s.rt.n <= cut)
      .sort((a, b) => bayes(b) - bayes(a))
      .map((s) => ({ item: s, stat: s.rt.avgLabel, sub: s.rt.countLabel }));
  } else {
    // Rising: more ratings this week than last week.
    const growth = (s: T) => (s.rt.thisWeek + 1) / (s.rt.lastWeek + 1);
    list = rated
      .filter((s) => s.rt.thisWeek >= 2)
      .sort((a, b) => growth(b) - growth(a))
      .map((s) => ({ item: s, stat: s.rt.avgLabel, sub: '+' + s.rt.thisWeek + ' this week' }));
  }
  return list.slice(0, BOARD_SIZE).map((r, i) => ({ ...r, rank: i + 1 }));
}
