import type { Category } from '../data/types';

export type Season = 'winter' | 'spring' | 'summer' | 'autumn';

export function seasonOf(date: Date = new Date()): Season {
  const m = date.getMonth();
  if (m === 11 || m < 2) return 'winter';
  if (m < 5) return 'spring';
  if (m < 8) return 'summer';
  return 'autumn';
}

/** Season only re-ranks, it never hides a spot. */
export const SEASON_FACTOR: Record<Category, Record<Season, number>> = {
  beach: { winter: 0.6, spring: 0.8, summer: 1, autumn: 0.75 },
  nature: { winter: 0.8, spring: 1, summer: 0.85, autumn: 1 },
  view: { winter: 1, spring: 1, summer: 1, autumn: 1 },
  city: { winter: 1, spring: 0.95, summer: 0.9, autumn: 1 },
};

export const SEASON_NOTE: Record<Category, string> = {
  beach: 'best in summer',
  nature: 'best in spring and autumn',
  view: 'good all year',
  city: 'good all year',
};
