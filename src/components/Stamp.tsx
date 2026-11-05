import type { CSSProperties } from 'react';
import type { Spot } from '../data/types';
import { Scene } from './Scene';

/** Seeded tilt between -7 and 7 degrees, so each postmark sits a little crooked, always the same way. */
export function stampTilt(id: string): number {
  let h = 0;
  for (let k = 0; k < id.length; k++) h = (h * 31 + id.charCodeAt(k)) % 997;
  return (h % 15) - 7;
}

/** A passport stamp: the spot's postcard in a slightly rotated postmark circle, name and date under it. */
export function Stamp({ spot, date, onOpen }: { spot: Spot; date: string; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={spot.latin + ', stamped ' + date}
      className="ts-press flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0 text-ink"
    >
      <span
        className="ts-stamp box-border block h-24 w-24 rounded-full p-1"
        style={{ '--r': stampTilt(spot.id) + 'deg', border: '1.5px dashed var(--ink-muted)' } as CSSProperties}
      >
        <span className="relative block h-full w-full overflow-hidden rounded-full" style={{ boxShadow: 'inset 0 0 0 3px var(--golden)' }}>
          <Scene spot={spot} />
          <span className="absolute inset-0 rounded-full" style={{ boxShadow: 'inset 0 0 0 3px var(--golden)' }} />
        </span>
      </span>
      <span className="line-clamp-2 text-center text-[13px] font-bold leading-4">{spot.name}</span>
      <span className="-mt-1 text-center text-xs tabular-nums text-muted">{date + ' · ' + spot.unit}</span>
    </button>
  );
}

/** Empty dashed circle: "your first stamp", "next stamp" or blank. */
export function EmptyStamp({ label }: { label: string }) {
  return (
    <div aria-hidden className="flex flex-col items-center gap-2">
      <span
        className="box-border grid h-24 w-24 place-items-center rounded-full p-3 text-center text-xs font-semibold text-muted"
        style={{ border: '1.5px dashed var(--line)' }}
      >
        {label}
      </span>
    </div>
  );
}
