// Small helpers the screens share: distance from the home city and the active distance limit.

import type { Spot } from '../data/types';
import { CITIES, DISTANCES, type DistanceId } from '../data/spots';
import { km, kmLabel } from '../lib/geo';
import type { City } from './store';

export interface Placed {
  spot: Spot;
  km: number;
  kmLabel: string;
}

export function place(spot: Spot, city: City): Placed {
  const d = km(CITIES[city], [spot.lat, spot.lng]);
  return { spot, km: d, kmLabel: kmLabel(d) };
}

export function maxKmOf(dist: DistanceId): number {
  return DISTANCES.find((d) => d.id === dist)?.km ?? Infinity;
}

export function distLabelOf(dist: DistanceId): string {
  return DISTANCES.find((d) => d.id === dist)?.label ?? 'all greece';
}
