import type { ReactNode } from 'react';
import { project } from '../lib/geo';
import { GREECE_PATH } from './greeceOutline';

const W = 350;
const H = 420;

const COLORS = {
  dark: { sea: '#111318', land: '#2a2a2a', coast: '#3a3a3a' },
  light: { sea: '#e7ebf0', land: '#ffffff', coast: '#c9ced6' },
};

/** Position of a place on the map as percentages, so the map can scale with the screen. */
export function mapPos(lat: number, lng: number): { left: string; top: string } {
  const [x, y] = project(lat, lng);
  return { left: ((x / W) * 100).toFixed(2) + '%', top: ((y / H) * 100).toFixed(2) + '%' };
}

/** Map of Greece (350 x 420 at full width). Pins go in `children`, placed with mapPos(). */
export function GreeceMap({ theme = 'dark', children }: { theme?: 'dark' | 'light'; children?: ReactNode }) {
  const c = COLORS[theme];
  return (
    <div className="relative w-full overflow-hidden rounded-card" style={{ aspectRatio: `${W} / ${H}`, background: c.sea }}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="absolute inset-0 block h-full w-full">
        <path fill={c.land} stroke={c.coast} strokeWidth="1" strokeLinejoin="round" d={GREECE_PATH} />
      </svg>
      {children}
    </div>
  );
}
