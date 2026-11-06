import { describe, expect, it } from 'vitest';
import { AXES, type Spot, type Vibe } from '../data/types';
import { BY_ID, CALIBRATION, CITIES, SPOTS } from '../data/spots';
import {
  RATE, buildDeck, calibrationDeck, learn, learnFromStamp, learnFromStars, learnFromSwipe, matchOf, neutralTaste,
  keepShown, scoreOf, starRate, viewsPercentile, whyPicked,
} from './recommender';

function vibe(p: Partial<Vibe>, rest = 0.5): Vibe {
  const v = {} as Vibe;
  AXES.forEach((a) => { v[a] = p[a] ?? rest; });
  return v;
}

const ALL = ['view', 'beach', 'nature', 'city'] as const;
const deckOpts = (o: Partial<Parameters<typeof buildDeck>[1]> = {}) => ({
  taste: neutralTaste(), home: CITIES.Athens, maxKm: Infinity, cats: [...ALL], swiped: {}, swipeCount: 0, season: 'summer' as const, ...o,
});

describe('neutralTaste', () => {
  it('starts every axis at 0.5', () => {
    const t = neutralTaste();
    expect(Object.keys(t)).toHaveLength(8);
    AXES.forEach((a) => expect(t[a]).toBe(0.5));
  });
});

describe('matchOf', () => {
  it('is 0.5 when the taste is still neutral', () => {
    expect(matchOf(neutralTaste(), BY_ID.sounio.vibe)).toBe(0.5);
  });
  it('is 1 for the same direction and 0 for the opposite', () => {
    const t = vibe({ sea: 1, calm: 1 }, 0.5);
    expect(matchOf(t, vibe({ sea: 0.9, calm: 0.9 }))).toBeCloseTo(1);
    expect(matchOf(t, vibe({ sea: 0, calm: 0 }))).toBeCloseTo(0);
  });
  it('treats a missing axis as neutral', () => {
    expect(matchOf(vibe({ sea: 1 }), { sea: 1 })).toBeCloseTo(1);
  });
  it('stays within 0..1 for every spot', () => {
    const t = vibe({ city: 0.9, nature: 0.1 });
    SPOTS.forEach((s) => {
      const m = matchOf(t, s.vibe);
      expect(m).toBeGreaterThanOrEqual(0);
      expect(m).toBeLessThanOrEqual(1);
    });
  });
});

describe('learn', () => {
  it('moves each axis by rate x (v - t)', () => {
    const t = learn(neutralTaste(), vibe({ sea: 1, city: 0 }), 0.25);
    expect(t.sea).toBeCloseTo(0.625);
    expect(t.city).toBeCloseTo(0.375);
    expect(t.calm).toBeCloseTo(0.5);
  });
  it('does not change the input vector', () => {
    const t0 = neutralTaste();
    learn(t0, vibe({ sea: 1 }), 0.5);
    expect(t0.sea).toBe(0.5);
  });
  it('clamps to [0, 1] when a nope pushes away', () => {
    const t = learn(vibe({ sea: 0.02 }), vibe({ sea: 1 }), -0.15);
    expect(t.sea).toBe(0);
  });
  it('uses the swipe rates like 0.25, must 0.5, nope -0.15, stamp 0.6', () => {
    expect(RATE).toEqual({ like: 0.25, must: 0.5, nope: -0.15, stamp: 0.6 });
    const v = vibe({ sea: 1 });
    expect(learnFromSwipe(neutralTaste(), v, 'like').sea).toBeCloseTo(0.625);
    expect(learnFromSwipe(neutralTaste(), v, 'must').sea).toBeCloseTo(0.75);
    expect(learnFromSwipe(neutralTaste(), v, 'nope').sea).toBeCloseTo(0.425);
    expect(learnFromStamp(neutralTaste(), v).sea).toBeCloseTo(0.8);
  });
  it('turns stars into a rate of (stars - 3) x 0.15', () => {
    expect(starRate(3)).toBe(0);
    expect(starRate(5)).toBeCloseTo(0.3);
    expect(starRate(1)).toBeCloseTo(-0.3);
    expect(learnFromStars(neutralTaste(), vibe({ sea: 1 }), 3).sea).toBe(0.5);
  });
  it('makes a change you can see after a few likes', () => {
    let t = neutralTaste();
    ['limanakia', 'sarakiniko', 'balos'].forEach((id) => { t = learnFromSwipe(t, BY_ID[id].vibe, 'like'); });
    expect(matchOf(t, BY_ID.navagio.vibe)).toBeGreaterThan(matchOf(t, BY_ID.kallimarmaro.vibe));
  });
});

describe('viewsPercentile', () => {
  it('maps the fewest views to 0 and the most to 1', () => {
    const p = viewsPercentile([30, 10, 20]);
    expect(p(10)).toBe(0);
    expect(p(20)).toBe(0.5);
    expect(p(30)).toBe(1);
  });
  it('is 0.5 with a single spot', () => {
    expect(viewsPercentile([5])(5)).toBe(0.5);
  });
});

describe('scoreOf', () => {
  it('is match x season x freshness x proximity', () => {
    // beach in winter 0.6, least viewed (fresh 1.1), at home (prox 1.05)
    expect(scoreOf(0.8, 'beach', 'winter', 0, 0, Infinity)).toBeCloseTo(0.8 * 0.6 * 1.1 * 1.05);
    // most viewed, at the edge of the range: no boosts
    expect(scoreOf(0.8, 'view', 'summer', 1, 150, 150)).toBeCloseTo(0.8);
  });
});

describe('buildDeck', () => {
  it('ranks by score, best first', () => {
    const d = buildDeck(SPOTS, deckOpts({ taste: vibe({ sea: 0.9, nature: 0.1, city: 0.1 }) }));
    expect(d).toHaveLength(SPOTS.length);
    for (let i = 1; i < d.length; i++) expect(d[i - 1].score).toBeGreaterThanOrEqual(d[i].score);
    expect(d[0].spot.cat).not.toBe('city');
  });
  it('skips swiped spots, other categories and spots out of range', () => {
    const d = buildDeck(SPOTS, deckOpts({ swiped: { limanakia: 'like' }, cats: ['beach'], maxKm: 150 }));
    expect(d.length).toBeGreaterThan(0);
    expect(d.some((r) => r.spot.id === 'limanakia')).toBe(false);
    d.forEach((r) => {
      expect(r.spot.cat).toBe('beach');
      expect(r.km).toBeLessThanOrEqual(150);
    });
    // a far beach is out of range
    expect(d.some((r) => r.spot.id === 'navagio')).toBe(false);
  });
  it('never shows the user their own uploads', () => {
    const mine: Spot = { ...BY_ID.limanakia, id: 'u1', mine: true };
    expect(buildDeck([...SPOTS, mine], deckOpts()).some((r) => r.spot.id === 'u1')).toBe(false);
  });
  it('puts a bottom-half spot first on every 10th card', () => {
    const o = deckOpts({ taste: vibe({ city: 0.9, sea: 0.1 }) });
    const ranked = buildDeck(SPOTS, { ...o, swipeCount: 0 });
    const bottomIds = ranked.slice(Math.ceil(ranked.length / 2)).map((r) => r.spot.id);
    const explore = buildDeck(SPOTS, { ...o, swipeCount: 9 });
    expect(explore).toHaveLength(ranked.length);
    expect(bottomIds).toContain(explore[0].spot.id);
    expect(explore[0].spot.id).toBe(bottomIds[9 % bottomIds.length]);
    // not an exploration slot
    expect(buildDeck(SPOTS, { ...o, swipeCount: 8 })[0].spot.id).toBe(ranked[0].spot.id);
  });
  it('is the same on every call (no random reshuffle)', () => {
    const o = deckOpts({ swipeCount: 19 });
    expect(buildDeck(SPOTS, o).map((r) => r.spot.id)).toEqual(buildDeck(SPOTS, o).map((r) => r.spot.id));
  });
});

describe('calibrationDeck', () => {
  it('keeps the fixed order and drops swiped cards', () => {
    expect(calibrationDeck(CALIBRATION, {})).toEqual(CALIBRATION);
    expect(calibrationDeck(CALIBRATION, { lycabettus: 'like' })[0]).toBe('limanakia');
  });
  it('covers every vibe axis with at least one strong card', () => {
    AXES.forEach((a) => expect(CALIBRATION.some((id) => BY_ID[id].vibe[a] >= 0.7)).toBe(true));
  });
});

describe('whyPicked', () => {
  it('names the strongest shared axes, at most two', () => {
    const t = vibe({ sea: 0.9, calm: 0.7, city: 0.65 });
    expect(whyPicked(t, vibe({ sea: 1, calm: 0.9, city: 0.6 }))).toBe('You keep choosing seaside, quiet spots.');
    expect(whyPicked(t, vibe({ sea: 1 }))).toBe('You keep choosing seaside spots.');
  });
  it('says it is something different when nothing is shared', () => {
    expect(whyPicked(neutralTaste(), BY_ID.sounio.vibe)).toMatch(/^Different from what you usually pick/);
  });
});

describe('keepShown', () => {
  const r = (...ids: string[]) => ids.map((id) => ({ spot: { id } }));
  const ids = (l: { spot: { id: string } }[]) => l.map((x) => x.spot.id);
  it('promotes the card that was shown under the swiped one', () => {
    // a was on top and got swiped; b was shown next; the new ranking puts c first
    expect(ids(keepShown(r('c', 'b', 'd'), { top: 'a', next: 'b' }))).toEqual(['b', 'c', 'd']);
  });
  it('keeps the top and next cards in place while the top is still there', () => {
    expect(ids(keepShown(r('c', 'd', 'a', 'b'), { top: 'a', next: 'b' }))).toEqual(['a', 'b', 'c', 'd']);
  });
  it('falls back to the ranking when nothing shown is left', () => {
    expect(ids(keepShown(r('c', 'd'), { top: 'a', next: 'b' }))).toEqual(['c', 'd']);
    expect(ids(keepShown(r('c', 'd'), {}))).toEqual(['c', 'd']);
  });
});
