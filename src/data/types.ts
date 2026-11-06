export const AXES = ['sea', 'nature', 'city', 'view', 'sunset', 'calm', 'adventure', 'romantic'] as const;
export type Axis = (typeof AXES)[number];
export type Vibe = Record<Axis, number>;

export type Category = 'view' | 'beach' | 'nature' | 'city';
export type TimeOfDay = 'golden' | 'dusk' | 'day' | 'blue';

export interface Spot {
  id: string;
  /** Greek name of the exact spot. */
  name: string;
  /** Latin name, used as subtitle and for screen readers. */
  latin: string;
  /** Regional unit (νομός). */
  unit: string;
  lat: number;
  lng: number;
  cat: Category;
  /** Light of the postcard illustration. */
  time: TimeOfDay;
  ruin: boolean;
  water: boolean;
  vibe: Vibe;
  desc: string;
  /** Sample engagement numbers for the prototype (not real). */
  stats: { views: number; likes: number; musts: number; nopes: number };
  /** Sample on-site star ratings for the prototype (not real). */
  rating: { n: number; sum: number; thisWeek: number; lastWeek: number };
  /** Who added the spot first. `you` for spots the user added. */
  explorer: { handle: string; when: string };
  /** True for spots the user added in this session. */
  mine?: boolean;
  /** Photo id in src/data/photos.ts when it is not the spot id (uploads use a viewfinder photo). */
  photo?: string;
}

export type SwipeAction = 'like' | 'nope' | 'must';
