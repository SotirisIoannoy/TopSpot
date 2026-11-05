import { describe, expect, it } from 'vitest';
import { SPOTS } from '../data/spots';
import { BAYES_C, bayesian, board, overallMean, ratingOf, type RatingSummary } from './leaderboard';

const r = (n: number, avg: number, thisWeek = 0, lastWeek = 0) => ({ rating: { n, sum: n * avg, thisWeek, lastWeek } });
const item = (id: string, n: number, avg: number, tw = 0, lw = 0) => ({ id, rt: ratingOf(r(n, avg, tw, lw)) });

describe('ratingOf', () => {
  it('summarises the sample ratings', () => {
    const rt = ratingOf(r(1234, 4.5, 7, 3));
    expect(rt.n).toBe(1234);
    expect(rt.avg).toBeCloseTo(4.5);
    expect(rt.avgLabel).toBe('4.5');
    expect(rt.countLabel).toBe('1,234 ratings');
    expect(rt.thisWeek).toBe(7);
  });
  it('adds the user rating as one more rating this week', () => {
    const rt = ratingOf(r(1, 5), 1);
    expect(rt.n).toBe(2);
    expect(rt.avgLabel).toBe('3.0');
    expect(rt.thisWeek).toBe(1);
  });
  it('handles a spot with no ratings', () => {
    const rt = ratingOf(r(0, 0));
    expect(rt.avgLabel).toBe('');
    expect(rt.countLabel).toBe('0 ratings');
    expect(ratingOf(r(0, 0), 4).countLabel).toBe('1 rating');
  });
});

describe('bayesian', () => {
  it('pulls few ratings toward the mean', () => {
    expect(BAYES_C).toBe(20);
    const mean = 4;
    expect(bayesian({ sum: 5, n: 1 }, mean)).toBeCloseTo((5 + 80) / 21);
    expect(bayesian({ sum: 900 * 4.8, n: 900 }, mean)).toBeGreaterThan(bayesian({ sum: 5, n: 1 }, mean));
  });
  it('uses the mean over all ratings', () => {
    const rts = [ratingOf(r(1, 5)), ratingOf(r(3, 1))] as RatingSummary[];
    expect(overallMean(rts)).toBeCloseTo(2);
    expect(overallMean([])).toBe(0);
  });
});

describe('board', () => {
  const items = [
    item('one5', 1, 5),
    item('big', 900, 4.8),
    item('mid', 200, 4.2, 10, 20),
    item('small', 12, 4.9, 6, 1),
    item('none', 0, 0),
  ];

  it('top rated: a single 5-star does not beat 900 at 4.8', () => {
    // overall mean is about 4.69, so one5 -> 4.71 and mid (200 at 4.2) -> 4.24
    const rows = board(items, 'top');
    expect(rows.map((x) => x.item.id)).toEqual(['big', 'small', 'one5', 'mid']);
    expect(rows[0]).toMatchObject({ rank: 1, stat: '4.8', sub: '900 ratings' });
  });
  it('hidden gems: only the least-rated 30%', () => {
    // counts [1, 12, 200, 900]: the cut is counts[floor(4 x 0.3)] = 12
    const rows = board(items, 'gems');
    expect(rows.map((x) => x.item.id)).toEqual(['small', 'one5']);
  });
  it('rising: at least 2 this week, sorted by growth', () => {
    const rows = board(items, 'rising');
    expect(rows.map((x) => x.item.id)).toEqual(['small', 'mid']);
    expect(rows[0].sub).toBe('+6 this week');
  });
  it('shows at most 10 rows and every board is non-empty with the sample data', () => {
    const all = SPOTS.map((s) => ({ s, rt: ratingOf(s) }));
    (['top', 'gems', 'rising'] as const).forEach((id) => {
      const rows = board(all, id);
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.length).toBeLessThanOrEqual(10);
      expect(rows.map((x) => x.rank)).toEqual(rows.map((_, i) => i + 1));
    });
  });
});
