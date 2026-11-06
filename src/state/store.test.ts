import { describe, expect, it } from 'vitest';
import { CALIBRATION, GPS_FIXES, VIEWFINDER } from '../data/spots';
import { emptyDraft, hydrate, initialState, makeUpload, reducer, serialize, swipeCount, todayLabel, type State } from './store';

const run = (st: State, ...actions: Parameters<typeof reducer>[1][]) => actions.reduce(reducer, st);
const inApp = (): State => ({ ...initialState(), screen: 'app', resume: 'app' });

describe('onboarding', () => {
  it('goes splash -> welcome on first launch', () => {
    expect(run(initialState(), { type: 'splashDone' }).screen).toBe('welcome');
  });
  it('moves to ready after the 10th calibration swipe, and those swipes do not count', () => {
    let st = run(initialState(), { type: 'go', screen: 'calib' });
    CALIBRATION.forEach((id, i) => {
      expect(st.screen).toBe('calib');
      st = reducer(st, { type: 'swipe', action: i % 2 ? 'like' : 'nope', id });
    });
    expect(st.screen).toBe('ready');
    expect(st.history).toHaveLength(10);
    expect(swipeCount(st)).toBe(0);
    expect(run(st, { type: 'undo' })).toBe(st);
  });
});

describe('swipes', () => {
  it('saves likes and musts, newest first, and moves the taste', () => {
    const st = run(inApp(), { type: 'swipe', action: 'like', id: 'limanakia' }, { type: 'swipe', action: 'must', id: 'sounio' },
      { type: 'swipe', action: 'like', id: 'balos' });
    expect(st.liked).toEqual(['balos', 'limanakia']);
    expect(st.must).toEqual(['sounio']);
    expect(st.taste.sea).toBeGreaterThan(0.5);
    expect(swipeCount(st)).toBe(3);
  });
  it('undo restores the taste exactly and removes the spot from the lists', () => {
    const a = run(inApp(), { type: 'swipe', action: 'like', id: 'limanakia' });
    const b = run(a, { type: 'swipe', action: 'must', id: 'oxya' }, { type: 'undo' });
    expect(b.taste).toEqual(a.taste);
    expect(b.must).toEqual([]);
    expect(b.swiped.oxya).toBeUndefined();
    expect(b.liked).toEqual(['limanakia']);
  });
});

describe('passport', () => {
  it('stamping marks the spot as been and counts more than a like', () => {
    const liked = run(inApp(), { type: 'swipe', action: 'like', id: 'oxya' });
    const st = run(liked, { type: 'stamp', id: 'oxya', at: '5 Nov' });
    expect(st.been).toEqual(['oxya']);
    expect(st.beenAt.oxya).toBe('5 Nov');
    const likedAgain = run(liked, { type: 'swipe', action: 'like', id: 'oxya' });
    expect(st.taste.adventure).toBeGreaterThan(likedAgain.taste.adventure);
  });
  it('a spot can be rated once', () => {
    const st = run(inApp(), { type: 'rate', id: 'oxya', stars: 5 }, { type: 'rate', id: 'oxya', stars: 1 });
    expect(st.ratings.oxya).toBe(5);
  });
});

describe('uploads', () => {
  it('publishes a spot you are the first explorer of, stamped today', () => {
    const draft = { ...emptyDraft(), name: '  the bench under the windmill ', vibes: ['sea', 'calm'] as const };
    const spot = makeUpload(0, { ...draft, vibes: [...draft.vibes] }, GPS_FIXES[0], VIEWFINDER[0]);
    expect(spot).toMatchObject({ id: 'u1', name: 'the bench under the windmill', unit: 'Islands', mine: true });
    expect(spot.vibe.sea).toBe(0.9);
    expect(spot.vibe.city).toBe(0.2);
    const st = run(inApp(), { type: 'publish', spot, at: '5 Nov' });
    expect(st.uploads).toHaveLength(1);
    expect(st.been[0]).toBe('u1');
    expect(st.published).toBe(true);
    expect(run(st, { type: 'newUpload' }).up).toEqual(emptyDraft());
  });
});

describe('persistence', () => {
  it('round-trips the user data and always starts on the splash', () => {
    const st = run(inApp(), { type: 'swipe', action: 'must', id: 'oxya' }, { type: 'openDetail', id: 'oxya' });
    const back = hydrate(serialize(st));
    expect(back.screen).toBe('splash');
    expect(back.resume).toBe('app');
    expect(back.must).toEqual(['oxya']);
    expect(back.taste).toEqual(st.taste);
    expect(back.detailId).toBeNull();
    expect(run(back, { type: 'splashDone' }).screen).toBe('app');
  });
  it('falls back to a fresh state on broken data', () => {
    expect(hydrate('{not json')).toEqual(initialState());
    expect(hydrate(null)).toEqual(initialState());
  });
  it('reset goes back to the splash and welcome', () => {
    const st = run(inApp(), { type: 'swipe', action: 'like', id: 'oxya' }, { type: 'reset' });
    expect(st.liked).toEqual([]);
    expect(run(st, { type: 'splashDone' }).screen).toBe('welcome');
  });
});

describe('todayLabel', () => {
  it('formats as day and short month', () => {
    expect(todayLabel(new Date(2026, 10, 5))).toBe('5 Nov');
  });
});
